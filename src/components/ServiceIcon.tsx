const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const ART: Record<string, JSX.Element> = {
  // 01 Website Development: browser window with layout blocks
  '01': (
    <g {...P}>
      <rect x="8" y="14" width="64" height="52" rx="6" />
      <path d="M8 26h64" />
      <circle cx="16" cy="20" r="1.2" /><circle cx="22" cy="20" r="1.2" /><circle cx="28" cy="20" r="1.2" />
      <rect x="16" y="34" width="26" height="22" rx="3" />
      <path d="M50 36h14M50 44h14M50 52h8" />
    </g>
  ),
  // 02 App Development: phone with app grid
  '02': (
    <g {...P}>
      <rect x="24" y="8" width="32" height="64" rx="7" />
      <path d="M35 14h10" />
      <rect x="31" y="24" width="7" height="7" rx="2" /><rect x="42" y="24" width="7" height="7" rx="2" />
      <rect x="31" y="35" width="7" height="7" rx="2" /><rect x="42" y="35" width="7" height="7" rx="2" />
      <path d="M33 56h14" />
    </g>
  ),
  // 03 AI Solutions: connected neural nodes
  '03': (
    <g {...P}>
      <circle cx="40" cy="40" r="8" />
      <circle cx="14" cy="22" r="4" /><circle cx="14" cy="58" r="4" />
      <circle cx="66" cy="22" r="4" /><circle cx="66" cy="58" r="4" />
      <path d="M17.5 24.5l15.5 11M17.5 55.5l15.5-11M62.5 24.5L47 35.5M62.5 55.5L47 44.5" />
      <path d="M40 10v14M40 56v14" />
    </g>
  ),
  // 04 Business Automation: workflow loop with steps
  '04': (
    <g {...P}>
      <rect x="8" y="30" width="18" height="20" rx="4" />
      <rect x="54" y="30" width="18" height="20" rx="4" />
      <path d="M26 40h28M48 34l6 6-6 6" />
      <path d="M40 16a24 24 0 0 1 22 12M40 64a24 24 0 0 1-22-12" />
      <path d="M58 22l4 6-7 1M22 58l-4-6 7-1" />
    </g>
  ),
}

export default function ServiceIcon({ n }: { n: string }) {
  return (
    <svg viewBox="0 0 80 80" className="service-icon w-20 h-20 text-white/80" aria-hidden="true" focusable="false">
      {ART[n] ?? ART['01']}
    </svg>
  )
}
