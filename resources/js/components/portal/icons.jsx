function Svg({ className = 'h-5 w-5', strokeWidth = 1.8, children }) {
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
        >
            {children}
        </svg>
    );
}

export { EyeIcon } from '../bike/icons.jsx';

export function PlusIcon(props) {
    return (
        <Svg {...props}>
            <path d="M12 5v14M5 12h14" />
        </Svg>
    );
}

export function BuildingIcon(props) {
    return (
        <Svg {...props}>
            <path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V21" />
            <path d="M15 10h3.5A1.5 1.5 0 0 1 20 11.5V21" />
            <path d="M2.5 21h19M7.5 8h4M7.5 12h4M7.5 16h4" />
        </Svg>
    );
}
