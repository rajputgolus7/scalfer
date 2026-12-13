import type { ReactNode } from 'react'
export default function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-5 sm:px-6 py-16 md:py-32 scroll-mt-16">
      <p className="reveal text-xs tracking-[.3em] text-accent uppercase flex items-center gap-3"><span className="inline-block w-8 h-px bg-accent" />{eyebrow}</p>
      <h2 className="reveal mt-3 font-display text-3xl md:text-5xl font-bold">{title}</h2>
      <div className="mt-8 md:mt-12">{children}</div>
    </section>
  )
}
