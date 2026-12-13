import Section from './Section'
import { WEB_PRICING, AUTO_PRICING, MAINTENANCE, type Plan } from '../data'
import { formatINR, indicativePrice } from '../lib/pricing'

function PriceCard({ p }: { p: Plan }) {
  const price = indicativePrice(p)
  return (
    <article data-tilt className={`card lit reveal p-7 flex flex-col ${p.featured ? '!border-white/40' : ''}`}>
      {p.featured && <span className="absolute top-4 right-4 text-[10px] tracking-widest uppercase border border-white/40 rounded-full px-2 py-0.5">Popular</span>}
      <h3 className="font-display text-xl font-bold">{p.name}</h3>
      <p className="mt-5 text-[11px] tracking-[.2em] uppercase text-muted">Average indicative price</p>
      <p className="font-display text-3xl md:text-4xl font-bold mt-1" aria-label={`approximately ${formatINR(price)}`}>≈ {formatINR(price)}</p>
      <p className="text-xs text-muted mt-1 min-h-8">{p.openEnded ? 'Open-ended scope: larger projects can exceed this.' : 'Estimate, not a quotation.'}</p>
      <ul className="mt-5 space-y-2 text-sm text-soft flex-1">{p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-muted">✓</span>{f}</li>)}</ul>
      <a href="#contact" className={`btn lit mt-7 ${p.featured ? 'btn-solid' : 'btn-ghost'}`}>Get Started</a>
    </article>
  )
}

const IC = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const ICONS: Record<string, JSX.Element> = {
  domain: <g {...IC}><circle cx="20" cy="20" r="14" /><path d="M6 20h28M20 6c-6 6-6 22 0 28M20 6c6 6 6 22 0 28" /></g>,
  hosting: <g {...IC}><rect x="6" y="8" width="28" height="10" rx="3" /><rect x="6" y="22" width="28" height="10" rx="3" /><circle cx="12" cy="13" r="1" /><circle cx="12" cy="27" r="1" /><path d="M20 13h10M20 27h10" /></g>,
  wrench: <g {...IC}><path d="M26 8a8 8 0 0 0-8 10L7 29a3 3 0 0 0 4 4l11-11a8 8 0 0 0 10-8l-5 5-4-1-1-4z" /></g>,
  flow: <g {...IC}><rect x="5" y="14" width="10" height="12" rx="3" /><rect x="25" y="14" width="10" height="12" rx="3" /><path d="M15 20h10M21 16l4 4-4 4" /></g>,
}
const Icon = ({ k }: { k: string }) => <svg viewBox="0 0 40 40" className="w-10 h-10 text-white/80" aria-hidden="true">{ICONS[k]}</svg>

const Term = ({ icon, label, title, value, text }: { icon: string; label: string; title: string; value?: string; text: string }) => (
  <article data-tilt className="card lit reveal p-7 flex flex-col">
    <Icon k={icon} />
    <p className="mt-5 text-[11px] tracking-[.2em] uppercase text-muted">{label}</p>
    <h3 className="font-display text-xl font-bold mt-1">{title}</h3>
    {value && <p className="font-display text-3xl font-bold mt-3">{value}</p>}
    <p className="text-sm text-soft mt-3">{text}</p>
  </article>
)

export default function Pricing() {
  return (
    <>
      <Section id="pricing" eyebrow="Pricing" title="Website development packages.">
        <div className="lit-group grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{WEB_PRICING.map((p) => <PriceCard key={p.name} p={p} />)}</div>
        <p className="reveal mt-6 text-sm text-muted max-w-3xl">Prices shown are average indicative estimates for each package, not guaranteed quotations. Your final cost depends on scope, complexity and requirements. Domain registration is not included, and free first-year hosting applies to eligible website packages. Maintenance is charged separately.</p>

      </Section>

      <Section id="pricing-terms" eyebrow="Pricing policy" title="Transparent Pricing. No Surprises.">
        <p className="reveal text-soft max-w-2xl -mt-4 mb-8">Three things every website client should know before we start.</p>
        <div className="lit-group grid md:grid-cols-3 gap-5">
          <Term icon="domain" label="1 · Domain purchase" title="Your domain, your ownership." text="You purchase, own and renew your own domain name. Domain registration is not included in any package." />
          <Term icon="hosting" label="2 · First-year hosting" title="Free for your first year." text="One year of hosting included with eligible website packages, provided by SCALFER. Any renewal charges after year one are communicated separately before renewal." />
          <Term icon="wrench" label="3 · Website maintenance" title="Charged separately." value={`${formatINR(MAINTENANCE.websitePerYear)}/year`} text="Website maintenance is ₹3,000 per year. It is not included in the initial development price or in the free first-year hosting offer." />
        </div>
        <div className="lit-group mt-5">
          <article data-tilt className="card lit reveal p-7 md:p-8 flex flex-col md:flex-row md:items-center gap-6">
            <Icon k="flow" />
            <div className="flex-1">
              <p className="text-[11px] tracking-[.2em] uppercase text-muted">Automation services</p>
              <h3 className="font-display text-xl font-bold mt-1">Maintenance and support on customized quotation.</h3>
              <p className="text-sm text-soft mt-2 max-w-3xl">{MAINTENANCE.automationNote}</p>
            </div>
            <a href="#contact" className="btn lit btn-ghost whitespace-nowrap">Request a quotation</a>
          </article>
        </div>
        <p className="reveal mt-6 text-xs text-muted max-w-3xl">Website maintenance and automation maintenance are separate policies. The ₹3,000/year website maintenance charge does not apply to automation services.</p>
      </Section>

      <Section id="solutions" eyebrow="Solutions" title="Automation packages.">
        <div className="lit-group grid md:grid-cols-2 gap-5 max-w-3xl">{AUTO_PRICING.map((p) => <PriceCard key={p.name} p={p} />)}</div>
        <div className="reveal mt-8 text-sm text-muted space-y-1 max-w-3xl">
          <p>Prices shown are average indicative estimates, not guaranteed quotations. Final pricing depends on project complexity, third-party services and integration requirements.</p>
          <p>WhatsApp API and external subscription charges may be billed separately.</p>
          <p>{MAINTENANCE.automationNote}</p>
        </div>
      </Section>
    </>
  )
}
