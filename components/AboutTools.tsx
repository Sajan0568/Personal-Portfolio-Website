'use client';
import { useEffect, useRef, useState } from 'react';
import { siGoogleanalytics, siGooglesearchconsole, siGooglesheets, siMeta, siNotion } from 'simple-icons';

type Tool = {name:string; description:string; icon?:{path:string; hex:string}; mark?:string};
const tools:Tool[] = [
  {name:'Meta Ads Manager', description:'Create and optimize Facebook & Instagram ad campaigns.', icon:siMeta},
  {name:'Meta Business Suite', description:'Manage social media content, messages and insights.', icon:siMeta},
  {name:'ChatGPT', description:'AI-powered marketing research, strategy and content creation.', mark:'AI'},
  {name:'Canva', description:'Design ad creatives and marketing graphics.', mark:'Ca'},
  {name:'CapCut', description:'Edit short-form videos and promotional content.', mark:'CC'},
  {name:'Notion', description:'Organize marketing plans, projects and workflows.', icon:siNotion},
  {name:'Google Sheets', description:'Track leads, campaign data and performance.', icon:siGooglesheets},
  {name:'Google Analytics 4', description:'Track website traffic and user behaviour.', icon:siGoogleanalytics},
  {name:'Google Search Console', description:'Monitor Google search visibility and performance.', icon:siGooglesearchconsole},
  {name:'Flodesk', description:'Create email campaigns and automated follow-ups.', mark:'F'}
];

function ToolLogo({tool}:{tool:Tool}) {
  if (tool.icon) return <svg aria-hidden="true" className="h-9 w-9" viewBox="0 0 24 24" fill={`#${tool.icon.hex}`}><path d={tool.icon.path}/></svg>;
  return <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--navy)] text-xs font-extrabold tracking-tight text-white">{tool.mark}</span>;
}

export function AboutTools() {
  const [active, setActive] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => { const close = (event:PointerEvent) => { if (sectionRef.current && !sectionRef.current.contains(event.target as Node)) setActive(null); }; document.addEventListener('pointerdown', close); return () => document.removeEventListener('pointerdown', close); }, []);
  return <section ref={sectionRef} className="py-24"><div className="container"><div className="max-w-2xl"><p className="eyebrow">TOOLS &amp; TECHNOLOGY</p><h2 className="display mt-4 text-5xl">The Tools Behind My Work.</h2><p className="mt-6 leading-7 text-[var(--muted)]">A selection of tools I use to plan, create, manage, and improve digital marketing activities.</p></div><div className="mt-12 grid grid-cols-3 gap-x-3 gap-y-8 sm:grid-cols-4 lg:grid-cols-5">{tools.map((tool,index) => { const open=active===index; return <div key={tool.name} className="relative" onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)}><button type="button" aria-label={`${tool.name}: ${tool.description}`} aria-expanded={open} onClick={() => setActive(open ? null : index)} onFocus={() => setActive(index)} className="group flex min-h-28 w-full flex-col items-center justify-center rounded-xl p-3 text-center transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[var(--coral)] focus:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"><span className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--line)] bg-white shadow-sm transition group-hover:border-[var(--coral)] group-hover:bg-[var(--cyan)] group-hover:shadow-md motion-reduce:transition-none"><ToolLogo tool={tool}/></span><span className="mt-4 text-xs font-bold leading-5 text-[var(--ink)]">{tool.name}</span></button>{open&&<div role="status" className="absolute bottom-[calc(100%+8px)] left-1/2 z-30 w-56 max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-xl border border-[var(--line)] bg-white p-4 text-left shadow-xl motion-safe:animate-[tooltip-in_.18s_ease-out] md:w-60"><p className="text-sm font-bold text-[var(--ink)]">{tool.name}</p><p className="mt-1 text-xs leading-5 text-[var(--muted)]">{tool.description}</p></div>}</div>; })}</div></div></section>;
}
