/**
 * Demo listing data for the used-bike marketplace UI.
 * Replace with an API response when the catalogue endpoint is ready.
 */

const img = (name) => `/img/bikes/${name}.jpg`;

export const bikes = [
    {
        id: 1,
        name: 'Hero Splendor Plus',
        brand: 'Hero',
        year: 2020,
        km: 18000,
        fuel: 'Petrol',
        price: 55000,
        photos: 6,
        location: 'Chennai',
        image: img('splendor'),
    },
    {
        id: 2,
        name: 'Honda Shine',
        brand: 'Honda',
        year: 2019,
        km: 25000,
        fuel: 'Petrol',
        price: 62000,
        photos: 6,
        location: 'Coimbatore',
        image: img('shine'),
    },
    {
        id: 3,
        name: 'Yamaha FZ-S',
        brand: 'Yamaha',
        year: 2021,
        km: 15000,
        fuel: 'Petrol',
        price: 85000,
        photos: 6,
        location: 'Chennai',
        image: img('fzs'),
    },
    {
        id: 4,
        name: 'TVS Apache RTR 160',
        brand: 'TVS',
        year: 2021,
        km: 20000,
        fuel: 'Petrol',
        price: 78000,
        photos: 6,
        location: 'Madurai',
        image: img('apache'),
    },
    {
        id: 5,
        name: 'Bajaj Pulsar 150',
        brand: 'Bajaj',
        year: 2018,
        km: 30000,
        fuel: 'Petrol',
        price: 68000,
        photos: 6,
        location: 'Salem',
        image: img('pulsar'),
    },
    {
        id: 6,
        name: 'Royal Enfield Classic 350',
        brand: 'Royal Enfield',
        year: 2019,
        km: 22000,
        fuel: 'Petrol',
        price: 165000,
        photos: 6,
        location: 'Chennai',
        image: img('classic'),
    },
    {
        id: 7,
        name: 'Honda Unicorn 160',
        brand: 'Honda',
        year: 2022,
        km: 9000,
        fuel: 'Petrol',
        price: 92000,
        photos: 5,
        location: 'Coimbatore',
        image: img('shine'),
    },
    {
        id: 8,
        name: 'Hero Passion Pro',
        brand: 'Hero',
        year: 2017,
        km: 42000,
        fuel: 'Petrol',
        price: 38000,
        photos: 4,
        location: 'Trichy',
        image: img('splendor'),
    },
    {
        id: 9,
        name: 'Yamaha MT-15',
        brand: 'Yamaha',
        year: 2022,
        km: 11000,
        fuel: 'Petrol',
        price: 128000,
        photos: 6,
        location: 'Chennai',
        image: img('fzs'),
    },
    {
        id: 10,
        name: 'TVS Raider 125',
        brand: 'TVS',
        year: 2023,
        km: 7500,
        fuel: 'Petrol',
        price: 74000,
        photos: 5,
        location: 'Madurai',
        image: img('apache'),
    },
    {
        id: 11,
        name: 'Bajaj Discover 125',
        brand: 'Bajaj',
        year: 2016,
        km: 51000,
        fuel: 'Petrol',
        price: 32000,
        photos: 4,
        location: 'Salem',
        image: img('pulsar'),
    },
    {
        id: 12,
        name: 'Royal Enfield Hunter 350',
        brand: 'Royal Enfield',
        year: 2023,
        km: 6200,
        fuel: 'Petrol',
        price: 149000,
        photos: 6,
        location: 'Chennai',
        image: img('classic'),
    },
];

export const brands = ['Hero', 'Honda', 'Yamaha', 'TVS', 'Bajaj', 'Royal Enfield'];

export const fuels = ['Petrol', 'Diesel', 'Electric'];

export const locations = ['Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Trichy'];

export const years = [2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016];

export const priceRanges = [
    { value: '', label: 'Any Price' },
    { value: 'under-50000', label: 'Under ₹50,000', max: 50000 },
    { value: '50000-75000', label: '₹50,000 – ₹75,000', min: 50000, max: 75000 },
    { value: '75000-100000', label: '₹75,000 – ₹1,00,000', min: 75000, max: 100000 },
    { value: 'above-100000', label: 'Above ₹1,00,000', min: 100000 },
];

export const financePartners = ['Chola MS', 'HDB Financial', 'TATA Capital', 'Shriram Finance'];

/** ₹55,000 — no decimals, Indian grouping. */
export const money = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
});

/** Serial number shown under every vehicle: UB-00012. */
export const serialNo = (bike) => bike?.serial || `UB-${String(bike?.id ?? 0).padStart(5, '0')}`;

/** Show the first digits of a phone number and hide the rest: 99444••••• */
export const maskPhone = (phone) => {
    const digits = String(phone ?? '').replace(/\D/g, '');

    if (digits.length === 0) return 'Not shared';
    if (digits.length <= 4) return '•'.repeat(digits.length);

    const shown = digits.length > 10 ? digits.slice(-10) : digits;

    return `${shown.slice(0, 5)}${'•'.repeat(shown.length - 5)}`;
};
