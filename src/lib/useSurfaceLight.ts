import { useEffect } from 'react'

/**
 * One delegated listener drives the "light on a surface" effect for every `.lit` element:
 * it publishes the cursor position (--mx/--my) and, for `[data-tilt]` elements, a gentle tilt (--rx/--ry).
 * The visuals themselves live in index.css.
 */
export function useSurfaceLight(): void {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const move = (e: PointerEvent) => {
      const root = document.documentElement
      root.style.setProperty('--cx', e.clientX + 'px'); root.style.setProperty('--cy', e.clientY + 'px')
      const el = (e.target as Element | null)?.closest<HTMLElement>('.lit')
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      el.style.setProperty('--mx', x + 'px'); el.style.setProperty('--my', y + 'px')
      if (el.dataset.tilt !== undefined && !reduce) {
        el.style.setProperty('--ry', ((x / r.width - 0.5) * 6).toFixed(2) + 'deg')
        el.style.setProperty('--rx', ((0.5 - y / r.height) * 6).toFixed(2) + 'deg')
      }
    }
    const out = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('.lit')
      if (el && !el.contains(e.relatedTarget as Node | null)) { el.style.removeProperty('--rx'); el.style.removeProperty('--ry') }
    }
    addEventListener('pointermove', move, { passive: true }); addEventListener('pointerout', out)
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerout', out) }
  }, [])
}
