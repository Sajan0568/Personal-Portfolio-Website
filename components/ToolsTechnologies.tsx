'use client';
import { useEffect, useRef, useState } from 'react';
import { siGoogleanalytics, siGooglesearchconsole, siGooglesheets, siMeta, siNotion } from 'simple-icons';

type Tool = { name:string; description:string; icon?:{path:string; hex:string}; mark?:string; featured?:boolean };

const tools:Tool[] = [
  {name:'Meta Ads Manager', description:'Create and optimize Facebook & Instagram ad campaigns.', icon:siMeta, featured:true},
  {name:'Meta Business Suite', description:'Manage social media content, messages and insights.', icon:siMeta, featured:true},
  {name:'ChatGPT', description:'AI-powered marketing research, strategy and content creation.', mark:'AI', featured:true},
  {name:'Notion', description:'Organize marketing plans, projects and workflows.', icon:siNotion},
  {name:'Google Sheets', description:'Track leads, campaign data and performance.', icon:siGooglesheets},
  {name:'Canva', description:'Design ad creatives and marketing graphics.', mark:'Ca', featured:true},
  {name:'CapCut', description:'Edit short-form videos and promotional content.', mark:'CC'},
  {name:'Google Analytics 4', description:'Track website traffic and user behaviour.', icon:siGoogleanalytics, featured:true},
  {name:'Google Search Console', description:'Monitor Google search visibility and performance.', icon:siGooglesearchconsole},
  {name:'Flodesk', description:'Create email campaigns and automated follow-ups.', mark:'F'}
];

function ToolLogo({tool}:{tool:Tool}) {
  if (tool.icon) return <svg aria-hidden="true" className="h-8 w-8" viewBox="0 0 24 24" fill={`#${tool.icon.hex}`}><path d={tool.icon.path}/></svg>;
  return <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--navy)] text-xs font-extrabold tracking-tight text-white">{tool.mark}</span>;
}

export function ToolsTechnologies() {
  const [active, setActive] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeOnOutside(event:PointerEvent) {
      if (sectionRef.current && !sectionRef.current.contains(event.target as Node)) setActive(null);
    }
    document.addEventListener('pointerdown', closeOnOutside);
    return () => document.removeEventListener('pointerdown', closeOnOutside);
  }, []);

  return <section ref={sectionRef} className="border-y border-[var(--line)] bg-[var(--paper)] py-20 md:py-24"><div className="container"><div className="max-w-3xl"><p className="eyebrow">THE TOOLKIT</p><h2 className="display mt-4 text-4xl md:text-6xl">Tools &amp; Technologies</h2><p className="mt-6 max-w-2xl leading-7 text-[var(--muted)]">We use modern marketing and AI tools to build smarter campaigns and generate quality leads.</p></div><div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">{tools.map((tool, index) => { const isActive = active === index; return <div key={tool.name} className="relative" onMouseEnter={() => setActive(index)} onMouseLeave={() => setActive(null)}><button type="button" aria-label={`${tool.name}: ${tool.description}`} aria-expanded={isActive} onClick={() => setActive(isActive ? null : index)} onFocus={() => setActive(index)} className={`group flex min-h-24 w-full items-center gap-3 rounded-2xl border bg-white p-4 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--coral)] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--coral)] focus:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${tool.featured ? 'border-[var(--coral)]/40' : 'border-[var(--line)]'}`}><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--paper)] transition duration-300 group-hover:bg-[var(--cyan)] motion-reduce:transition-none"><ToolLogo tool={tool}/></span><span className="text-sm font-bold leading-5 text-[var(--ink)]">{tool.name}</span></button>{isActive && <div role="status" className="absolute bottom-[calc(100%+10px)] left-1/2 z-30 w-56 max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-xl border border-[var(--line)] bg-white p-4 text-left shadow-xl motion-safe:animate-[tooltip-in_.18s_ease-out] md:w-60"><p className="text-sm font-bold text-[var(--ink)]">{tool.name}</p><p className="mt-1 text-xs leading-5 text-[var(--muted)]">{tool.description}</p></div>}</div>; })}</div></div></section>;
}
