# UsedBike — company portal

The website shows only bikes posted by registered finance companies.

## Links

- Website: `/`
- Public company store: `/store/{slug}` (for example `/store/sri-balaji-finance`)
- Partner sign in: `/partner/login`
- Company store dashboard: `/partner` (login needed)
- Add vehicle: `/partner/vehicles/new`
- Edit vehicle: `/partner/vehicles/{id}/edit`
- Admin area: `/admin` (admin login needed)

## Demo logins (after `php artisan db:seed --class=MarketplaceSeeder`)

| Role | Email | Password |
| --- | --- | --- |
| Admin (UsedBike) | `admin@usedbike.local` | `Admin@123` |
| Company | `partner@usedbike.local` | `Partner@123` |

Change these passwords before you go live.

## How it works

1. **You register a company.** Sign in as admin, open `/admin`, and fill "Register a company".
   Set the company name, phone, city, login email and password. This creates one login for that company.
   You can pause a company at any time. A paused company cannot sign in and its bikes leave the website.

2. **The company adds bikes.** Sign in at `/partner/login`. The page is the company store:
   a banner with the company name, then "Listed vehicles" with a "Create vehicle" tile.
   Click it to open the add screen. Add up to 6 photos, name, brand, year, km, fuel,
   condition, price, down payment, interest rate and tenure.
   The first photo is the cover. The monthly EMI is calculated from these numbers.
   Set **Show until (date)**: the listing hides itself after that date. The default is 60 days.
   Set the status to **Sold** when the bike is gone. Sold and expired vehicles stop showing
   on the website, and their card gets a Sold or Expired badge.
   The store tabs filter the list: All, Live, Hidden, Sold, Expired.

3. **The bike shows on the website.** Only bikes with status "Live on website" appear.
   Use "Hide" to remove a sold bike without deleting it.

4. **The public store screen.** `/store/{slug}` shows one company: a banner with the company name
   over its first vehicle photo, stat cards, and all of its live vehicles. Open it from
   "View my store on website" in the dashboard, from the company name on any card,
   or from "Finance companies" on the website.

5. **Full-screen vehicle screen.** Click a card to open it. It fills the screen, shows the whole
   photo gallery with arrows, the condition, and the finance details. Press Escape to close.

6. **Bikes and cars.** Each listing has a type: Bike or Car. The navbar "Browse Bikes" dropdown
   filters by type and price.

## Where photos go

Uploaded photos are saved in `public/uploads/vehicles/`. A vehicle can have up to 6 photos.
Maximum size is 4 MB per photo. The first photo is used on the website card.

## Database tables

- `companies` — finance companies
- `users` — logins (`role` = `admin` or `company`, `company_id` for company users)
- `vehicles` — listings (`status` = `active`, `hidden` or `sold`, `condition` = Excellent, Good or Fair,
  `images` = JSON list of photo paths, `expires_at` = show-until date, `sold_at` = sold time,
  `vehicle_type` = `bike` or `car`)

## API endpoints

Public:

- `GET /api/catalog` — all live listings plus filter options
- `GET /api/catalog?company={slug}` — one company store plus its details

Session:

- `POST /api/login`, `POST /api/logout`, `GET /api/me`

Company only:

- `GET|POST /api/partner/vehicles`
- `POST /api/partner/vehicles/{id}` (use `_method=PUT` for updates)
- `PATCH /api/partner/vehicles/{id}/status`
- `DELETE /api/partner/vehicles/{id}`

Admin only:

- `GET|POST /api/admin/companies`
- `PATCH /api/admin/companies/{id}`
