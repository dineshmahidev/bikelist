import { financePartners } from '../../data/bikes.js';
import FinanceLogo from './FinanceLogo.jsx';
import {
    ArrowRightIcon,
    BoltIcon,
    CalculatorIcon,
    CheckCircleIcon,
    CheckIcon,
    HandCoinsIcon,
    HeadsetIcon,
    MapPinIcon,
    PhoneIcon,
    ShieldCheckIcon,
    TagIcon,
    WhatsAppIcon,
} from './icons.jsx';

const whatsappLink =
    'https://wa.me/919000000000?text=Hi%2C%20I%20want%20to%20apply%20for%20bike%20finance.';

const steps = [
    { title: 'Pick your bike', text: 'Browse verified bikes and note the price.', Icon: TagIcon },
    { title: 'Send one enquiry', text: 'Write to us on WhatsApp or call the office.', Icon: WhatsAppIcon },
    { title: 'Get approval', text: 'The finance company checks your document and gives the rate.', Icon: CheckCircleIcon },
    { title: 'Ride home', text: 'Pay the down payment and take the bike.', Icon: BoltIcon },
];

const perks = ['Low interest rate', 'Quick approval', 'Flexible tenure', 'No hidden charges'];

export function FinanceSection() {
    return (
        <section id="finance" className="scroll-mt-20 border-t border-black/10 bg-[#fff9e6] py-10">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <span className="h-6 w-1.5 rounded-full bg-[#ffc400]" />
                    <h2 className="text-lg font-extrabold text-[#1a1a1a] lg:text-xl">Finance Options</h2>
                </div>
                <p className="mt-2 max-w-2xl text-sm text-[#71717a]">
                    Every bike on this site is posted by a two-wheeler finance company. The rate you see on the
                    card is the rate that company runs for that bike.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {steps.map(({ title, text, Icon }, index) => (
                        <div key={title} className="rounded-xl border border-black/10 bg-white p-4">
                            <div className="flex items-center gap-2">
                                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#ffc400]/35 text-[#a16207]">
                                    <Icon className="h-4 w-4" />
                                </span>
                                <span className="text-[11px] font-bold uppercase tracking-wide text-[#8a8171]">
                                    Step {index + 1}
                                </span>
                            </div>
                            <h3 className="mt-3 text-sm font-bold text-[#1a1a1a]">{title}</h3>
                            <p className="mt-1 text-xs leading-relaxed text-[#71717a]">{text}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                    <div className="rounded-xl border border-black/10 bg-white p-5">
                        <h3 className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a]">
                            <CalculatorIcon className="h-4 w-4 text-[#a16207]" />
                            What changes your EMI
                        </h3>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                            {perks.map((perk) => (
                                <li key={perk} className="flex items-center gap-2 text-xs font-medium text-[#27272a]">
                                    <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#a16207]" />
                                    {perk}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-4 text-xs leading-relaxed text-[#71717a]">
                            EMI = loan amount + interest, divided by the number of months. A bigger down payment
                            always gives a smaller EMI.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#ffc400] px-4 py-2.5 text-xs font-bold text-[#1a1a1a] transition hover:bg-[#eab000]"
                            >
                                <WhatsAppIcon className="h-4 w-4" />
                                Apply for Finance
                            </a>
                            <a
                                href="tel:+919000000000"
                                className="inline-flex items-center gap-2 rounded-lg border border-black/15 px-4 py-2.5 text-xs font-bold text-[#1a1a1a] transition hover:border-black/30"
                            >
                                <PhoneIcon className="h-4 w-4 text-[#a16207]" />
                                +91 90000 00000
                            </a>
                        </div>
                    </div>

                    <div className="relative overflow-hidden rounded-xl border border-black/10 bg-gradient-to-br from-[#fff3c4] via-[#fffdf5] to-white p-5">
                        <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#ffc400]/35 blur-3xl" />
                        <div className="relative">
                            <h3 className="flex items-center gap-2 text-xs font-bold text-[#1a1a1a]">
                                <span className="grid h-6 w-6 place-items-center rounded-md bg-[#3fd07a]/15 text-[#15803d]">
                                    <ShieldCheckIcon className="h-3.5 w-3.5" />
                                </span>
                                Our Trusted Finance Partners
                            </h3>
                            <div className="mt-3 grid grid-cols-2 gap-2">
                                {financePartners.map((partner) => (
                                    <div
                                        key={partner}
                                        className="flex items-center gap-2 rounded-lg border border-black/10 bg-[#fffdf5] px-2 py-2.5"
                                    >
                                        <FinanceLogo name={partner} size="sm" />
                                        <span className="min-w-0 text-[10px] font-bold uppercase leading-tight text-[#27272a]">
                                            {partner}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-3 text-[11px] leading-relaxed text-[#8a8171]">
                                Only these registered finance companies can post vehicles on 2nd Vehicle.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

const facts = [
    { value: '100%', label: 'Verified listings' },
    { value: '4', label: 'Finance partners' },
    { value: 'Tamil Nadu', label: 'Service area' },
];

const reasons = [
    {
        title: 'Only finance companies post',
        text: 'We give a login to registered two-wheeler finance companies. No private seller can post here.',
        Icon: ShieldCheckIcon,
    },
    {
        title: 'Rate is shown up front',
        text: 'Each card shows the running interest rate and the EMI for that bike.',
        Icon: HandCoinsIcon,
    },
    {
        title: 'Photos and condition',
        text: 'Every listing carries up to six photos and the stated condition of the bike.',
        Icon: CheckCircleIcon,
    },
    {
        title: 'You talk to a person',
        text: 'Call or send a WhatsApp message. A support person answers your question.',
        Icon: HeadsetIcon,
    },
];

export function AboutSection() {
    return (
        <section id="about" className="scroll-mt-20 border-t border-black/10 bg-[#fffdf5] py-10">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <span className="h-6 w-1.5 rounded-full bg-[#ffc400]" />
                    <h2 className="text-lg font-extrabold text-[#1a1a1a] lg:text-xl">About Us</h2>
                </div>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#71717a]">
                    2nd Vehicle is a used two-wheeler marketplace for Tamil Nadu. Vehicle finance companies register
                    with us. They post the bikes in their yard with photos, condition, price and their running
                    finance rate. You pick a bike here and take the loan from the same company.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {facts.map((fact) => (
                        <div key={fact.label} className="rounded-xl border border-black/10 bg-white px-4 py-4">
                            <p className="text-xl font-black text-[#1a1a1a]">{fact.value}</p>
                            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#8a8171]">
                                {fact.label}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {reasons.map(({ title, text, Icon }) => (
                        <div key={title} className="flex gap-3 rounded-xl border border-black/10 bg-white p-4">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#ffc400]/35 text-[#a16207]">
                                <Icon className="h-4.5 w-4.5" />
                            </span>
                            <div>
                                <h3 className="text-sm font-bold text-[#1a1a1a]">{title}</h3>
                                <p className="mt-1 text-xs leading-relaxed text-[#71717a]">{text}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <a
                    href="/partner/login"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg border border-black/15 px-4 py-2.5 text-xs font-bold text-[#1a1a1a] transition hover:border-black/30"
                >
                    I am a finance company
                    <ArrowRightIcon className="h-3.5 w-3.5 text-[#a16207]" />
                </a>
            </div>
        </section>
    );
}

export function ContactSection() {
    return (
        <section id="contact" className="scroll-mt-20 border-t border-black/10 bg-[#fff9e6] py-10">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <span className="h-6 w-1.5 rounded-full bg-[#ffc400]" />
                    <h2 className="text-lg font-extrabold text-[#1a1a1a] lg:text-xl">Contact</h2>
                </div>
                <p className="mt-2 text-sm text-[#71717a]">
                    Ask about a bike, the rate, or your document. We answer on all working days.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <a
                        href="tel:+919000000000"
                        className="rounded-xl border border-black/10 bg-white p-4 transition hover:border-black/15"
                    >
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ffc400]/35 text-[#a16207]">
                            <PhoneIcon className="h-4 w-4" />
                        </span>
                        <h3 className="mt-3 text-sm font-bold text-[#1a1a1a]">Call us</h3>
                        <p className="mt-1 text-xs text-[#71717a]">+91 90000 00000</p>
                        <p className="mt-1 text-[11px] text-[#8a8171]">Monday to Saturday, 9 am to 7 pm</p>
                    </a>

                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-black/10 bg-white p-4 transition hover:border-black/15"
                    >
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#16a34a]/15 text-[#16a34a]">
                            <WhatsAppIcon className="h-4 w-4" />
                        </span>
                        <h3 className="mt-3 text-sm font-bold text-[#1a1a1a]">WhatsApp</h3>
                        <p className="mt-1 text-xs text-[#71717a]">Send a photo of the bike you like</p>
                        <p className="mt-1 text-[11px] text-[#8a8171]">Fast reply on the same number</p>
                    </a>

                    <div className="rounded-xl border border-black/10 bg-white p-4">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ffc400]/35 text-[#a16207]">
                            <MapPinIcon className="h-4 w-4" />
                        </span>
                        <h3 className="mt-3 text-sm font-bold text-[#1a1a1a]">Where we work</h3>
                        <p className="mt-1 text-xs text-[#71717a]">Tamil Nadu, India</p>
                        <p className="mt-1 text-[11px] text-[#8a8171]">Bikes are seen at the finance company office</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
