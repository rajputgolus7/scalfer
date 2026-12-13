import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { LOGO_POINTS, LOGO_ASPECT } from '../lib/logoPoints'
import { decideHero } from '../lib/capability'

const KEY = 'scalfer-intro-seen'
const seen = () => { try { return sessionStorage.getItem(KEY) === '1' && !/[?&]intro=1/.test(location.search) } catch { return false } }
const mark = () => { try { sessionStorage.setItem(KEY, '1') } catch { /* private mode */ } }
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
// cobalt (left) to coral (right), matching the logo
const tint = (t: number, a: number) => `rgba(${Math.round(36 + 219 * t)},${Math.round(71 + 36 * t)},${Math.round(229 - 155 * t)},${a})`
interface P { tx: number; ty: number; sx: number; sy: number; cx: number; cy: number; d: number; z: number; px: number; py: number }

/** Signature intro: particles sampled from the real logo PNG travel in from scatter, link up, settle, then the actual logo is revealed. Plays once per session (`?intro=1` replays). */
export default function LogoIntro() {
  const [done, setDone] = useState(seen)
  const cv = useRef<HTMLCanvasElement>(null), root = useRef<HTMLDivElement>(null)
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (done) return
    const end = () => { mark(); setDone(true) }
    document.documentElement.style.overflow = 'hidden'
    const restore = () => { document.documentElement.style.overflow = '' }
    const skip = () => gsap.to(root.current, { opacity: 0, duration: 0.25, overwrite: true, onComplete: end })
    addEventListener('keydown', skip)

    // Reduced motion: no travelling particles, just a short logo fade.
    if (reduced || !cv.current) {
      const t = setTimeout(skip, 1100)
      return () => { clearTimeout(t); removeEventListener('keydown', skip); restore() }
    }

    const c = cv.current, ctx = c.getContext('2d')!
    const lite = decideHero().mode === 'static'
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const img = new Image(); img.src = '/logo-900.png'
    const oc = document.createElement('canvas'), octx = oc.getContext('2d')!
    let W = 0, H = 0, lw = 0, lh = 0, ox = 0, oy = 0, ps: P[] = [], links: [number, number][] = [], raf = 0
    const S = { p: 0, logo: 0, sweep: -0.4, links: 0 }

    const build = () => {
      W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      lw = Math.min(W * 0.78, 720); lh = lw * LOGO_ASPECT; ox = (W - lw) / 2; oy = (H - lh) / 2
      oc.width = lw * dpr; oc.height = lh * dpr
      const n = Math.min(LOGO_POINTS.length / 2, lite ? 700 : W < 768 ? 1100 : 2000), R = Math.max(W, H) * 0.7
      let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      ps = Array.from({ length: n }, (_, i) => {
        const tx = ox + (LOGO_POINTS[i * 2] / 1000) * lw, ty = oy + (LOGO_POINTS[i * 2 + 1] / 1000) * lw
        const a = rnd() * 6.283, r = R * (0.1 + 0.9 * Math.pow(rnd(), 0.65)), sx = W / 2 + Math.cos(a) * r, sy = H / 2 + Math.sin(a) * r
        const dx = tx - sx, dy = ty - sy, k = (rnd() - 0.5) * 0.4 // curved path: sideways offset perpendicular to travel
        return { tx, ty, sx, sy, cx: -dy * k, cy: dx * k, d: 0.3 * (tx - ox) / lw + rnd() * 0.12, z: 0.3 + 0.7 * rnd(), px: sx, py: sy }
      })
      // neighbour links from a spatial hash of target positions (capped, skipped on lite devices)
      links = []
      if (!lite) {
        const cell = lw * 0.022, g = new Map<string, number[]>()
        ps.forEach((p, i) => { const k = `${(p.tx / cell) | 0},${(p.ty / cell) | 0}`; (g.get(k) ?? g.set(k, []).get(k)!).push(i) })
        for (const [k, a] of g) { const [gx, gy] = k.split(',').map(Number), b = g.get(`${gx + 1},${gy}`) ?? []; if (a[0] !== undefined && b[0] !== undefined && links.length < 650) links.push([a[0], b[0]]) }
      }
    }

    const frame = () => {
      raf = requestAnimationFrame(frame)
      ctx.fillStyle = '#F7F4EE'; ctx.fillRect(0, 0, W, H)
      const fade = 1 - 0.9 * S.logo
      if (S.links > 0.01 && S.logo < 0.95) {
        ctx.strokeStyle = `rgba(36,71,229,${0.16 * S.links * (1 - S.logo)})`; ctx.lineWidth = 0.6; ctx.beginPath()
        for (const [i, j] of links) { ctx.moveTo(ps[i].px, ps[i].py); ctx.lineTo(ps[j].px, ps[j].py) }
        ctx.stroke()
      }
      for (const p of ps) {
        const u = clamp((S.p - p.d) / 0.58), e = 1 - Math.pow(1 - u, 3), w = Math.sin(Math.PI * e)
        const x = p.sx + (p.tx - p.sx) * e + p.cx * w + Math.sin(performance.now() / 700 + p.d * 40) * 2.5 * (1 - u)
        const y = p.sy + (p.ty - p.sy) * e + p.cy * w + Math.cos(performance.now() / 800 + p.d * 40) * 2.5 * (1 - u)
        const a = (0.35 + 0.65 * p.z) * fade
        if (!lite && u > 0 && u < 1) { ctx.strokeStyle = tint(clamp((p.tx - ox) / lw), a * 0.35); ctx.lineWidth = p.z * 0.9; ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(x, y); ctx.stroke() }
        ctx.fillStyle = tint(clamp((p.tx - ox) / lw), a)
        const s = 0.7 + 1.3 * p.z; ctx.fillRect(x - s / 2, y - s / 2, s, s)
        p.px = x; p.py = y
      }
      if (S.logo > 0 && img.complete) {
        const glow = S.logo * (0.35 + 0.65 * Math.sin(Math.PI * clamp(S.sweep / 1.4)))
        ctx.save(); ctx.globalAlpha = S.logo; ctx.shadowColor = 'rgba(36,71,229,.35)'; ctx.shadowBlur = 38 * glow
        ctx.drawImage(img, ox, oy, lw, lh); ctx.restore()
        if (S.sweep > -0.3 && S.sweep < 1.4) { // light sweep, clipped to the logo's own pixels
          octx.clearRect(0, 0, oc.width, oc.height); octx.globalCompositeOperation = 'source-over'; octx.drawImage(img, 0, 0, oc.width, oc.height)
          const cx = S.sweep * oc.width, g = octx.createLinearGradient(cx - oc.width * 0.14, 0, cx + oc.width * 0.14, 0)
          g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)')
          octx.globalCompositeOperation = 'source-atop'; octx.fillStyle = g; octx.fillRect(0, 0, oc.width, oc.height)
          ctx.globalAlpha = 0.9; ctx.drawImage(oc, ox, oy, lw, lh); ctx.globalAlpha = 1
        }
      }
    }

    build(); frame()
    const onResize = () => build(); addEventListener('resize', onResize)
    const tl = gsap.timeline({ onComplete: skip })
    tl.to(S, { p: 1, duration: 2.1, ease: 'power2.inOut' })
      .to(S, { links: 1, duration: 0.9, ease: 'power1.in' }, 0.7)
      .to(S, { logo: 1, duration: 0.7, ease: 'power1.out' }, 1.8)
      .to(S, { sweep: 1.4, duration: 1, ease: 'power2.inOut' }, 2.0)
      .to({}, { duration: 0.4 })
    return () => { tl.kill(); cancelAnimationFrame(raf); removeEventListener('resize', onResize); removeEventListener('keydown', skip); restore() }
  }, [done, reduced])

  if (done) return null
  return (
    <div ref={root} onClick={() => gsap.to(root.current, { opacity: 0, duration: 0.25, overwrite: true, onComplete: () => { mark(); setDone(true) } })}
      className="fixed inset-0 z-[100] bg-[#F7F4EE] cursor-pointer" role="presentation" aria-hidden="true">
      {reduced ? <img src="/logo-900.png" alt="" className="intro-fade absolute inset-0 m-auto w-[70vw] max-w-[520px] h-auto" />
        : <><canvas ref={cv} className="absolute inset-0 w-full h-full" /><span className="absolute bottom-6 inset-x-0 text-center text-[10px] tracking-[.3em] uppercase text-white/60">Click to skip</span></>}
    </div>
  )
}
