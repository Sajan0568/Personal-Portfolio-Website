'use client';
import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export function ContactForm(){
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [submitted,setSubmitted]=useState(false);

  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    setBusy(true);
    setError('');
    const form=e.currentTarget;
    const data=Object.fromEntries(new FormData(form));
    try{
      const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      if(!r.ok)throw new Error();
      form.reset();
      setSubmitted(true);
    }catch{
      setError('We couldn’t submit your request. Please try again or email mail@sajanclicks.com directly.');
    }finally{
      setBusy(false);
    }
  }

  if(submitted) return <section aria-live="polite" className="rounded-3xl border border-[var(--line)] bg-[var(--cyan)] p-7 md:p-9"><CheckCircle2 className="text-[var(--trust)]" size={28}/><h2 className="display mt-5 text-3xl md:text-4xl">Thank You! Your Consultation Request Has Been Received.</h2><p className="mt-5 leading-7 text-[var(--muted)]">Thank you for your interest in working with SajanClicks. We&apos;ve successfully received your request.</p><p className="mt-5 font-bold text-[var(--ink)]">What Happens Next:</p><p className="mt-2 leading-7 text-[var(--muted)]">Our team will review your information and get in touch using your preferred contact method to discuss your business, marketing goals, and next steps.</p><p className="mt-5 leading-7 text-[var(--muted)]">We look forward to helping you grow your business with smarter AI-powered marketing.</p></section>;

  return <form onSubmit={submit} className="space-y-5"><input name="website" tabIndex={-1} autoComplete="off" className="hidden"/><div><label className="mb-2 block text-xs font-bold" htmlFor="contact-name">Full name *</label><input id="contact-name" required name="name" disabled={busy} className="w-full border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none transition placeholder:text-slate-400 focus:border-[var(--coral)] disabled:opacity-60" placeholder="Your name"/></div><div><label className="mb-2 block text-xs font-bold" htmlFor="contact-email">Email address *</label><input id="contact-email" required type="email" name="email" disabled={busy} className="w-full border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none transition placeholder:text-slate-400 focus:border-[var(--coral)] disabled:opacity-60" placeholder="you@company.com"/></div><div className="grid gap-5 sm:grid-cols-2"><div><label className="mb-2 block text-xs font-bold" htmlFor="contact-phone">Phone number</label><input id="contact-phone" name="phone" disabled={busy} className="w-full border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none focus:border-[var(--coral)] disabled:opacity-60" placeholder="Optional"/></div><div><label className="mb-2 block text-xs font-bold" htmlFor="contact-service">I’m interested in</label><select id="contact-service" name="service" disabled={busy} className="w-full border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none focus:border-[var(--coral)] disabled:opacity-60"><option>AI Marketing Strategy</option><option>Content Automation</option><option>Ad Optimization</option><option>Analytics &amp; Performance</option><option>Other</option></select></div></div><div><label className="mb-2 block text-xs font-bold" htmlFor="contact-message">Message *</label><textarea id="contact-message" required name="message" rows={5} disabled={busy} className="w-full resize-none border-b border-[var(--line)] bg-transparent px-0 py-3 outline-none focus:border-[var(--coral)] disabled:opacity-60" placeholder="Tell me a little about what you’re working on..."/></div><button disabled={busy} className="flex items-center gap-2 rounded-full bg-[var(--navy)] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[var(--coral)] disabled:opacity-50">{busy?'Sending...':'Send message'} <ArrowUpRight size={16}/></button>{error&&<p role="alert" aria-live="assertive" className="text-sm font-semibold text-[var(--coral)]">{error}</p>}</form>;
}
