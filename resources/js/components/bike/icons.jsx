function Svg({ className = 'h-5 w-5', strokeWidth = 1.8, children, ...rest }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
            {...rest}
        >
            {children}
        </svg>
    );
}

export function MotorcycleIcon(props) {
    return (
        <Svg {...props}>
            <circle cx="5" cy="17" r="3" />
            <circle cx="19" cy="17" r="3" />
            <path d="M5 17h4.5L13 11h4l2 6" />
            <path d="M13 11 11.5 8H9" />
            <path d="M16.5 11h2.5" />
        </Svg>
    );
}

export function PhoneIcon(props) {
    return (
        <Svg {...props}>
            <path d="M6.5 3.5h2.2l1.6 4-2 1.4a11 11 0 0 0 5.3 5.3l1.4-2 4 1.6v2.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
        </Svg>
    );
}

export function WhatsAppIcon({ className = 'h-5 w-5' }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.1a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.1 8.1 0 1 1 12 20.1Z" />
            <path d="M8.9 7.6c-.2 0-.5.1-.7.3-.3.3-.8.8-.8 1.7 0 .9.7 1.7.8 1.9.1.1 1.3 2.1 3.3 2.9 1.7.7 2 .6 2.4.5.5 0 1.2-.5 1.4-1 .2-.5.2-.9.1-1l-.4-.2-1.4-.7c-.2-.1-.4-.1-.5.1l-.5.7c-.1.1-.3.2-.5.1-.2-.1-.9-.4-1.6-1s-.8-1-.9-1.2c-.1-.1 0-.3.1-.4l.4-.5c.1-.2.1-.3 0-.5l-.6-1.4c-.1-.3-.3-.3-.4-.3Z" />
        </svg>
    );
}

export function ChevronDownIcon(props) {
    return (
        <Svg {...props}>
            <path d="m6 9 6 6 6-6" />
        </Svg>
    );
}

export function ChevronLeftIcon(props) {
    return (
        <Svg {...props}>
            <path d="m14 6-6 6 6 6" />
        </Svg>
    );
}

export function ChevronRightIcon(props) {
    return (
        <Svg {...props}>
            <path d="m10 6 6 6-6 6" />
        </Svg>
    );
}

export function SearchIcon(props) {
    return (
        <Svg {...props}>
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
        </Svg>
    );
}

export function ShieldCheckIcon(props) {
    return (
        <Svg {...props}>
            <path d="M12 3 5 6v5.5c0 4.3 2.9 7.8 7 9.5 4.1-1.7 7-5.2 7-9.5V6l-7-3Z" />
            <path d="m9 12 2 2 4-4" />
        </Svg>
    );
}

export function HandCoinsIcon(props) {
    return (
        <Svg {...props}>
            <path d="M3 11.5 8.5 9l4.5 1.6c.9.3.9 1.6-.1 1.8l-2.4.5" />
            <path d="M3 11.5V18l5 2.5 8.5-2.5c1.2-.3 1.2-1.9 0-2.2L12.6 15" />
            <path d="M16.5 4 15 7.5h3.5L17 11" />
        </Svg>
    );
}

export function BoltIcon(props) {
    return (
        <Svg {...props}>
            <path d="M13 3 5.5 13.5H11L10 21l7.5-10.5H12L13 3Z" />
        </Svg>
    );
}

export function CalendarIcon(props) {
    return (
        <Svg {...props}>
            <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
            <path d="M8 3.5v3M16 3.5v3M3.5 10h17" />
        </Svg>
    );
}

export function GaugeIcon(props) {
    return (
        <Svg {...props}>
            <path d="M4 17a8 8 0 1 1 16 0" />
            <path d="m12 13 4-4" />
            <circle cx="12" cy="17" r="1.4" />
        </Svg>
    );
}

export function FuelIcon(props) {
    return (
        <Svg {...props}>
            <path d="M5 21V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v16" />
            <path d="M3.5 21h11M5 10h8" />
            <path d="M15 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-2.5-3" />
        </Svg>
    );
}

export function CameraIcon(props) {
    return (
        <Svg {...props}>
            <path d="M4 8h3l1.5-2h7L17 8h3v11H4V8Z" />
            <circle cx="12" cy="13" r="3" />
        </Svg>
    );
}

export function CheckIcon(props) {
    return (
        <Svg {...props} strokeWidth={2.4}>
            <path d="m5 12.5 4.5 4.5L19 7" />
        </Svg>
    );
}

export function CheckCircleIcon(props) {
    return (
        <Svg {...props}>
            <circle cx="12" cy="12" r="8.5" />
            <path d="m8.5 12.2 2.4 2.4 4.6-4.6" />
        </Svg>
    );
}

export function ArrowRightIcon(props) {
    return (
        <Svg {...props}>
            <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
        </Svg>
    );
}

export function SlidersIcon(props) {
    return (
        <Svg {...props}>
            <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h10M18 17h2" />
            <circle cx="16" cy="7" r="2" />
            <circle cx="10" cy="12" r="2" />
            <circle cx="16" cy="17" r="2" />
        </Svg>
    );
}

export function MapPinIcon(props) {
    return (
        <Svg {...props}>
            <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.6" />
        </Svg>
    );
}

export function HomeIcon(props) {
    return (
        <Svg {...props}>
            <path d="M4 10.5 12 4l8 6.5V20H4v-9.5Z" />
            <path d="M9.5 20v-5h5v5" />
        </Svg>
    );
}

export function GridIcon(props) {
    return (
        <Svg {...props}>
            <rect x="4" y="4" width="7" height="7" rx="1.5" />
            <rect x="13" y="4" width="7" height="7" rx="1.5" />
            <rect x="4" y="13" width="7" height="7" rx="1.5" />
            <rect x="13" y="13" width="7" height="7" rx="1.5" />
        </Svg>
    );
}

export function CalculatorIcon(props) {
    return (
        <Svg {...props}>
            <rect x="5" y="3.5" width="14" height="17" rx="2" />
            <path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" />
        </Svg>
    );
}

export function MenuIcon(props) {
    return (
        <Svg {...props}>
            <path d="M4 7h16M4 12h16M4 17h16" />
        </Svg>
    );
}

export function CloseIcon(props) {
    return (
        <Svg {...props}>
            <path d="m6 6 12 12M18 6 6 18" />
        </Svg>
    );
}

export function TagIcon(props) {
    return (
        <Svg {...props}>
            <path d="M11 3.5H5.5A2 2 0 0 0 3.5 5.5V11a2 2 0 0 0 .6 1.4l8 8a2 2 0 0 0 2.8 0l5-5a2 2 0 0 0 0-2.8l-8-8A2 2 0 0 0 11 3.5Z" />
            <circle cx="8" cy="8" r="1.4" />
        </Svg>
    );
}

export function HeadsetIcon(props) {
    return (
        <Svg {...props}>
            <path d="M4.5 15v-3a7.5 7.5 0 0 1 15 0v3" />
            <path d="M4.5 14h2v5h-2a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z" />
            <path d="M19.5 14h-2v5h2a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2Z" />
        </Svg>
    );
}

export function InfoIcon(props) {
    return (
        <Svg {...props}>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 11v5M12 8h.01" />
        </Svg>
    );
}

export function EyeIcon(props) {
    return (
        <Svg {...props}>
            <path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z" />
            <circle cx="12" cy="12" r="2.6" />
        </Svg>
    );
}
