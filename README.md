# Product Manager — Laravel 12 + React SPA

A client-facing CRUD demo: a Laravel REST API serving a React single-page
frontend, packaged as **one project in one directory** and deployable to
**Vercel** as a container function (FrankenPHP).

```
bike-list/
├── app/Http/Controllers/Api/ProductController.php   # CRUD endpoints
├── app/Models/Product.php                          # Eloquent model + scopes
├── database/{migrations,seeders}/                  # schema + demo data
├── resources/js/
│   ├── main.jsx        # React entry (createRoot)
│   ├── App.jsx         # page: stats, filters, table, dialogs
│   ├── components/     # Toolbar, ProductTable, ProductModal, Toasts, …
│   └── lib/api.js      # axios client + error helpers
├── resources/views/welcome.blade.php               # SPA shell
├── Dockerfile           # Node build → Composer → FrankenPHP runtime
├── Caddyfile            # serves /app/public, falls back to index.php
└── vercel.json          # container service + catch-all rewrite
```

## API

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/products` | List, paginated. `?search=&category=&status=&page=&per_page=` |
| `GET` | `/api/products/meta` | Categories + counts + inventory value |
| `POST` | `/api/products` | Create |
| `GET` | `/api/products/{id}` | Read one |
| `PUT`/`PATCH` | `/api/products/{id}` | Update |
| `DELETE` | `/api/products/{id}` | Delete |

Validation failures always answer `422` with `{ message, errors }` on `/api/*`
(see `shouldRenderJsonWhen` in `bootstrap/app.php`), so the modal can show
field-level errors.

## Run locally

```bash
composer install
npm install

cp .env.example .env
php artisan key:generate

# SQLite file must exist before migrating on Windows:
php -r "file_exists('database/database.sqlite') || touch('database/database.sqlite');"
php artisan migrate --seed

npm run build          # or: npm run dev (hot reload)
php artisan serve      # http://127.0.0.1:8000
```

`npm run dev` + `php artisan serve` work together out of the box — browse the
**Laravel** URL, not the Vite one, and `/api` stays same-origin. If Laravel runs
on another port, point the dev proxy at it with `LARAVEL_URL=http://127.0.0.1:8001`.

## Deploy to Vercel

Vercel builds the Docker image in the cloud, so **Docker Desktop is not
required** to deploy (only for `vercel dev -L` container testing).

### 1. Generate an application key

```bash
php artisan key:generate --show
```

### 2. Deploy with the CLI

```bash
npm install -g vercel
vercel login
vercel link                       # create/select the project
vercel env add APP_KEY            # paste the value from step 1 (Production)
vercel deploy --prod
```

### …or with Git

Push this directory to GitHub, then **vercel.com → New Project → Import**. Keep
`Dockerfile`, `Caddyfile` and `vercel.json` at the repository root, add the
`APP_KEY` environment variable under *Settings → Environment Variables*, and
deploy.

If Vercel picks a non-container framework preset, force it once:

```bash
vercel project update --framework container --yes
```

### Required environment variables

| Name | Value | Why |
| --- | --- | --- |
| `APP_KEY` | `base64:…` from `key:generate --show` | Cookie/session encryption |
| `APP_DEBUG` | `false` | Already set in the Dockerfile |
| `APP_URL` | *(optional)* | Not needed for assets — they are emitted root-relative |

`APP_ENV`, `LOG_CHANNEL=stderr`, `CACHE_STORE=array`, `SESSION_DRIVER=array`
and `QUEUE_CONNECTION=sync` are baked into the image by the `Dockerfile`.

## Notes and limitations

- **Asset URLs are root-relative.** `AppServiceProvider` calls
  `Vite::createAssetPathsUsing()` so the built HTML emits `/build/…` instead of
  `http://…`. Behind Vercel's TLS-terminating proxy the container only sees
  plain HTTP, and absolute request-derived URLs would be blocked as mixed
  content.
- **Proxies are trusted** (`trustProxies(at: '*')` in `bootstrap/app.php`) so
  forwarded host/protocol headers are honoured.
- **Database.** The image ships a migrated + seeded SQLite file, so the demo
  always renders with data. Container storage is **not durable and not shared
  between instances**: rows you add live until the instance recycles or you
  redeploy. For a demo where writes must persist, point `DB_CONNECTION`,
  `DB_HOST`, `DB_DATABASE`, `DB_USERNAME` and `DB_PASSWORD` at a hosted
  database (e.g. Neon/Turso) and add `pdo_pgsql`/`pdo_mysql` in the
  `Dockerfile` base stage, then run `php artisan migrate --force` as a release
  step.
- **Migrations are baked at build time**, not at container start-up, so
  concurrent instance boots cannot race each other.

## Tests

```bash
php artisan test
```

`tests/Feature/ProductApiTest.php` covers listing, search/category/status
filters, meta counts, create/update/delete, validation (`422` + field errors),
JSON 404s on `/api/*`, and the SPA fallback route.

## Testing the UI in a real browser

The headless checks used during development live outside the repo; the flow
they cover is: page renders → stat cards read from `/api/products/meta` →
creating a product through the modal shows a toast and a new row → deleting
through the confirmation dialog removes it → client-side and server-side
validation messages both appear inline.
