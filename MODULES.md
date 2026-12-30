# MODULES.md

Contracts for every module. Add a row here before creating a module.

## L0 Foundation — `src/tokens/`
| File | Responsibility |
|---|---|
| `color.css` | Hero palette: navy canvas, white type, mist paragraphs, steel and field accents |
| `type.css` | Geist / Geist Mono families, fluid type scale, weights, leading, tracking |
| `space.css` | Spacing scale, radii, gutter, nav size, z-index layers |
| `motion.css` | Durations (ms) and easings, readable from CSS and JS |
| `reset.css`, `base.css` | Browser normalisation; document defaults, focus ring, skip link |

## L1 Shared
| Module | Public API | Must not |
|---|---|---|
| `lib/math` | `clamp`, `lerp`, `damp`, `smoothstep` | Touch the DOM |
| `lib/motion` | `useReducedMotion()`, `readDuration(name)`, `readEasing(name)`, `useCraftCycle(count, everyMs, running)` → `{ index, tick, pick }` (moves on one step per wait while running; shared by hero-statement and the Manifesto concept) | Animate anything itself |
| `lib/scroll` | `useSmoothScroll(enabled)` (Lenis on motion's frame loop), `usePinProgress(ref)` (0..1 through a pinned section) | Know about sections |
| `lib/tokens` | `readCssVar(name)` | Define values |
| `lib/viewport` | `useMediaQuery(query)`, `useElementSize(ref, enabled)` | Decide layouts itself |
| `lib/theme` | `useTheme()` → `{ theme, toggle }`: light/dark on `<html>`, follows the system until the visitor picks, remembered on the device | Hold colours (those are tokens) |
| `lib/fx` | `readFxFlags(search)` → `FxFlags` | Read `window` itself |

## L2 Effects — `src/effects/`
| Effect | Public API | Off / reduced motion |
|---|---|---|
| `ascii-sculpture` | `<AsciiSculpture src label phrase placement cursorLabel enabled />`: the logo typed in mono glyphs over a full phrase field; it can turn in 3D (360° on its own, toward the pointer, or by flick; `LOGO_MOTION`, still for now), moving over the field leaves a water-wake trail; entrance ripple and twinkle | The flat logo and field drawn once, still |

Inside `ascii-sculpture`: `build-grid.ts` (phrase grid, logo tiers and the field under the logo, pure), `glyph-atlas.ts` (pre-rendered glyphs), `paint-base.ts` (the cached resting field), `paint-frame.ts` (repaints only cells the turned logo, wakes, ripples or twinkle change), `twinkle.ts` (twinkling logo cells), `logo-wake.ts` (the tilting logo drops wakes from the edge that dips, pure), `logo-pulse.ts` (logo-shaped water ripple from the outline, pure), `waves.ts` (wake and ripple shapes, pure), `logo-volume.ts` (the logo as an extruded solid: texel mask, depth, bevel distance, pure), `trace-solid.ts` (one ray through the solid, pure), `project-logo.ts` (shades the turned solid into a cell overlay, anti-aliased outline, pure), `mark-material.ts` (the Blender material as Blinn-Phong plus softbox, pure), `logo-motion.ts` (picks how the logo moves: look, flick or turn), `look-at.ts` (turns partway toward the pointer with a SmoothDamp follow, pure), `spin-body.ts` (zero-gravity flick spin with homing, or the 360° turntable, pure), `pointer-input.ts` (hover → flick spin, move → wakes), `create-sculpture-loop.ts` (frame loop, pauses off screen, skips idle frames), `retype-queue.ts` (coalesces phrase swaps: 140 ms intent, one per 700 ms, latest wins), `create-sculpture.ts` (the engine: build, phrase swap, pointer, ripples), `drop-ripple.ts` (the page-load ripple, scroll-scrubbed, from the dropped logo, pure), `sculpture-pointer.ts` (the pointer API: look, flick, trail, click), `cylinder-warp.ts` (bows the finished frame on a vertical cylinder, strip by strip), `row-scramble.ts` (rows scramble as a sweeping edge reaches them), `AsciiSculpture.tsx` (React wrapper, observers; `style`, `scrub`, `warp` and `edge` props).

## L2 Animations — `src/animations/`
| Animation | Public API | Off / reduced motion |
|---|---|---|
| `scroll-scramble` | `<ScrollScramble text progress from to glyphs className enabled />`: characters type in over a scroll range, each scrambling through `glyphs` then locking, staggered from the first (motion.dev `stagger`); reverses with the scroll; screen readers get the plain text | Plain text |
| `section-reveal` | `<SectionReveal className delay rise enabled>`: a section's block fades and rises into place the first time it scrolls into view (motion.dev `whileInView`, once); `delay` staggers a feature's blocks | Plain div, shown at once |

## L2 Components — `src/components/`
| Component | Public API |
|---|---|
| `button` | `<Button href variant="solid" \| "label" \| "text" />`: link styled as a button |
| `theme-toggle` | `<ThemeToggle theme onToggle labels />`: sun/moon icon button that flips light and dark |
| `section-head` | `<SectionHead content id className />`: a section's h2 (its `id` labels the section) and the one line under it |
| `loop-video` | `<LoopVideo src poster label labels enabled />`: muted loop that plays only on screen and not paused, with a Pause/Play button; off shows the poster |

### Added 2026-11-09
| Module | Public API |
|---|---|
| `components/smart-link` | `<SmartLink href … />`: router `Link` for site paths, plain `<a>` otherwise |
| `components/page-meta` | `<PageMeta meta />`: the page's `<title>` and description (React 19 hoists them) |
| `lib/router` | `useRouteScroll()`: top of page on route change, or the `#hash` target |
| `lib/supabase` | `submitEnquiry(fields)` → `"sent" \| "mail" \| "rate" \| "invalid" \| "failed"`; `canStoreEnquiries`. Loads supabase-js only on send; no keys → `"mail"` |
| `lib/fx/fx.ts` | `fx`: the URL's fx flags, read once |
| `animations/time-scramble` | `<TimeScramble text glyphs play enabled />`: scroll-scramble driven by time, replays when `play` changes |
| `effects/ascii-type-field` | `<AsciiTypeField text glyphs enabled />`: one canvas of glyphs where `text` reads out brighter; churns slowly, glows near the pointer |
| `effects/glyph-backdrop` | `<GlyphBackdrop glyphs />`: the fixed, faint ASCII rows behind the page, drawn once per resize |

## L3 Features — `src/features/`
| Feature | Input | Composes |
|---|---|---|
| `top-bar` | `SiteContent` | button, theme-toggle, lib/theme: edge-aligned bar, wordmark, section links, one action |
| `hero-statement` | `StatementContent`, `motion` | button, scroll-scramble, lib/motion: the first screen (Figma "Hero · big type + craft list (G)", 2026-11-09). Craft's work full-bleed, "I make [word] that sell." bottom left, craft list top right, timed tabs at the foot. `useCraftCycle` (the 2.4 s cycle, in `lib/motion` since 2026-11-13), `CraftWord.tsx` (the scrambling word), `CraftPicker.tsx` (list and tabs, one choice) are hero-statement only |
| `work-index` | `CatalogueContent` | section-head, smart-link: every piece by craft, sideways rows with View all; `?craft=` narrows to one craft as a grid |
| `work-detail` | `CatalogueContent`, `WorkItem`, next `WorkItem`, `motion` | button, smart-link, loop-video: one piece at its own proportions, outside links, Next. `WorkMediaView.tsx` is work-detail only |
| `enquiry-form` | `EnquirePageContent`, email | lib/supabase: name, email, company, timeline, message + honeypot; inline errors; Supabase or mailto fallback. `Field.tsx`, `validate.ts` are enquiry-form only |
| `clients-marquee` | `ClientsContent`, `moving` | the client names row; loops left, pauses on hover; "via Medialuv." credits |
| `reel-grow` | `ReelContent`, `pinned` | lib/scroll: centre reel with neighbours peeking, counter and arrows; pinned, the centre grows full-bleed. `ReelStage.tsx` (the three reels and Play) is reel-grow only |
| `selected-work` | `WorkContent`, `pinned`, `reveal` | section-head, section-reveal (the head), lib/scroll, lib/viewport: six cards on a sideways track pinned to scroll, craft chips, progress and counter. `WorkCards.tsx` is selected-work only |
| `services` | `ServicesContent`, `motion` | section-head, section-reveal, time-scramble: six craft rows; hover or focus scrambles the title and shows that craft's work |
| `tools` | `ToolsContent`, `motion` | section-head, section-reveal: five tool groups with counts and badge chips |
| `testimonials` | `TestimonialsContent`, `motion` | section-head, section-reveal: one quote at a time with arrows; renders nothing while content has no quotes |
| `enquire-band` | `EnquireBandContent`, `motion` (glyph field), `reveal` | button, ascii-type-field, section-reveal: the close, the ask and three steps beside "LET'S TALK" in glyphs |
| `site-footer` | `FooterContent`, nav `Link[]`, cta `Link`, `ContactContent` | index ledger: the address large over numbered link columns (Sections, Contact, Elsewhere when filled; no eyebrow or services, those live in the contact close), base row with wordmark, note, back to top (Figma "2 · Index ledger", 2026-11-09) |
| `c-studio` (redesign-v2 concept A) | `ConceptsContent` (studio, shared), `WorkContent`, `ServicesContent`, `ToolsContent`, a catalogue email, `motion` | ascii-sculpture, smart-link: masthead, Corridor hero (the mark printed in ink over its typed field, two guides), bento, case, crafts, desk, close, colophon |
| `c-manifesto` (redesign-v2 concept B) | `ConceptsContent` (manifesto, shared), `CatalogueContent`, the Game Theory email, `motion` | time-scramble, loop-video, smart-link, lib/motion: slab nav, Poster hero ("I make [red word] that sell.", one round of the craft cycle), Feature Stack (six crafts, the work follows the pointer), case, record table, letter close |
| `c-darkroom` (redesign-v2 concept C) | `ConceptsContent` (darkroom, shared), `CatalogueContent`, `ImageContent` (mark), the CS 180 clips, `motion` | ascii-sculpture, loop-video, smart-link: edge nav, Ledge hero (the sculpture in amber as the field), three plates, every-piece index with a print of the row in hand, sheet, letter close |

## L4 Pages — `src/pages/`
| Page | Responsibility |
|---|---|
| `Layout.tsx` | Every page's frame: glyph-backdrop, top-bar, `<Outlet />`, site-footer; smooth scroll; route scroll |
| `WorkIndex.tsx`, `WorkDetail.tsx` | `/work`, `/work/:slug` (unknown slug → NotFound), each followed by enquire-band |
| `concepts/ConceptsLayout.tsx`, `ConceptsIndex.tsx` | `/concepts`: the redesign review frame (no site chrome, concept fonts, A/B/C switcher) and the index of the three directions |
| `concepts/Studio.tsx`, `Manifesto.tsx`, `Darkroom.tsx` | `/concepts/studio`, `/manifesto`, `/darkroom`: each concept Home, its tokens on `<html data-scheme>` via `lib/theme/use-concept` |
| `Enquire.tsx` | `/enquire`: the ask and enquiry-form |
| `NotFound.tsx` | `*`: plain 404 (not in Figma yet) |
| `Home.tsx` | Reads fx flags and reduced motion, starts smooth scroll, composes glyph-backdrop, top-bar → hero-statement → clients-marquee → reel-grow → selected-work → services → tools → testimonials → enquire-band → site-footer (Figma Home v4.1) (2026-11-07 rebuild; hero-statement replaced intro 2026-11-09) |
