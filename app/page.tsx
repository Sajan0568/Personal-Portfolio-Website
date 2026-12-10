import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../lib/siteConfig';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { Reveal } from '../components/Motion';
import { BookingCTA } from '../components/BookingCTA';
import { ToolsTechnologies } from '../components/ToolsTechnologies';
import { CONSULTATION_CTA_LABEL, CONSULTATION_URL } from '../lib/cta';

const posts = [
  ['AI Strategy', 'How to use AI without losing your human voice', 'Simple ways to use AI while keeping your brand warm and real.', '08.04.25'],
  ['Content', 'A content plan you can actually follow', 'A friendly weekly system for showing up online with less stress.', '24.03.25'],
  ['Ad Growth', 'The small ad changes that save money', 'Better testing, better messages, and smarter budget choices.', '12.02.25']
];

const processSteps = [
  ['01', 'Understand Your Business', 'Learn about your business, customers, challenges, and goals.'],
  ['02', 'Build Your Strategy', 'Create a practical marketing plan based on your business needs.'],
  ['03', 'Execute & Improve', 'Put the strategy into action, track performance, and improve what matters.']
];

export default function Home() {
  return <main>
    <section className="grain grid-lines relative overflow-hidden pb-20 pt-28 md:pb-32 md:pt-36">
      <div className="container grid items-center gap-16 lg:grid-cols-[1fr_.8fr]">
        <div className="entrance"><p className="eyebrow">AI Marketing Expert in Nepal</p><h1 className="display mt-6 max-w-3xl text-6xl md:text-8xl">Make your brand <span className="text-[var(--coral)]">easier to choose.</span></h1><p className="mt-8 max-w-xl text-lg leading-8 text-[var(--muted)]">I help growing businesses use clear ideas, better content, and simple AI tools to get more attention and more customers.</p><div className="mt-10 flex flex-wrap gap-3"><Link href={CONSULTATION_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-[var(--navy)] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[var(--coral)]">{CONSULTATION_CTA_LABEL} <ArrowUpRight size={16}/></Link><Link href="/services" className="flex items-center gap-2 rounded-full border border-[var(--navy)] px-6 py-4 text-sm font-bold transition hover:bg-white">See my services <ArrowUpRight size={16}/></Link></div></div>
        <Reveal><div className="relative mx-auto aspect-[.88] w-full max-w-[490px] overflow-hidden rounded-[2rem] bg-[var(--navy)] shadow-2xl"><Image src="/ChatGPT Image Jul 14, 2026, 05_59_55 PM.png" alt="Sajan Chhetri" fill priority className="object-cover object-top"/><div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)] via-transparent to-transparent"/><div className="absolute inset-x-8 bottom-8"><p className="mono text-[10px] text-[var(--cyan)]">SajanClicks / Nepal</p><p className="display mt-3 max-w-xs text-4xl text-white md:text-5xl">Your friendly growth partner.</p></div></div></Reveal>
      </div>
    </section>
    <section className="border-y border-[var(--line)] py-5"><div className="container"><div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs font-semibold text-[var(--muted)] sm:text-sm"><span>AI-Powered Strategy</span><span aria-hidden="true">·</span><span>Performance Marketing</span><span aria-hidden="true">·</span><span>Smarter Growth</span></div></div></section>
    <section className="py-24 md:py-32"><div className="container"><SectionHeading eyebrow="WHAT I DO" title="Marketing systems built to help your business grow." body="From attracting potential customers to converting enquiries, I help businesses build smarter digital marketing systems using strategy, advertising, and AI."/><div className="mt-16 grid gap-x-12 md:grid-cols-2">{siteConfig.services.map((s, i) => <ServiceCard key={s.slug} service={s} index={i}/>)}</div></div></section>
    <section className="bg-[var(--cyan)] py-24 md:py-32"><div className="container grid gap-12 md:grid-cols-[.8fr_1.2fr] md:items-end"><Reveal><p className="eyebrow text-[var(--navy)]">A little context</p><h2 className="display mt-5 text-5xl md:text-7xl">Meet Sajan.</h2></Reveal><Reveal><p className="max-w-2xl text-xl leading-8 text-[var(--navy)]">I am Sajan, an AI marketing consultant from Bharatpur, Chitwan. I help Nepali businesses get more from their marketing with clear ideas, useful tools, and honest advice.</p><Link className="mt-8 inline-flex items-center gap-2 border-b border-[var(--navy)] pb-2 text-sm font-bold" href="/about">More about me <ArrowUpRight size={15}/></Link></Reveal></div></section>
    <section className="bg-[var(--navy)] py-24 md:py-32"><div className="container"><SectionHeading light eyebrow="THE APPROACH" title="Practical marketing. Smarter execution." body="We combine digital marketing strategy, AI, and technology to help businesses build better marketing systems."/><div className="mt-16 grid gap-x-12 gap-y-0 border-t border-slate-600 md:grid-cols-2">{[['01','Meta Ads','Campaign strategy and optimization.'],['02','Websites','Websites and conversion-focused landing pages.'],['03','AI Marketing','AI-assisted marketing workflows.'],['04','Marketing Strategy','Practical plans built around business goals.']].map(([number, title, description]) => <div key={number} className="border-b border-slate-600 py-8 md:even:pl-10"><p className="mono text-sm text-[var(--cyan)]">{number}</p><h3 className="mt-4 text-2xl font-bold text-white">{title}</h3><p className="mt-3 max-w-sm leading-7 text-slate-300">{description}</p></div>)}</div></div></section>
    <section className="py-24 md:py-32"><div className="container"><SectionHeading eyebrow="THE PROCESS" title="Good marketing starts with understanding your business." body="No confusing promises. Just a clear process, practical strategies, and thoughtful execution."/><div className="mt-16 grid gap-8 md:grid-cols-3">{processSteps.map(([number, title, description], i) => <Reveal key={number} delay={i * .08}><div className="h-full border-t-2 border-[var(--coral)] pt-6"><p className="mono text-sm text-[var(--coral)]">{number}</p><h3 className="mt-6 text-xl font-bold leading-7">{title}</h3><p className="mt-4 text-sm leading-7 text-[var(--muted)]">{description}</p></div></Reveal>)}</div></div></section>
    <ToolsTechnologies/>
    <section className="py-24 md:py-32"><div className="container"><div className="flex items-end justify-between gap-6"><SectionHeading eyebrow="From the notebook" title="Simple ideas for better marketing."/><Link className="hidden items-center gap-2 text-sm font-bold md:flex" href="/blog">View all posts <ArrowUpRight size={15}/></Link></div><div className="mt-16 grid gap-8 md:grid-cols-3">{posts.map(([tag, title, excerpt, date], i) => <Reveal key={title} delay={i * .1}><Link href="/blog" className="group"><div className="mb-6 aspect-[1.4] overflow-hidden rounded-2xl bg-[var(--navy)] p-6"><div className="flex h-full items-end justify-between"><span className="eyebrow text-[var(--cyan)]">{tag}</span><span className="text-6xl text-[var(--coral)] transition group-hover:rotate-12">✦</span></div></div><p className="mono text-[10px] text-[var(--muted)]">{date}</p><h3 className="mt-3 text-xl font-bold leading-7 group-hover:text-[var(--coral)]">{title}</h3><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{excerpt}</p></Link></Reveal>)}</div></div></section>
    <BookingCTA/>
  </main>;
}
