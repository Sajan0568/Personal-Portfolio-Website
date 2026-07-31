import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function BookingCTA() { return <section className="bg-[var(--coral)] py-20"><div className="container flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow text-white">Let’s talk</p><h2 className="display mt-4 max-w-2xl text-5xl text-white md:text-7xl">Ready to grow with less guesswork?</h2></div><Link href="/contact" className="flex shrink-0 items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-[var(--navy)] transition hover:-translate-y-1">Book a free chat <ArrowUpRight size={17}/></Link></div></section> }
