<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        /*
         * Always emit root-relative asset URLs ("/build/…") instead of absolute
         * ones. Behind a proxy such as Vercel the container only ever sees plain
         * HTTP, so request-derived absolute URLs would come out as http:// and
         * get blocked as mixed content on the HTTPS page.
         */
        Vite::createAssetPathsUsing(
            fn (string $path): string => '/'.ltrim($path, '/'),
        );
    }
}
