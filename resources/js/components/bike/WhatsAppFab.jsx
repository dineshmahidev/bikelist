import { WhatsAppIcon } from './icons.jsx';

export const defaultWhatsAppLink =
    'https://wa.me/919000000000?text=Hi%2C%20I%20want%20to%20know%20more%20about%20a%20used%20vehicle.';

/** Round WhatsApp button that sits at the bottom-right corner on phones. */
export default function WhatsAppFab({ href = defaultWhatsAppLink, label = 'Chat on WhatsApp', className = '' }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            title={label}
            className={`fixed bottom-5 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] ring-4 ring-[#25d366]/25 transition active:scale-95 lg:hidden ${className}`}
        >
            <WhatsAppIcon className="h-7 w-7" />
        </a>
    );
}
