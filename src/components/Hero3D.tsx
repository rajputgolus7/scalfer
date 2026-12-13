import { useEffect, useMemo, useRef, Suspense, type MutableRefObject } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows, Sparkles } from '@react-three/drei'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import * as THREE from 'three'
import gsap from 'gsap'

interface Props { progress: MutableRefObject<number>; active: boolean; onReady: () => void }

/**
 * The SCALFER logo (traced to /logo.svg) extruded into a polished metal object.
 * Motion language: one slow, decelerating glide-in; then breathing, a slow light sweep across the metal,
 * damped mouse tilt and scroll-linked drift. No hopping, no looping bounce.
 */
function LogoRig({ progress, onReady }: Omit<Props, 'active'>) {
  const data = useLoader(SVGLoader, '/logo.svg')
  const geo = useMemo(() => {
    const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p))
    const g = new THREE.ExtrudeGeometry(shapes, { depth: 46, bevelEnabled: true, bevelThickness: 6, bevelSize: 4.5, bevelSegments: 4, curveSegments: 8 })
    g.computeBoundingBox()
    const b = g.boundingBox!, c = b.getCenter(new THREE.Vector3()), w = b.max.x - b.min.x
    g.translate(-c.x, -c.y, -c.z); g.scale(5.4 / w, 5.4 / w, 5.4 / w); g.computeVertexNormals()
    // cobalt to coral gradient across the logo
    const from = new THREE.Color('#2447E5'), to = new THREE.Color('#FF6B4A'), col = new THREE.Color()
    const pos = g.getAttribute('position'), rgb = new Float32Array(pos.count * 3)
    for (let i = 0; i < pos.count; i++) col.lerpColors(from, to, THREE.MathUtils.clamp(pos.getX(i) / 5.4 + 0.5, 0, 1)).toArray(rgb, i * 3)
    g.setAttribute('color', new THREE.BufferAttribute(rgb, 3))
    return g
  }, [data])
  useEffect(() => () => geo.dispose(), [geo])

  const root = useRef<THREE.Group>(null), mover = useRef<THREE.Group>(null), tilt = useRef<THREE.Group>(null)
  const mat = useRef<THREE.MeshPhysicalMaterial>(null)
  const { viewport } = useThree()
  const base = Math.min(0.82, viewport.width / 6.2)
  const baseY = viewport.height * 0.17

  useEffect(() => {
    const m = mover.current, material = mat.current
    if (!m || !material) return
    material.transparent = true; material.opacity = 0
    m.position.x = -7; m.rotation.y = 0.4
    const tl = gsap.timeline({ delay: 0.15 })
    tl.to(material, { opacity: 1, duration: 1.1, ease: 'power1.out' }, 0)
      .to(m.position, { x: 0, duration: 2.8, ease: 'expo.out' }, 0)
      .to(m.rotation, { y: 0, duration: 2.8, ease: 'power3.out' }, 0)
      .to(m.position, { y: 0.28, duration: 1.2, ease: 'sine.out' }, 0)   // one graceful arc, not a bounce
      .to(m.position, { y: 0, duration: 1.8, ease: 'sine.inOut' }, 1.2)
      .add(() => { material.transparent = false; material.needsUpdate = true })
    onReady()
    return () => { tl.kill() }
  }, [onReady])

  useFrame(({ clock, pointer, scene }, dt) => {
    const r = root.current, t = tilt.current
    if (!r || !t) return
    const time = clock.elapsedTime, p = progress.current
    r.scale.setScalar(base * (1 + Math.sin(time * 1.35) * 0.012) * (1 - p * 0.2))        // breathing (~4.6 s)
    r.position.set(0, baseY + p * 1.0 + Math.sin(time * 0.9) * 0.045, 0)               // idle float + scroll drift
    r.rotation.set(0, -p * 0.6, Math.sin(time * 0.7) * 0.006)                           // scroll-linked turn
    const fine = matchMedia('(pointer: fine)').matches
    t.rotation.y = THREE.MathUtils.damp(t.rotation.y, fine ? pointer.x * 0.28 : 0, 3.2, dt)
    t.rotation.x = THREE.MathUtils.damp(t.rotation.x, fine ? -pointer.y * 0.12 : 0, 3.2, dt)
    scene.environmentRotation.y = time * 0.16 + p * 1.2                                 // light slowly travels across the metal
  })

  return (
    <group ref={root}><group ref={mover}><group ref={tilt}>
      <mesh geometry={geo} rotation={[Math.PI, 0, 0]}>{/* SVG y-axis points down: rotate, don't mirror */}
        <meshPhysicalMaterial ref={mat} vertexColors metalness={0.35} roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.12} envMapIntensity={0.7} />
      </mesh>
    </group></group></group>
  )
}

export default function Hero3D({ progress, active, onReady }: Props) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.5]} camera={{ position: [0, 0, 9], fov: 35 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <Suspense fallback={null}>
        <LogoRig progress={progress} onReady={onReady} />
        <Sparkles count={55} scale={[14, 6, 4]} size={2} speed={0.2} opacity={0.4} color="#2447E5" />
        <Environment resolution={256}>{/* procedural studio: no external HDR download */}
          <Lightformer form="rect" intensity={5} position={[0, 6, -4]} scale={[16, 3, 1]} />
          <Lightformer form="rect" intensity={3.2} position={[-7, 0, 3]} scale={[2.5, 10, 1]} />
          <Lightformer form="rect" intensity={3.2} position={[7, 0, 3]} scale={[2.5, 10, 1]} />
          <Lightformer form="rect" intensity={2.4} position={[0, 0, 9]} scale={[18, 9, 1]} />
          <Lightformer form="rect" intensity={4} position={[0, 4, 7]} scale={[10, 1.4, 1]} />
          <Lightformer form="ring" intensity={2} position={[0, -3, 4]} scale={6} />
        </Environment>
        <ContactShadows position={[0, -2.5, 0]} opacity={0.18} scale={10} blur={2.8} far={4} />
      </Suspense>
    </Canvas>
  )
}
