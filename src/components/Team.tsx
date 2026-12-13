// Edit names, roles and photos here. Photos live in public/team (640x800 WebP).
const TEAM = [
  { name: 'Mohammad Javed', role: 'Chief Sales Officer (CSO)', photo: 'javed',
    text: 'Leads sales strategy and operations, builds client relationships and drives business growth.' },
  { name: 'Ankit Kumar', role: 'Business Development Manager (BDM)', photo: 'ankit',
    text: 'Develops the business through strategic partnerships, client acquisition and new growth opportunities.' },
  { name: 'Golu Kumar Singh', role: 'Chief Technology Officer (CTO)', photo: 'golu',
    text: 'Owns technical strategy, software architecture, technology development and execution.' }
]

export default function Team() {
  return (
    <div className="mt-20 md:mt-28">
      <div className="reveal text-center max-w-2xl mx-auto">
        <p className="text-sm font-medium text-accent2">Meet Our Team</p>
        <h3 className="mt-2 font-display text-2xl md:text-4xl font-bold uppercase">The people behind SCALFER</h3>
        <p className="mt-3 text-soft">Driven by vision, powered by technology, and united by innovation.</p>
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((m) => (
          <li key={m.name} className="reveal sm:last:col-span-2 lg:last:col-span-1 sm:last:w-1/2 lg:last:w-full sm:last:justify-self-center max-sm:last:w-full">
            <article data-tilt className="card lit h-full p-3 shadow-xl">
              <div className="overflow-hidden rounded-2xl border border-accent/50">
                <img src={`/team/${m.photo}.webp`} alt={`Portrait of ${m.name}`} width={640} height={800} loading="lazy" decoding="async" className="team-photo block w-full h-auto" />
              </div>
              <div className="px-3 pt-4 pb-3">
                <h4 className="font-display text-xl font-bold">{m.name}</h4>
                <p className="mt-1 text-sm font-medium text-accent">{m.role}</p>
                <p className="mt-3 text-sm text-soft">{m.text}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}
