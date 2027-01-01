<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Buy verified second hand bikes in Tamil Nadu with easy finance options.">
    <meta name="theme-color" content="#ffc400">

    <title>{{ config('app.name', '2nd Vehicle') }} — Verified Second Hand Bikes</title>

    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23eab000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='5' cy='17' r='3'/><circle cx='19' cy='17' r='3'/><path d='M5 17h4.5L13 11h4l2 6M13 11 11.5 8H9'/></svg>">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,700;1,800;1,900&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/main.jsx'])
</head>
<body class="bg-[#fffdf5]">
    <div id="app"></div>
</body>
</html>
