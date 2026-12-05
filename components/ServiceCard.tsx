import Link from 'next/link'; import { ArrowUpRight, BarChart3, Monitor, Sparkles, Target } from 'lucide-react'; import { Service } from '../lib/siteConfig'; import { Reveal } from './Motion';
const icons:Record<string, typeof Target>={
  'ai-marketing-strategy':Target,
  'content-automation':Monitor,
  'ad-optimization':Sparkles,
  'analytics-performance':BarChart3
};
export function ServiceCard({service,index=0}:{service:Service,index?:number}){const Icon=icons[service.slug]; return <Reveal delay={index*.08}><Link href={`/services/${service.slug}`} className="group block border-t border-[var(--line)] py-7 transition hover:border-[var(--coral)]"><div className="flex items-start justify-between gap-5"><div><div className="mb-6 text-[var(--coral)]"><Icon size={25} strokeWidth={1.8}/></div><h3 className="text-xl font-bold tracking-tight">{service.title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-[var(--muted)]">{service.short}</p></div><ArrowUpRight className="shrink-0 text-[var(--muted)] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--coral)]"/></div><p className="mono mt-7 text-[10px] text-[var(--muted)]">{service.result}</p></Link></Reveal>}
