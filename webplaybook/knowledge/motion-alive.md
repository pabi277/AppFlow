# Motion & aliveness — the "feel of alive" contract (web track)

> Established 2026-12-20 as an agent decision (reversible on owner
> objection), from a measured audit: five live, well-built sites were
> compared with this playbook's own outputs — the playbook's sites
> passed every gate and still read as **dead** (0 exit animations, 0
> glow, one-shot reveals that settle permanently), while the live sites
> kept the first screen breathing. No gate asked for motion; this file
> is that gate's content. Companion rubric: root `knowledge/visual-pass.md`
> dimension 6; enforcement: `webplaybook/knowledge/quality-gates.md`
> §3/§5/§6. **Raw counts are not the goal** — one loop repeated 59× is
> wallpaper; placement, light, exits and variety are what a visitor
> *feels*.

## 1. The motion contract (hard rules — every site)

- Animate only `transform` and `opacity` as primary properties. Banned
  in `transition:` lists and `@keyframes`: `width`, `height`, `top`,
  `left`, `right`, `bottom`, `margin`, `padding`, `border-radius`;
  `box-shadow` never *transitions*. Small elements may transition
  `color`, `background-color`, `border-color`.
- Layout-safe alternatives: `overflow: hidden` line masks;
  `grid-template-rows: 0fr → 1fr` for height; `scaleX()` for progress;
  width set instantly (no transition) when an indicator must resize.
- ONE easing per site (default `cubic-bezier(0.22, 1, 0.36, 1)`);
  interactions 150–300 ms; entrances ≤ 320 ms; ambient loops 4–12 s.
- Staggered entrances: `min(index, 6) × 60ms` — hard cap 360 ms.
- `@media (prefers-reduced-motion: reduce)` at the END of the CSS:
  durations → 1 ms, iterations → 1, `scroll-behavior: auto`, every
  reveal forced visible, press/hover transforms off. Nothing may be
  left invisible, mid-flight, or looping.
- `<noscript>` fallback forces reveals visible; hidden entrance states
  exist only when JS will remove them.
- Scroll work: `requestAnimationFrame` + passive listeners;
  IntersectionObserver unobserves after reveal; `will-change` sparingly.

## 2. The aliveness rules (the feel — scored as Visual Pass dimension 6)

- **R1 — First-viewport breathing:** ≥4 *distinct* infinite ambient
  loops exist above the fold (background tilt/drift, floating layer,
  pulsing light, blinking caret…). The hero never fully rests.
- **R2 — Exits:** every overlay (sheet, modal, toast, menu, preloader)
  animates OUT with transform/opacity before it disappears — CSS
  `visibility` delay or an `.is-leaving` class; nothing just vanishes.
- **R3 — Variety:** ≥6 *distinct* loop types on the page (float,
  drift, pulse, blink, sweep, rotate, tilt, gradient-shift). One
  animation reused everywhere scores low — repetition is wallpaper.
- **R4 — Narrative entrance:** one staged sequence on load (boot
  lines, typed status, staged reveal) of 2–4 s that tells a mini-story.
- **R5 — Interaction feedback:** every interactive element answers the
  finger: `:active` press on touch, hover state (glow-rise, lift) on
  `@media (hover: hover)`.
- **R6 — Light:** static glow tokens are allowed (neon `text-shadow`
  halos, glowing borders) and may opacity-pulse — shadows still never
  transition. Glow reads as energy even at rest.
- **R7 — Depth (optional):** CSS 3D is contract-safe — `perspective`
  parent, ±2–5° tilt loops (8–12 s), `translateZ` parallax layers, 3D
  flip cards. One `perspective` per section; disable under
  reduced-motion; keep amplitude small on phones.
- **R8 — Personality (DECIDE-ONCE):** soft/calm ↔ cyber/loud, recorded
  verbatim with date in `docs/DECISIONS.md`
  (`knowledge/owner-design-inputs.md` Channel C). A calm site still
  must move — *stillness* is the failure, not volume. Score dimension 6
  against this personality.

## 3. Enforcement

- **Visual Pass dimension 6** (`knowledge/visual-pass.md`): score 1–10
  against R1–R8 and the recorded personality; pass needs ≥7 and the
  six-dimension total ≥48/60.
- **Quality gates** (`webplaybook/knowledge/quality-gates.md`): §3
  hands-on pass checks motion on a real phone (reduce-motion ON and
  OFF); §5 records that aliveness is craft, not optional delight.
- **Born alive:** `webplaybook/templates/starter-index.html` ships the
  reveal + observer + reduced-motion baseline — a new site is never
  motionless.
- **Launch:** `webplaybook/templates/launch-checklist.md` walks the
  motion pass before the production domain points here.

## 4. Self-audit (grep-able, before claiming a UI phase done)

```bash
# distinct infinite loop names (want ≥6; count usages, not decls)
grep -rhoE 'animation:[^;]*infinite' css/ | sort -u | wc -l
# exits exist (overlay has a leave path, not just display:none)
grep -rn 'is-leaving\|visibility' css/ js/ | head
# contract: banned properties inside keyframes/transitions
awk '/@keyframes/{f=1} f&&/}/{f=0} f' css/*.css | \
  grep -nE '(width|height|top|left|margin|padding|border-radius):'
# reduced-motion block is last
grep -n 'prefers-reduced-motion' css/*.css | tail -1
```

Anything not provable here is a Visual Pass finding — fix and re-score,
never a silent gap.
