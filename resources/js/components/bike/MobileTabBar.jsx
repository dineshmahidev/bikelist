import { useEffect, useState } from 'react';
import { HomeIcon, GridIcon, CalculatorIcon, InfoIcon, PhoneIcon } from './icons.jsx';

const defaultItems = [
    { label: 'Home', Icon: HomeIcon, href: '#top' },
    { label: 'Browse', Icon: GridIcon, href: '#bikes' },
    { label: 'Finance', Icon: CalculatorIcon, href: '#finance' },
    { label: 'About', Icon: InfoIcon, href: '#about' },
    { label: 'Contact', Icon: PhoneIcon, href: '#contact' },
];

export default function MobileTabBar({ items = defaultItems }) {
    const [hash, setHash] = useState(() => window.location.hash || '#top');

    useEffect(() => {
        const onChange = () => setHash(window.location.hash || '#top');
        window.addEventListener('hashchange', onChange);
        return () => window.removeEventListener('hashchange', onChange);
    }, []);

    return (
        <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0b0b0e]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
            <ul className="grid" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
                {items.map(({ label, Icon, href }) => (
                    <li key={label}>
                        <a
                            href={href}
                            className={`flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium ${
                                hash === href ? 'text-[#ff2d3f]' : 'text-slate-400'
                            }`}
                        >
                            <Icon className="h-5 w-5" />
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
