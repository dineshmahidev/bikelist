const base = {
    className: 'h-4 w-4 shrink-0',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
};

export const PlusIcon = (props) => (
    <svg {...base} {...props}>
        <path d="M12 5v14M5 12h14" />
    </svg>
);

export const SearchIcon = (props) => (
    <svg {...base} {...props}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.2-3.2" />
    </svg>
);

export const PencilIcon = (props) => (
    <svg {...base} {...props}>
        <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z" />
        <path d="M13.5 6.5 17.5 10.5" />
    </svg>
);

export const TrashIcon = (props) => (
    <svg {...base} {...props}>
        <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12" />
    </svg>
);

export const XIcon = (props) => (
    <svg {...base} {...props}>
        <path d="M6 6l12 12M18 6 6 18" />
    </svg>
);

export const BoxIcon = (props) => (
    <svg {...base} {...props}>
        <path d="M3 8.5 12 4l9 4.5v7L12 20l-9-4.5v-7Z" />
        <path d="m3 8.5 9 4.5 9-4.5M12 13v7" />
    </svg>
);

export const LayersIcon = (props) => (
    <svg {...base} {...props}>
        <path d="m12 3 9 4.5-9 4.5L3 7.5 12 3Z" />
        <path d="m3 12.5 9 4.5 9-4.5" />
    </svg>
);

export const CheckCircleIcon = (props) => (
    <svg {...base} {...props}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m8.5 12.2 2.4 2.4 4.6-4.9" />
    </svg>
);

export const AlertIcon = (props) => (
    <svg {...base} {...props}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 8v4.5M12 15.6v.1" />
    </svg>
);

export const RupeeIcon = (props) => (
    <svg {...base} {...props}>
        <path d="M7 5h10M7 9h10M16.5 5c0 4-3 5-6.5 5L17 19" />
    </svg>
);

export const InboxIcon = (props) => (
    <svg {...base} {...props}>
        <path d="M4 13h4l1.5 2.5h5L16 13h4" />
        <path d="M5.5 5h13l1.5 8v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4l1.5-8Z" />
    </svg>
);
