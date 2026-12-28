import { useEffect, useMemo, useRef, useState } from 'react';
import { api, errorMessage, validationErrors } from '../../lib/api.js';
import { money } from '../../data/bikes.js';
import { Alert, Field, PrimaryButton, inputClass } from './ui.jsx';
import { CameraIcon, CloseIcon } from '../bike/icons.jsx';

const MAX_PHOTOS = 6;

const brands = ['Hero', 'Honda', 'Yamaha', 'TVS', 'Bajaj', 'Royal Enfield', 'KTM', 'Suzuki', 'Ola', 'Ather'];
const fuels = ['Petrol', 'Diesel', 'Electric'];
const vehicleTypes = [
    { value: 'bike', label: 'Bike / Scooter' },
    { value: 'car', label: 'Car' },
];
const conditions = [
    { value: 'Excellent', label: 'Excellent — like new' },
    { value: 'Good', label: 'Good — normal wear' },
    { value: 'Fair', label: 'Fair — needs some work' },
];
const tenures = [12, 18, 24, 30, 36, 48, 60];

/** Today + days, as the yyyy-mm-dd a date input expects. */
const dateAfter = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);

    return date.toISOString().slice(0, 10);
};

const blank = {
    name: '',
    brand: '',
    year: String(new Date().getFullYear()),
    km: '',
    fuel: 'Petrol',
    vehicle_type: 'bike',
    condition: 'Good',
    location: '',
    price: '',
    down_payment: '',
    interest_rate: '10',
    tenure_months: '36',
    description: '',
    status: 'active',
    expires_at: dateAfter(60),
};

const fromVehicle = (vehicle) => ({
    name: vehicle.name ?? '',
    brand: vehicle.brand ?? '',
    year: String(vehicle.year ?? ''),
    km: String(vehicle.km ?? ''),
    fuel: vehicle.fuel ?? 'Petrol',
    vehicle_type: vehicle.type ?? 'bike',
    condition: vehicle.condition ?? 'Good',
    location: vehicle.location ?? '',
    price: String(vehicle.price ?? ''),
    down_payment: vehicle.down_payment ? String(vehicle.down_payment) : '',
    interest_rate: String(vehicle.interest_rate ?? ''),
    tenure_months: String(vehicle.tenure_months ?? 36),
    description: vehicle.description ?? '',
    status: vehicle.status ?? 'active',
    expires_at: vehicle.expires_at ?? '',
});

/** Same monthly EMI formula the backend uses. */
function monthlyEmi(price, downPayment, rate, months) {
    const principal = Math.max(0, Number(price || 0) - Number(downPayment || 0));
    const n = Number(months || 0);

    if (principal <= 0 || n <= 0) return 0;

    const r = Number(rate || 0) / 1200;

    if (r <= 0) return Math.round(principal / n);

    const factor = (1 + r) ** n;

    return Math.round((principal * r * factor) / (factor - 1));
}

export default function VehicleForm({ vehicle, defaultLocation = '', submitUrl, onSaved, onCancel }) {
    const [form, setForm] = useState(() => (vehicle ? fromVehicle(vehicle) : blank));
    const [kept, setKept] = useState(() => vehicle?.images ?? (vehicle?.image ? [vehicle.image] : []));
    const [files, setFiles] = useState([]);
    const [errors, setErrors] = useState({});
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const inputRef = useRef(null);

    const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

    const filesRef = useRef(files);
    filesRef.current = files;

    // Free preview URLs only when the form closes, not on every change.
    useEffect(() => () => filesRef.current.forEach((item) => URL.revokeObjectURL(item.url)), []);

    const total = kept.length + files.length;

    const addFiles = (event) => {
        const picked = [...(event.target.files ?? [])].slice(0, MAX_PHOTOS - total);

        setFiles((prev) => [...prev, ...picked.map((file) => ({ file, url: URL.createObjectURL(file) }))]);
        event.target.value = '';
    };

    const removePhoto = (index) => {
        if (index < kept.length) {
            setKept((prev) => prev.filter((_, position) => position !== index));
            return;
        }

        setFiles((prev) => {
            const item = prev[index - kept.length];
            if (item) URL.revokeObjectURL(item.url);

            return prev.filter((_, position) => position !== index - kept.length);
        });
    };

    const emi = useMemo(
        () => monthlyEmi(form.price, form.down_payment, form.interest_rate, form.tenure_months),
        [form.price, form.down_payment, form.interest_rate, form.tenure_months],
    );

    const submit = async (event) => {
        event.preventDefault();
        setBusy(true);
        setError('');
        setErrors({});

        const body = new FormData();
        Object.entries(form).forEach(([key, value]) => body.append(key, value ?? ''));
        kept.forEach((url) => body.append('existing_images[]', url));
        files.forEach((item) => body.append('images[]', item.file));
        if (vehicle) body.append('_method', 'PUT');

        try {
            const url = submitUrl
                ? (vehicle && submitUrl.includes('${vehicle.id}') ? submitUrl : submitUrl)
                : (vehicle ? `/partner/vehicles/${vehicle.id}` : '/partner/vehicles');

            const { data } = await api.post(url, body);

            onSaved(data.vehicle);
        } catch (problem) {
            setErrors(validationErrors(problem));
            setError(errorMessage(problem));
        } finally {
            setBusy(false);
        }
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            <section className="rounded-xl border border-white/10 bg-[#131317] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="text-sm font-bold text-white">Photos</h2>
                    <span className="text-[11px] text-slate-400">
                        {total} of {MAX_PHOTOS}
                    </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {[...kept, ...files.map((item) => item.url)].map((url, index) => (
                        <div
                            key={`${url}-${index}`}
                            className="group relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-[#0f0f13]"
                        >
                            <img src={url} alt={`Photo ${index + 1}`} className="h-full w-full object-cover" />
                            {index === 0 && (
                                <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                                    Cover
                                </span>
                            )}
                            <button
                                type="button"
                                onClick={() => removePhoto(index)}
                                aria-label="Remove photo"
                                className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/70 text-white transition hover:bg-[#ff2d3f]"
                            >
                                <CloseIcon className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    ))}

                    {total < MAX_PHOTOS && (
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            className="grid aspect-square place-items-center rounded-lg border border-dashed border-white/20 bg-[#0f0f13] text-slate-400 transition hover:border-[#ff2d3f]/60 hover:text-white"
                        >
                            <span className="flex flex-col items-center gap-1 text-[10px]">
                                <CameraIcon className="h-5 w-5" />
                                Add photo
                            </span>
                        </button>
                    )}
                </div>

                <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={addFiles}
                    className="hidden"
                />

                <p className="mt-2 text-[11px] text-slate-500">
                    Add up to {MAX_PHOTOS} photos. The first photo is the cover. JPG or PNG, up to 4 MB each.
                </p>
                {(errors.images || errors['images.0']) && (
                    <p className="mt-1 text-[11px] text-[#ff6b78]">{errors.images ?? errors['images.0']}</p>
                )}
            </section>

            <section className="rounded-xl border border-white/10 bg-[#131317] p-4 sm:p-5">
                <h2 className="text-sm font-bold text-white">Vehicle details</h2>

                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="sm:col-span-2 lg:col-span-3">
                        <Field label="Vehicle name" error={errors.name}>
                            <input
                                required
                                value={form.name}
                                onChange={set('name')}
                                className={inputClass}
                                placeholder="Hero Splendor Plus"
                            />
                        </Field>
                    </div>

                    <Field label="Brand" error={errors.brand}>
                        <input
                            required
                            list="brand-options"
                            value={form.brand}
                            onChange={set('brand')}
                            className={inputClass}
                            placeholder="Hero"
                        />
                        <datalist id="brand-options">
                            {brands.map((item) => (
                                <option key={item} value={item} />
                            ))}
                        </datalist>
                    </Field>

                    <Field label="Year" error={errors.year}>
                        <input
                            required
                            type="number"
                            min="1990"
                            max={new Date().getFullYear() + 1}
                            value={form.year}
                            onChange={set('year')}
                            className={inputClass}
                        />
                    </Field>

                    <Field label="Kilometers run" error={errors.km}>
                        <input
                            required
                            type="number"
                            min="0"
                            value={form.km}
                            onChange={set('km')}
                            className={inputClass}
                            placeholder="18000"
                        />
                    </Field>

                    <Field label="Vehicle type" error={errors.vehicle_type}>
                        <select value={form.vehicle_type} onChange={set('vehicle_type')} className={inputClass}>
                            {vehicleTypes.map((item) => (
                                <option key={item.value} value={item.value}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </Field>

                    <Field label="Fuel" error={errors.fuel}>
                        <select value={form.fuel} onChange={set('fuel')} className={inputClass}>
                            {fuels.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </Field>

                    <Field label="Condition" error={errors.condition}>
                        <select value={form.condition} onChange={set('condition')} className={inputClass}>
                            {conditions.map((item) => (
                                <option key={item.value} value={item.value}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </Field>

                    <Field label="Location" error={errors.location}>
                        <input
                            value={form.location}
                            onChange={set('location')}
                            className={inputClass}
                            placeholder={defaultLocation || 'Chennai'}
                        />
                    </Field>

                    <Field label="Vehicle price (₹)" error={errors.price}>
                        <input
                            required
                            type="number"
                            min="1"
                            value={form.price}
                            onChange={set('price')}
                            className={inputClass}
                            placeholder="55000"
                        />
                    </Field>
                </div>
            </section>

            <section className="rounded-xl border border-[#ff2d3f]/30 bg-[#170b0e] p-4 sm:p-5">
                <h2 className="text-sm font-bold text-white">Finance rate</h2>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <Field label="Down payment (₹)" error={errors.down_payment}>
                        <input
                            type="number"
                            min="0"
                            value={form.down_payment}
                            onChange={set('down_payment')}
                            className={inputClass}
                            placeholder="5000"
                        />
                    </Field>

                    <Field label="Interest rate (% per year)" error={errors.interest_rate}>
                        <input
                            required
                            type="number"
                            step="0.01"
                            min="0"
                            max="40"
                            value={form.interest_rate}
                            onChange={set('interest_rate')}
                            className={inputClass}
                        />
                    </Field>

                    <Field label="Tenure" error={errors.tenure_months}>
                        <select value={form.tenure_months} onChange={set('tenure_months')} className={inputClass}>
                            {tenures.map((months) => (
                                <option key={months} value={months}>
                                    {months} months
                                </option>
                            ))}
                        </select>
                    </Field>
                </div>

                <p className="mt-3 text-xs text-slate-300">
                    EMI for customer: <span className="font-bold text-[#3fd07a]">{money.format(emi)}</span> / month
                </p>
            </section>

            <section className="rounded-xl border border-white/10 bg-[#131317] p-4 sm:p-5">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_180px_170px]">
                    <Field label="Note for customers" error={errors.description}>
                        <textarea
                            rows={3}
                            value={form.description}
                            onChange={set('description')}
                            className={inputClass}
                            placeholder="Single owner, full service history, insurance valid."
                        />
                    </Field>

                    <Field label="Show until (date)" error={errors.expires_at}>
                        <input
                            type="date"
                            value={form.expires_at}
                            onChange={set('expires_at')}
                            className={inputClass}
                        />
                        <p className="mt-1 text-[10px] text-slate-500">
                            The listing hides itself after this date.
                        </p>
                    </Field>

                    <Field label="Listing status" error={errors.status}>
                        <select value={form.status} onChange={set('status')} className={inputClass}>
                            <option value="active">Live on website</option>
                            <option value="hidden">Hidden</option>
                            <option value="sold">Sold</option>
                        </select>
                    </Field>
                </div>
            </section>

            <Alert>{error}</Alert>

            <div className="flex flex-wrap items-center gap-2">
                <PrimaryButton type="submit" disabled={busy}>
                    {busy ? 'Saving…' : vehicle ? 'Save changes' : 'Publish vehicle'}
                </PrimaryButton>
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}
