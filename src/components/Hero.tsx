import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { decideHero, type HeroDecision } from '../lib/capability'
gsap.registerPlugin(ScrollTrigger)
const Hero3D = lazy(() => import('./Hero3D'))

class Boundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onError() }
  render() { return this.state.failed ? null : this.props.children }
}

function StaticLogo({ imgRef }: { imgRef: React.RefObject<HTMLDivElement> }) {
  return (
    <div ref={imgRef} className="absolute inset-x-0 top-[13%] flex justify-center px-6 pointer-events-none">
      <div className="hero-static w-[min(86vw,700px)]">
        <img src="/logo-900.png" alt="SCALFER" width={900} height={440} fetchPriority="high" className="w-full h-auto" />
      </div>
    </div>
  )
}

export default function Hero() {
  const root = useRef<HTMLElement>(null), staticRef = useRef<HTMLDivElement>(null)
  const progress = useRef(0)
  const [decision, setDecision] = useState<HeroDecision | null>(null)
  const [ready, setReady] = useState(false), [failed, setFailed] = useState(false), [visible, setVisible] = useState(true)
  const onReady = useCallback(() => setReady(true), [])

  useEffect(() => { setDecision(decideHero()) }, [])
  useEffect(() => {
    const el = root.current; if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el); return () => io.disconnect()
  }, [])
  // Scroll-linked motion: scrubbed (smoothed) progress through the hero.
  useEffect(() => {
    const el = root.current; if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom top', scrub: 1, onUpdate: (s) => { progress.current = s.progress } })
    return () => st.kill()
  }, [])
  // Text entrance + static-logo parallax
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.h-in', { opacity: 0, y: 30, duration: 1.1, stagger: 0.14, delay: 1.2, ease: 'power3.out' })
      if (staticRef.current) gsap.to(staticRef.current, { yPercent: 14, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [decision?.mode])

  const mode = failed ? 'static' : decision?.mode
  return (
    <section id="home" ref={root} data-hero-mode={mode ?? 'pending'} data-hero-ready={ready} className="relative min-h-[max(100svh,780px)] flex items-end overflow-hidden">
      <div className="absolute inset-0 jaali jaali-fade" />
      {mode === 'static' && <StaticLogo imgRef={staticRef} />}
      {mode === '3d' && (
        <div className="absolute inset-0" aria-hidden="true">
          <Boundary onError={() => setFailed(true)}>
            <Suspense fallback={null}><Hero3D progress={progress} active={visible} onReady={onReady} /></Suspense>
          </Boundary>
        </div>
      )}
      <h2 className="sr-only">SCALFER</h2>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-6xl w-full px-6 pb-14 md:pb-20">
        <h1 className="h-in font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-[.98]">Build Beyond<br />Limits.</h1>
        <p className="h-in mt-5 max-w-xl text-soft">We design, develop and automate digital experiences that help businesses move forward.</p>
        <div className="h-in mt-8 flex flex-wrap gap-4">
          <a href="#services" className="btn btn-solid lit">Explore Our Services</a>
          <a href="#contact" className="btn btn-ghost lit">Start Your Project</a>
        </div>
      </div>
    </section>
  )
}
