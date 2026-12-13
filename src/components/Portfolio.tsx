import { useState } from 'react'
import Section from './Section'
import { PROJECTS, PROJECT_CATEGORIES, type Project, type ProjectCategoryId } from '../data'

const labelOf = (id: ProjectCategoryId) => PROJECT_CATEGORIES.find((c) => c.id === id)?.label ?? ''
const monogram = (t: string) => { const w = t.split(/\s+/); return (w.length > 1 ? w.map((x) => x[0]).join('').slice(0, 2) : w[0][0]).toUpperCase() }

// Shows a real screenshot when `image` is set; otherwise a typographic brand visual (deliberately not a fake UI screenshot).
function Visual({ p }: { p: Project }) {
  if (p.image) return <img src={p.image} alt={`${p.title} preview`} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
  return (
    <div className="aspect-[16/9] relative overflow-hidden bg-panel jaali grid place-items-center" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(36,71,229,.2),transparent_60%)]" />
      <span className="font-display font-bold text-7xl outline-text transition-transform duration-700 group-hover:scale-110">{monogram(p.title)}</span>
    </div>
  )
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <article data-tilt className="card lit group pop-in flex flex-col" style={{ animationDelay: `${i * 70}ms` }}>
      <div className="overflow-hidden rounded-t-[20px]"><Visual p={p} /></div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap gap-2 text-[10px] tracking-widest uppercase">
          <span className="border border-white/30 rounded-full px-2.5 py-1 text-soft">{labelOf(p.category)}</span>
        </div>
        <h3 className="mt-4 font-display text-xl font-bold">{p.title}</h3>
        <p className="mt-1 text-xs text-muted">{p.tag}</p>
        <p className="mt-3 text-sm text-soft">{p.description}</p>
        {p.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-sm text-soft">{p.highlights.map((h) => <li key={h} className="flex gap-2"><span className="text-muted">—</span>{h}</li>)}</ul>
        )}
        {p.tech && p.tech.length > 0 && <p className="mt-4 text-xs text-muted">{p.tech.join(' · ')}</p>}
        {(p.url || p.github) && (
          <div className="mt-auto pt-6 flex flex-wrap gap-3">
            {p.url && <a className="btn btn-solid lit !py-2" href={p.url} target="_blank" rel="noreferrer">View Project</a>}
            {p.github && <a className="btn btn-ghost lit !py-2" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Portfolio() {
  const [cat, setCat] = useState<'all' | ProjectCategoryId>('all')
  const cats = PROJECT_CATEGORIES.filter((c) => PROJECTS.some((p) => p.category === c.id)) // empty categories stay hidden until they have a project
  const shown = cat === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === cat)
  const chip = (active: boolean) => `btn lit !py-2 !px-4 !text-xs ${active ? 'btn-solid' : 'btn-ghost'}`
  return (
    <Section id="portfolio" eyebrow="Selected work" title="Projects.">
      <div className="reveal flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        <button className={chip(cat === 'all')} aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All</button>
        {cats.map((c) => <button key={c.id} className={chip(cat === c.id)} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</button>)}
      </div>
      <div key={cat} className="lit-group mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
      </div>
    </Section>
  )
}
