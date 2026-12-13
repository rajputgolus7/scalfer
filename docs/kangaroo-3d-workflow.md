# Kangaroo mascot — assessment and recommended Blender workflow

## What exists today
`public/logo.svg` is a **traced flat logo**, extruded at runtime into one rigid mesh. It has no anatomy, skeleton or separate parts, so
limb motion, blinking, ear movement or a run/walk cycle cannot be authored on it — forcing those would look robotic.
Option D (premium mascot, restrained motion) is what the current hero implements. Options A/B need a new model.

## Recommended path to a rigged mascot (Option A + B)
1. **Model** a stylised kangaroo in Blender using the logo silhouette as a front/side reference (clean quad topology, ~8–15k triangles). Separate eye and ear shapes or use shape keys.
2. **Rig** an armature: spine (3 bones), neck, head, 2 ears, tail chain (4–5 bones), 2 arms, 2 legs.
3. **Animate** one seamless 6–8 s `Idle` loop: breathing (spine/chest scale), tail sway, ear flick, head turn; `Blink` as a shape-key track. Optional short `Look` poses driven from code (mouse).
4. **Export** GLB: Draco or Meshopt compression, textures ≤1024px (KTX2/WebP), target <1.5 MB. Names: armature `Armature`, clips `Idle` and `Blink`.
5. **Integrate** in `Hero3D.tsx`: `useGLTF('/models/kangaroo.glb')` + `useAnimations` to play `Idle`; keep the existing mouse damping, scroll progress and environment-sweep code; keep the static fallback for low-end/mobile devices.
Integration is roughly a small, contained change once a GLB with those clips exists. It is **not implemented now** because no such model exists and it cannot be built or tested without Blender.

## Existing scripts
`blender/scripts/generate_assets.py` (extrudes the logo and builds an abstract set) has not been executed — Blender is unavailable in the build environment.
