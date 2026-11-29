# Chandan Jha — QA Engineer portfolio

Single-page portfolio. The first half is a scroll-driven 3D journey through the eight
stages of the QA lifecycle (React Three Fiber). The second half is plain DOM CV content.

**Status: Phase 1 — Foundation** (see "Build phases" below).

## Setup

Requires Node 20 LTS or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build to dist/
npm run preview    # serve dist/ locally
```

Add `?debug` to the URL to show the live scroll offset, active station and local progress.

## How the scroll works

- **One scroll system: native document scroll.** No scroll hijacking.
- `#journey` is a tall spacer (`JOURNEY_VH` = 14 viewports, in `src/state/journey.js`).
  Its scroll progress 0→1 is the *offset* that everything reads.
- Station ranges come from `src/data/scenes.json` (`range`). The hero owns `0 → 0.08`.
- `src/three/CameraRig.jsx` moves the camera along two `CatmullRomCurve3` splines
  (position, look-at) through the nine stations in `src/three/stations.js`.
  For the first 35% of each scene's range the camera travels in; for the rest it holds
  while that scene's local animation plays. Both curves are damped with
  `THREE.MathUtils.damp` (lambda 4).
- `useSceneProgress(index)` gives a scene its normalised 0→1 progress. It is driven by
  scroll, not time, so scrolling back reverses it exactly.
- Only the active station and its neighbours are visible.
- The canvas is `React.lazy`-loaded (Three.js is a separate chunk) and unmounts once
  the journey has scrolled off screen, which releases the WebGL context.

## Decisions and amendments to the brief

Approved at the phase 1 gate review:

- **Native document scroll instead of drei `ScrollControls`.** `ScrollControls` lives
  inside the canvas, so unmounting the canvas after scene 8 would remove the scroll
  container with it.
- **`curve.getPoint` instead of `getPointAt`,** so stations land exactly on their
  control points. To keep speed even: stations are spaced roughly evenly
  (`npm run check:spacing` fails above 1.25× longest/shortest leg), and each leg is
  arc-length remapped inside `CameraRig`.
- **`PCFShadowMap`** (three r18x removed `PCFSoftShadowMap`).
- **Content source:** the resume PDF in `public/` overrides the brief's figures.
  Percentage-improvement claims are kept off the site.
- **Character animation:** Quaternius CC0 instead of Mixamo. Where an office motion
  isn't available, the character holds a seated or standing idle and the scene's
  meaning is carried by props, camera and UI animation.

Amended acceptance criteria:

- *Console:* no console errors, and no warnings originating from this project's code.
  Library-internal deprecation warnings (e.g. `THREE.Clock` inside React Three Fiber)
  are not blockers.
- *Lighthouse mobile Performance 75+* applies to the **fallback path**. The 3D path's
  score is reported separately for information. GPU-less Lighthouse runs render WebGL
  in software.

## Asset pipeline (from phase 2)

Raw downloads (Mixamo character + clips, CC0 props) go in `raw/`, which is git-ignored.
Compress each one before it goes into `public/models/`:

```bash
npx @gltf-transform/cli prune    in.glb out.glb
npx @gltf-transform/cli resample out.glb out.glb
npx @gltf-transform/cli dedup    out.glb out.glb
npx @gltf-transform/cli draco    out.glb out.glb
npx @gltf-transform/cli resize --width 1024 --height 1024 out.glb out.glb
npx @gltf-transform/cli webp     out.glb out.glb
```

Record every third-party asset in `ASSETS.md` with its licence and source URL.

## Fonts

Self-hosted latin `woff2` subsets in `public/fonts/` (Sora 600/700, Inter 400/500,
JetBrains Mono 400/500, about 121 KB total). They are copied from the `@fontsource`
packages; after upgrading those, run `npm run fonts`.

## Deploy

Vercel: build `npm run build`, output `dist`, Node 20. Cache and security headers are in
`vercel.json`.

## Build phases

| Phase | Scope | Status |
|---|---|---|
| 1 | Foundation: tokens, fonts, data, canvas, camera rig, scroll mapping | **done, awaiting review** |
| 2 | Scene 1 complete (character, props, overlay, reveal) | |
| 3 | Scenes 2–4 | |
| 4 | Scenes 5–8 | |
| 5 | DOM sections | |
| 6 | Device tiering + 2.5D fallback | |
| 7 | SEO, Lighthouse, deploy | |
