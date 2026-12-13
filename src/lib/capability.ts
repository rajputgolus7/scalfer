export type HeroMode = '3d' | 'static'
export interface HeroDecision { mode: HeroMode; reason: string }

type NavExt = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }

/** Decides whether the device should run the WebGL hero or the lightweight static one. `?hero=static|3d` forces a mode (for QA). */
export function decideHero(): HeroDecision {
  const force = new URLSearchParams(location.search).get('hero')
  if (force === 'static' || force === '3d') return { mode: force, reason: 'forced via query string' }
  const nav = navigator as NavExt
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return { mode: 'static', reason: 'reduced motion requested' }
  if (nav.connection?.saveData) return { mode: 'static', reason: 'data saver on' }
  try {
    const c = document.createElement('canvas')
    if (!(c.getContext('webgl2') || c.getContext('webgl'))) return { mode: 'static', reason: 'no WebGL' }
  } catch { return { mode: 'static', reason: 'WebGL error' } }
  const cores = nav.hardwareConcurrency ?? 4, mem = nav.deviceMemory ?? 4
  if (mem <= 2 || cores <= 2) return { mode: 'static', reason: 'low-end device' }
  const phone = matchMedia('(pointer: coarse)').matches && innerWidth < 768
  if (phone && cores <= 4) return { mode: 'static', reason: 'mid/low-power phone' }
  return { mode: '3d', reason: 'capable device' }
}
