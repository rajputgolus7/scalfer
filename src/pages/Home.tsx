import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CONTACT, NAV, SERVICES, PROCESS, SERVICE_OPTIONS, BUDGET_OPTIONS, SOCIALS } from '../data'
import { supabase, supabaseReady } from '../lib/supabase'
import Section from '../components/Section'
import Hero from '../components/Hero'
import Pricing from '../components/Pricing'
import LogoIntro from '../components/LogoIntro'
import ServiceIcon from '../components/ServiceIcon'
import Team from '../components/Team'
import Portfolio from '../components/Portfolio'
import { useSurfaceLight } from '../lib/useSurfaceLight'

const anchor = (s: string) => s.toLowerCase()

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    document.querySelectorAll('.reveal, .line-grow').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
function Navbar() {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${solid || open ? 'bg-ink/95 backdrop-blur-xl border-b border-white/10' : ''}`}>
      <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between" aria-label="Main">
        <a href="#home" aria-label="SCALFER home" className="py-2 -my-2"><img src="/logo-900.png" alt="SCALFER" className="nav-logo h-8 w-auto" /></a>
        <ul className="hidden lg:flex gap-8 text-sm text-soft">
          {NAV.map((n) => <li key={n}><a className="link-glow" href={`#${anchor(n)}`}>{n}</a></li>)}
        </ul>
        <a href="#contact" className="btn lit btn-solid !py-2 !px-4 !text-xs sm:!text-sm">LET'S TALK</a>
        <button className="lg:hidden w-11 h-11 -mr-2 flex flex-col items-center justify-center" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="block w-6 h-px bg-white mb-1.5" /><span className="block w-6 h-px bg-white" />
        </button>
      </nav>
      {open && <ul className="lg:hidden px-6 pb-6 space-y-4 text-soft">
        {NAV.map((n) => <li key={n}><a className="block py-1.5" onClick={() => setOpen(false)} href={`#${anchor(n)}`}>{n}</a></li>)}
      </ul>}
    </header>
  )
}

const WORDS = ['Websites', 'Mobile Apps', 'AI Solutions', 'Business Automation', 'Interactive 3D', 'WhatsApp Automation']
function Marquee() {
  const row = WORDS.concat(WORDS)
  return (
    <div className="border-y border-white/10 py-5 overflow-hidden" aria-hidden="true">
      <div className="marquee font-display text-2xl md:text-4xl font-bold uppercase tracking-wider">
        {row.map((w, i) => <span key={i} className={`px-6 whitespace-nowrap ${i % 2 ? 'outline-text' : ''}`}>{w}<span className="px-6 text-muted">✦</span></span>)}
      </div>
    </div>
  )
}

const Services = () => (
  <Section id="services" eyebrow="What we do" title="Services built for growth.">
    <div className="lit-group grid md:grid-cols-2 gap-6">
      {SERVICES.map((s) => (
        <article key={s.n} data-tilt className="card lit reveal p-8">
          <div className="flex items-start justify-between">
            <div className="font-display text-7xl font-bold outline-text">{s.n}</div>
            <ServiceIcon n={s.n} />
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold">{s.title}</h3>
          <p className="mt-2 text-soft">{s.desc}</p>
          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-soft">
            {s.items.map((i) => <li key={i} className="flex gap-2"><span className="text-muted">—</span>{i}</li>)}
          </ul>
          <a href="#contact" className="mt-4 inline-block text-sm border-b border-white/40 hover:border-white py-3 link-glow">Explore Service →</a>
        </article>
      ))}
    </div>
  </Section>
)

const Process = () => (
  <Section id="process" eyebrow="How we work" title="Our process.">
    <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
      {PROCESS.map(([n, t, d]) => (
        <li key={n} className="reveal">
          <div className="h-px bg-white/30 line-grow" />
          <span className="block mt-4 font-display text-4xl font-bold outline-text">{n}</span>
          <h3 className="font-display text-xl font-bold mt-1 uppercase tracking-wider">{t}</h3>
          <p className="text-muted mt-2 text-sm">{d}</p>
        </li>
      ))}
    </ol>
  </Section>
)

const AREAS = [
  ['Web Development', 'Fast, responsive websites and web apps.'],
  ['App Development', 'Mobile applications built around your users.'],
  ['AI Solutions', 'Practical intelligence inside everyday tools.'],
  ['Business Automation', 'Less manual work, smoother operations.']
]
const About = () => (
  <div className="ivory">
    <Section id="about" eyebrow="About SCALFER" title="Technology that creates possibilities.">
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="reveal text-soft space-y-4 text-lg leading-relaxed">
          <p>SCALFER is a technology company working in web development, app development, AI solutions and business automation. We combine creativity, engineering and intelligent automation to help businesses grow, operate smarter and stand out.</p>
          <p className="text-base"><b className="text-white">Our mission:</b> build meaningful digital experiences through innovation, design and technology.</p>
        </div>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-6">
          {AREAS.map(([t, d]) => (
            <li key={t} className="reveal border-t-2 border-accent/60 pt-4">
              <h3 className="font-display text-lg font-bold">{t}</h3>
              <p className="mt-1 text-sm text-soft">{d}</p>
            </li>
          ))}
        </ul>
      </div>
      <Team />
    </Section>
  </div>
)

interface Form { name: string; phone: string; email: string; service: string; budget: string; message: string }
const EMPTY: Form = { name: '', phone: '', email: '', service: '', budget: '', message: '' }
type Status = 'idle' | 'sending' | 'done' | 'error'

function Contact() {
  const [f, setF] = useState<Form>(EMPTY), [err, setErr] = useState<Partial<Record<keyof Form, string>>>({})
  const [state, setState] = useState<Status>('idle'), [waUrl, setWaUrl] = useState(CONTACT.whatsappLink)
  const key = useRef(crypto.randomUUID())
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })
  const validate = () => {
    const e: Partial<Record<keyof Form, string>> = {}
    if (f.name.trim().length < 2) e.name = 'Enter your name'
    if (!/^[+\d][\d\s-]{8,14}$/.test(f.phone.trim())) e.phone = 'Enter a valid phone number'
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Enter a valid email'
    if (!f.service) e.service = 'Select a service'
    if (!f.budget) e.budget = 'Select a budget'
    if (f.message.trim().length < 10) e.message = 'Describe your project (min 10 characters)'
    setErr(e); return !Object.keys(e).length
  }
  function submit(ev: FormEvent) {
    ev.preventDefault()
    if (state === 'sending' || !validate()) return
    // Everything the visitor filled in goes to SCALFER's WhatsApp number as a pre-written message.
    const text = ['*New enquiry from the SCALFER website*', '',
      `*Name:* ${f.name.trim()}`, `*Phone:* ${f.phone.trim()}`, `*Email:* ${f.email.trim()}`,
      `*Service:* ${f.service}`, `*Budget:* ${f.budget}`, '', '*Project:*', f.message.trim()].join('\n')
    const url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`
    setWaUrl(url)
    // Open synchronously inside the tap so mobile browsers don't block it; fall back to same-tab navigation.
    if (!window.open(url, '_blank', 'noopener')) location.href = url
    setState('done')
    // Best-effort copy to the backend; never blocks or fails the visitor's enquiry.
    if (supabase) supabase.functions.invoke('submit-enquiry', { body: { ...f, client_key: key.current } }).catch(() => undefined)
  }
  const E = ({ k }: { k: keyof Form }) => err[k] ? <span className="text-xs text-soft mt-1 block">{err[k]}</span> : null
  return (
    <Section id="contact" eyebrow="Contact" title="Start your project.">
      <div className="grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2 space-y-6 text-soft reveal">
          <div><p className="text-xs tracking-[.3em] text-muted uppercase">WhatsApp / Phone</p>{CONTACT.phones.map((p) => <p key={p}><a href={`tel:+91${p}`}>{p}</a></p>)}</div>
          <div><p className="text-xs tracking-[.3em] text-muted uppercase">Email</p>{CONTACT.emails.map((m) => <p key={m}><a href={`mailto:${m}`}>{m}</a></p>)}</div>
          <a className="btn lit btn-ghost" href={CONTACT.whatsappLink} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>
        <div className="lg:col-span-3 reveal">
          {state === 'done' ? (
            <div className="card p-8 sm:p-10 text-center" role="status">
              <h3 className="font-display text-2xl font-bold">Your enquiry is ready in WhatsApp.</h3>
              <p className="mt-3 text-soft">We've opened WhatsApp with your details filled in. Tap <b>Send</b> there to deliver it to us. We'll reply shortly.</p>
              <a className="btn lit btn-solid mt-6 w-full sm:w-auto" href={waUrl} target="_blank" rel="noreferrer">Open WhatsApp again</a>
              <button type="button" className="block mx-auto mt-4 text-sm text-muted underline" onClick={() => { setState('idle'); setF(EMPTY) }}>Send another enquiry</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid sm:grid-cols-2 gap-4">
              <label className="block"><span className="sr-only">Full name</span><input className="field" placeholder="Full name" value={f.name} onChange={set('name')} /><E k="name" /></label>
              <label className="block"><span className="sr-only">Phone</span><input className="field" placeholder="Phone / WhatsApp number" inputMode="tel" value={f.phone} onChange={set('phone')} /><E k="phone" /></label>
              <label className="block sm:col-span-2"><span className="sr-only">Email</span><input className="field" type="email" placeholder="Email address" value={f.email} onChange={set('email')} /><E k="email" /></label>
              <label className="block"><span className="sr-only">Service</span><select className="field" value={f.service} onChange={set('service')}><option value="">Service required</option>{SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select><E k="service" /></label>
              <label className="block"><span className="sr-only">Budget</span><select className="field" value={f.budget} onChange={set('budget')}><option value="">Estimated budget</option>{BUDGET_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select><E k="budget" /></label>
              <label className="block sm:col-span-2"><span className="sr-only">Project description</span><textarea className="field min-h-32" placeholder="Project description" value={f.message} onChange={set('message')} /><E k="message" /></label>
              <div className="sm:col-span-2">
                <button className="btn lit btn-solid w-full">Send Enquiry via WhatsApp</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  )
}

const Footer = () => (
  <footer className="relative border-t border-white/10 mt-10 overflow-hidden">
    <img src="/logo-900.png" alt="" aria-hidden="true" className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[110%] max-w-5xl opacity-[.05] pointer-events-none select-none" />
    <div className="relative mx-auto max-w-6xl px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm text-muted">
      <div><img src="/logo-900.png" alt="SCALFER" className="h-10 w-auto" /><p className="mt-3">Build Beyond Limits.</p>
        <p className="mt-4 flex gap-3">{SOCIALS.map((s) => s.href ? <a key={s.label} href={s.href} className="link-glow" target="_blank" rel="noreferrer">{s.label}</a> : null)}</p></div>
      <div><p className="text-white mb-3">Quick links</p>{['Home', 'Services', 'Pricing', 'About', 'Portfolio', 'Contact'].map((n) => <p key={n}><a className="link-glow" href={`#${anchor(n)}`}>{n}</a></p>)}</div>
      <div><p className="text-white mb-3">Services</p>{SERVICES.map((s) => <p key={s.n}>{s.title}</p>)}</div>
      <div><p className="text-white mb-3">Contact</p>{CONTACT.phones.map((p) => <p key={p}>{p}</p>)}{CONTACT.emails.map((m) => <p key={m}>{m}</p>)}</div>
    </div>
    <p className="relative text-center text-xs text-muted pb-8">© SCALFER. All Rights Reserved.</p>
  </footer>
)

const WhatsAppFab = () => (
  <a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
    className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-accent text-ink grid place-items-center shadow-[0_0_30px_rgba(36,71,229,.35)] lit">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z" /></svg>
  </a>
)

export default function Home() {
  useReveal(); useSurfaceLight()
  return (
    <>
      <div className="spot" aria-hidden="true" /><div className="grain" aria-hidden="true" />
      <Navbar />
      <LogoIntro /><main><Hero /><Marquee /><Services /><Pricing /><Process /><About /><Portfolio /><Contact /></main>
      <Footer /><WhatsAppFab />
    </>
  )
}
