# SCALFER — Progress (update 5)

## Update 5 (this session)
- **Removed from portfolio:** YouTube Shorts Automation and Scheme Sathi (`PROJECTS` in `src/data.ts`). The "AI & Technology Solutions" filter hides itself because it now has no projects.
- **Enquiry form → WhatsApp:** after validation, "Send Enquiry via WhatsApp" opens `wa.me/916284823649` with a pre-written message holding name, phone, email, service, budget and project description (`CONTACT.whatsappNumber` in `src/data.ts`). It opens inside the tap so phone browsers don't block it, with a same-tab fallback. The visitor must tap Send in WhatsApp; fully automatic delivery needs the WhatsApp Business API. A best-effort copy still goes to the Supabase `submit-enquiry` function if configured, and its failure never blocks the visitor. The success card offers "Open WhatsApp again" and "Send another enquiry".
- **Phone priority:** section padding reduced on phones (`py-16`, `px-5`), anchors clear the fixed header (`scroll-mt-16`), menu button 44px, menu links, "Explore Service" links, filters and buttons raised to 40px+ tap height, form fields 16px (no iOS zoom). Checked at 360, 390, 430 and 768 px: no horizontal overflow, no tap targets under 36px.
- **Files changed:** `src/data.ts`, `src/pages/Home.tsx`, `src/components/Section.tsx`, `src/index.css`.
- **Remaining:** test on real phones (WhatsApp app handoff, the intro); optional WhatsApp Business API for automatic delivery; items listed under update 4.

---

## Update 4 (previous)
**Particle logo intro** (`src/components/LogoIntro.tsx`, mounted in `Home.tsx` before `<main>`)
- Source shape: the real `public/logo-900.png`. `scripts/gen-logo-points.py` samples its lit pixels (jittered grid, ~1,980 points) into `src/lib/logoPoints.ts` (normalised x/y, shuffled with a fixed seed so any prefix is an even subset). Re-run it if the logo changes.
- Sequence (~3.4 s, driven by one GSAP timeline): scattered white/silver particles with depth (size, alpha) drift, then travel on curved paths in a left-to-right wave with short trails and faint neighbour links, settle into the logo, then the actual logo image crossfades in with a glow and a light sweep clipped to the logo's own pixels, brief hold, fade to the site. Click or any key skips.
- Plays once per browser session (`sessionStorage`). `?intro=1` forces a replay for QA.
- Performance: Canvas 2D, DPR capped at 2, particle count 2,000 desktop / 1,100 phones / 700 low-end (trails and links off on low-end, via `decideHero()`), single rAF loop, scroll locked only during the intro, everything cancelled on unmount.
- Reduced motion: no particles, just a 0.9 s logo fade, then the site.
- Navbar logo: normal image, with a hover glow and slight scale (`.nav-logo` in `index.css`).

**Pricing policy** (`src/components/Pricing.tsx`, `MAINTENANCE` in `src/data.ts`)
- New section "Transparent Pricing. No Surprises." (`#pricing-terms`), replacing the old "Maintenance and other costs" tiles.
- Domain: customer purchases, owns and renews it; never included.
- Hosting: free for the first year with eligible website packages, provided by SCALFER; renewal charges communicated before renewal.
- Website maintenance: ₹3,000/year, charged separately, not in the development price or the free hosting offer.
- Automation maintenance: customized quotation only. The old "from ₹2,999/month" is removed everywhere (grep confirmed). Website and automation policies are shown as separate.

**Files changed:** `src/components/LogoIntro.tsx` (new), `src/lib/logoPoints.ts` (generated), `scripts/gen-logo-points.py` (new), `src/pages/Home.tsx`, `src/components/Pricing.tsx`, `src/data.ts`, `src/index.css`.

**Verified:** `tsc --noEmit` clean, `vite build` OK; intro frames checked (scatter, assembly, reveal); no replay on reload; reduced-motion path; mobile viewport; no console errors; no horizontal overflow.

**Remaining**
- Test the intro on real phones and low-end devices (checked only in headless Chromium with software rendering).
- Decide which packages count as "eligible" for free hosting, and whether Best UI "Six-month support" should be reworded next to the maintenance terms.
- Update the pricing catalogue PDF if it still shows automation maintenance as a fixed price.
- Maintenance inclusions list, social handles (`SOCIALS`), real project URLs/images, backend credentials and deployment, rigged 3D kangaroo (see `docs/kangaroo-3d-workflow.md`).

---

## Update 3 (previous)
- Service cards: replaced the decorative circle with line-art icons per service (`src/components/ServiceIcon.tsx`; hover brighten, disabled for reduced motion).
- Hosting/domain tile now states: hosting free for the first year, client buys their own domain, third-party services billed separately (`MAINTENANCE.freeHostingYears` in `src/data.ts`).
- Verified: `tsc --noEmit` clean, `vite build` OK, 4 icons render, no horizontal overflow, no console errors except blocked Google Fonts in the sandbox.
- Still waiting on you: maintenance inclusions, automation vs website maintenance wording, Best UI six-month support wording, social handles (`SOCIALS` in `src/data.ts` is empty), real project URLs/images.

---

# Update 2 (previous)

## Changes completed
1. **Hero / kangaroo animation redesigned** (Option D + C, see "Animation approach"): slow decelerating glide-in with a single soft arc (no bouncing), breathing, slow light sweep across the metal, damped mouse tilt, GSAP ScrollTrigger-linked drift/turn. Material fixed (was rendering dark grey; now bright metallic white). Headline no longer collides with the logo.
2. **Capability-aware fallback**: static logo (CSS breathing + scroll parallax) for reduced motion, data-saver, no WebGL, low-end devices, mid/low-power phones, or if WebGL fails at runtime. Canvas pauses when the hero is off-screen. `?hero=static|3d` forces a mode for QA.
3. **All Hindi removed** (tagline, service names, marquee, `lang` attributes, docs). Site is English-only; browser scan finds 0 Devanagari characters.
4. **Hover system**: `.lit` surfaces get a cursor-following surface light, an illuminated edge, soft glow, lift and gentle tilt; siblings dim; buttons, links, form fields and the WhatsApp button have matching glow/focus states. Touch devices (no hover) skip hover-only effects; keyboard focus shows the glow.
5. **Pricing shows average indicative prices**, computed from numeric ranges in `src/data.ts` via `src/lib/pricing.ts`: ₹7,999 / ₹17,999 / ₹37,999 / ₹77,000 (website); ₹11,499 / ₹85,000 (automation). Open-ended ranges ("+") round to the nearest ₹1,000. Labelled as estimates, not quotations. Package names and features unchanged.
6. **Maintenance & other costs** panel: website maintenance ₹3,000/year, billed separately from development; hosting/domain/third-party services billed separately.
7. **Portfolio rebuilt as a data-driven component**: added ZEROSADMISSION, Kanha Transport, Gupta Library (merged into the existing Gupta Library entry, not duplicated); kept Scheme Sathi and YouTube Shorts Automation. Category filters (empty categories stay hidden), responsive grid, "View Project" only when `url` is set (none are set).

## Files modified / added
- Modified: `src/data.ts`, `src/index.css`, `src/pages/Home.tsx`, `src/components/Hero3D.tsx`, `tailwind.config.js` (earlier), `package.json`, `README.md`
- Added: `src/components/{Hero,Section,Pricing,Portfolio}.tsx`, `src/lib/{pricing,capability,useSurfaceLight}.ts`, `docs/kangaroo-3d-workflow.md`
- Renamed: `SCALFER_PROGRESS.md` -> `scalfer_progress.md`

## Animation approach selected and why
**D + C**: premium mascot with restrained, natural motion, reacting to mouse and scroll. The current model is a flat extruded logo with no skeleton, so breathing-body/blink/ear/limb animation (B) or a run cycle (A) can't be done honestly on it. Blender wasn't available here, so a rigged model wasn't produced. Full recommended workflow: `docs/kangaroo-3d-workflow.md`.

## Verification (headless Chromium + software WebGL, desktop 1440x900 and 390x844 mobile)
- `tsc --noEmit` clean; `vite build` OK; no console errors or failed requests (only Google Fonts, blocked in the sandbox)
- Hover: computed styles confirm glow, edge/surface light, lift/tilt, sibling dim, button glow (hover media emulated)
- Prices render as above; maintenance text present; 5 portfolio cards; category filter works; form validation shows all 6 errors; no horizontal overflow; reduced-motion uses static hero
- Not verified: real-GPU frame rate, real phones, real touch interaction, enquiry submission to a live backend

## Remaining tasks
- Rigged kangaroo GLB (Blender) and integration
- Real project URLs/screenshots (`url`, `image` fields in `src/data.ts`)
- Service-card 3D art (2D line icons done in update 3); social links (placeholders only); define what the ₹3,000/year maintenance includes
- Supabase setup, Resend, WhatsApp credentials; deployment

## Known issues / decisions to confirm
- Automation note still says "maintenance starts from ₹2,999/month" (from your original brief) next to website maintenance ₹3,000/year — confirm both are intended
- Scheme Sathi is filed under "AI & Technology Solutions" as a judgement call
- Best UI's included "six-month support" still shows; its relationship to annual maintenance isn't defined on the site
- Intro animation timing slows on very slow GPUs (GSAP lag smoothing); such devices normally get the static hero anyway
- Project cards show typographic visuals, not screenshots, until real images are supplied

## Next recommended steps
1. Commission/model the rigged kangaroo (see workflow doc)  2. Add real screenshots and URLs  3. Deploy and test on real phones  4. Configure the backend and run an end-to-end enquiry test

## Navy, ivory, gold and teal update
- Theme colours are CSS variables at the top of src/index.css.
- About: ivory band, four focus areas, team (src/components/Team.tsx, photos in public/team).

## Theme: Porcelain, Cobalt, Coral
- Colour variables at the top of src/index.css; logo, intro, 3D hero, favicon and share image recoloured.
