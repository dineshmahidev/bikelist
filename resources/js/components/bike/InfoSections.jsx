import { financePartners } from '../../data/bikes.js';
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
    'https://wa.me/919944477818?text=Hi%2C%20I%20want%20to%20apply%20for%20bike%20finance.';

const steps = [
    { title: 'Pick your bike', text: 'Browse verified bikes and note the price.', Icon: TagIcon },
    { title: 'Send one enquiry', text: 'Write to us on WhatsApp or call the office.', Icon: WhatsAppIcon },
    { title: 'Get approval', text: 'The finance company checks your document and gives the rate.', Icon: CheckCircleIcon },
    { title: 'Ride home', text: 'Pay the down payment and take the bike.', Icon: BoltIcon },
];

const perks = ['Low interest rate', 'Quick approval', 'Flexible tenure', 'No hidden charges'];

export function FinanceSection() {
    return (
        <section id="finance" className="scroll-mt-20 border-t border-white/10 bg-[#0a0a0c] py-10">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <span className="h-6 w-1.5 rounded-full bg-[#ff2d3f]" />
                    <h2 className="text-lg font-extrabold text-white lg:text-xl">Finance Options</h2>
                </div>
                <p className="mt-2 max-w-2xl text-sm text-slate-400">
                    Every bike on this site is posted by a two-wheeler finance company. The rate you see on the
                    card is the rate that company runs for that bike.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {steps.map(({ title, text, Icon }, index) => (
                        <div key={title} className="rounded-xl border border-white/10 bg-[#131317] p-4">
                            <div className="flex items-center gap-2">
                                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#ff2d3f]/15 text-[#ff2d3f]">
                                    <Icon className="h-4 w-4" />
                                </span>
                                <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                                    Step {index + 1}
                                </span>
                            </div>
                            <h3 className="mt-3 text-sm font-bold text-white">{title}</h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-400">{text}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                    <div className="rounded-xl border border-white/10 bg-[#131317] p-5">
                        <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                            <CalculatorIcon className="h-4 w-4 text-[#ff2d3f]" />
                            What changes your EMI
                        </h3>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                            {perks.map((perk) => (
                                <li key={perk} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                                    <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#ff2d3f]" />
                                    {perk}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-4 text-xs leading-relaxed text-slate-400">
                            EMI = loan amount + interest, divided by the number of months. A bigger down payment
                            always gives a smaller EMI.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#ff2d3f] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e11d2e]"
                            >
                                <WhatsAppIcon className="h-4 w-4" />
                                Apply for Finance
                            </a>
                            <a
                                href="tel:+919944477818"
                                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:border-white/40"
                            >
                                <PhoneIcon className="h-4 w-4 text-[#ff2d3f]" />
                                +91 99444 77818
                            </a>
                        </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#f4f4f6] p-5">
                        <h3 className="text-xs font-bold text-slate-800">Our Trusted Finance Partners</h3>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                            {financePartners.map((partner) => (
                                <span
                                    key={partner}
                                    className="grid place-items-center rounded-md bg-white px-2 py-3 text-center text-[10px] font-bold uppercase leading-tight text-slate-600 ring-1 ring-slate-200"
                                >
                                    {partner}
                                </span>
                            ))}
                        </div>
                        <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                            Only these registered finance companies can post vehicles on UsedBike.
                        </p>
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
        <section id="about" className="scroll-mt-20 border-t border-white/10 bg-[#08080a] py-10">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <span className="h-6 w-1.5 rounded-full bg-[#ff2d3f]" />
                    <h2 className="text-lg font-extrabold text-white lg:text-xl">About Us</h2>
                </div>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
                    UsedBike is a used two-wheeler marketplace for Tamil Nadu. Vehicle finance companies register
                    with us. They post the bikes in their yard with photos, condition, price and their running
                    finance rate. You pick a bike here and take the loan from the same company.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {facts.map((fact) => (
                        <div key={fact.label} className="rounded-xl border border-white/10 bg-[#131317] px-4 py-4">
                            <p className="text-xl font-black text-white">{fact.value}</p>
                            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                                {fact.label}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {reasons.map(({ title, text, Icon }) => (
                        <div key={title} className="flex gap-3 rounded-xl border border-white/10 bg-[#131317] p-4">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#ff2d3f]/15 text-[#ff2d3f]">
                                <Icon className="h-4.5 w-4.5" />
                            </span>
                            <div>
                                <h3 className="text-sm font-bold text-white">{title}</h3>
                                <p className="mt-1 text-xs leading-relaxed text-slate-400">{text}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <a
                    href="/partner/login"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:border-white/40"
                >
                    I am a finance company
                    <ArrowRightIcon className="h-3.5 w-3.5 text-[#ff2d3f]" />
                </a>
            </div>
        </section>
    );
}

export function ContactSection() {
    return (
        <section id="contact" className="scroll-mt-20 border-t border-white/10 bg-[#0a0a0c] py-10">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <span className="h-6 w-1.5 rounded-full bg-[#ff2d3f]" />
                    <h2 className="text-lg font-extrabold text-white lg:text-xl">Contact</h2>
                </div>
                <p className="mt-2 text-sm text-slate-400">
                    Ask about a bike, the rate, or your document. We answer on all working days.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <a
                        href="tel:+919944477818"
                        className="rounded-xl border border-white/10 bg-[#131317] p-4 transition hover:border-white/25"
                    >
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ff2d3f]/15 text-[#ff2d3f]">
                            <PhoneIcon className="h-4 w-4" />
                        </span>
                        <h3 className="mt-3 text-sm font-bold text-white">Call us</h3>
                        <p className="mt-1 text-xs text-slate-400">+91 99444 77818</p>
                        <p className="mt-1 text-[11px] text-slate-500">Monday to Saturday, 9 am to 7 pm</p>
                    </a>

                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-white/10 bg-[#131317] p-4 transition hover:border-white/25"
                    >
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#16a34a]/15 text-[#16a34a]">
                            <WhatsAppIcon className="h-4 w-4" />
                        </span>
                        <h3 className="mt-3 text-sm font-bold text-white">WhatsApp</h3>
                        <p className="mt-1 text-xs text-slate-400">Send a photo of the bike you like</p>
                        <p className="mt-1 text-[11px] text-slate-500">Fast reply on the same number</p>
                    </a>

                    <div className="rounded-xl border border-white/10 bg-[#131317] p-4">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ff2d3f]/15 text-[#ff2d3f]">
                            <MapPinIcon className="h-4 w-4" />
                        </span>
                        <h3 className="mt-3 text-sm font-bold text-white">Where we work</h3>
                        <p className="mt-1 text-xs text-slate-400">Tamil Nadu, India</p>
                        <p className="mt-1 text-[11px] text-slate-500">Bikes are seen at the finance company office</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
