# AGENTS.md — KCC – Kalinga Craft and Cousin

Authoritative project rules, anti-hallucination constraints, design system, and engineering standards for every step of this repository. Updated for **Phase 6A (Art Direction Overhaul)**.

---

## 1. Project Identity & Scope

- **Brand**: `"KCC – Kalinga Craft and Cousin"` — keep in one config constant inside `/content/site.ts`.
- **Client**: A business in Bhubaneswar, Odisha, selling hand-painted Patachitra sarees (primary) and Patachitra paintings. Offline today; this site is their main public face.
- **Type**: Showcase website, **not** e-commerce. No cart, checkout, prices, wishlist, login, or "Buy now".
- **Success**: A visitor trusts the work is authentic, understands the story behind a piece, and enquires or visits.
- **Audience**: Saree buyers in India (mostly on phones), gift buyers, collectors, overseas visitors.
- **Language**: English. Odia script only as a rare accent (`ପଟ୍ଟଚିତ୍ର`).
- **Scope**: Front end only. Backend, SEO campaigns, and photography are handled elsewhere.

---

## 2. Stack (Strict)

- **Framework**: Next.js (latest stable installed), App Router, TypeScript `strict: true`. Not a Vite React SPA.
- **Styling**: Tailwind CSS with design tokens defined as CSS variables.
- **Animation**: Motion (`motion`, import from `"motion/react"`).
- **Smooth Scroll**: Lenis (`lenis`, React helpers from `"lenis/react"`). Never `@studio-freight/lenis`.
- **Media & Fonts**: `next/image`, `next/font`.
- **UI Primitives**: Custom components. Unstyled Radix primitives are allowed for accessible dialogs and menus.
- **Exclusions**: No database, no authentication, no AI features inside the site, and no extra packages without asking the user first.

---

## 3. Anti-Hallucination & Demo Content Rules (Highest Priority — Updated Phase 6A)

1. **Client facts come only from `/content` files filled by the user.** Never invent prices, awards, certifications, GI claims, testimonials, people's names, statistics, street numbers, phone numbers, map coordinates, or social links.
2. **Preview demo copy & production release guard**:
   - During art-direction preview, `[To be confirmed]` placeholders are replaced by restrained, natural sample copy explicitly flagged `demo: true`.
   - Show one small `"Demo content"` badge in preview whenever any `demo: true` item exists.
   - **Production release guard**: Running a production release build (`KCC_PRODUCTION_RELEASE=true next build` / `npm run build:release`) MUST fail while any `demo: true` item remains in `/content`. Standard preview `next build` passes without the release flag.
3. **Reference demo photography (`/public/demo` & `/content/credits.ts`)**:
   - Reference preview images live in `/public/demo/` and are recorded with author, license, and source in `/content/credits.ts`.
   - Display a public reference credits list and clearly mark every demo photograph `"Reference image, not KCC work"`.
   - **Never** caption a person or artisan hands in a demo photograph as KCC's artisan.
   - Replace every `/public/demo/` file with verified client photography before production release.
4. **Permitted general facts about the Patachitra tradition** (never present these as claims about specific KCC pieces):
   - *patta* means cloth, *chitra* means picture.
   - An Odisha tradition closely linked to Jagannath culture of Puri and the craft village Raghurajpur.
   - Traditional cloth canvas: cotton coated with white stone powder and tamarind-seed gum.
   - Traditional colours include conch-shell white (*sankha*), lamp-soot black (*kala*), *hingula* red, and *haritala* yellow.
   - Also painted on tussar silk and palm leaf.
5. **No unverified material/pigment claims**: Never state that a KCC piece uses natural colours unless its `/content` record explicitly says so.
6. **Honesty about APIs, packages, and checks**: If unsure that an API or package exists, check or say so. Never claim you tested something you did not run.
7. **Scoped edits & transparency**: Change only what the current step asks. List every file touched at the end of every response.

---

## 4. Design System (Updated Phase 6A)

### Colour Palette (Patachitra Pigments)

| Token | Hex | Role |
| --- | --- | --- |
| `--sankha` | `#EFEDE6` | Page ground (conch white) with subtle woven cloth grain |
| `--hingula` | `#8E1F1B` | Signature colour, used as whole fields like the painted ground of a *pata* |
| `--kala` | `#17120F` | Lamp black: text, line work, and dark exhibition rooms |
| `--haritala` | `#D9A21B` | Small accent: active nav line, floral border highlights, focus ring on dark. **Never** text on `--sankha`. |
| `--neela` | `#1F2F5C` | Journal and secondary sections |
| `--patra` | `#3F5A3A` | Tiny tags and botanical border leaves only |

- **Field rhythm**: Alternate full fields of `--sankha` (with very subtle cloth grain), `--kala`, and `--hingula`. No two consecutive sections share a layout.
- **Forbidden surfaces**: No glossy gradients, glassmorphism, neon, or soft-shadow SaaS cards. Subtle readability scrims on full-bleed photography are allowed solely for WCAG AA contrast.

### Typography

- **Display & story headings**: `Eczar` (via `next/font/google`) — monumental scale `clamp(3rem, 8vw, 8rem)` for hero/exhibition display headlines with tight leading (`0.94–1.02`).
- **Body & UI**: `Anek Latin` (via `next/font/google`), calm 17–18px, measure `60–75ch`, **sentence case** throughout.
- **Accent script**: `Anek Odia` (via `next/font/google`).

### Layout & Signature 1: Three-Band Patachitra Border System

- **Grid**: 12 columns desktop, 8 columns tablet, 4 columns mobile. Asymmetric museum-exhibition composition; square-cornered artwork frames (`rounded-none`).
- **Three-band border motif**: Replaces bare double CSS lines with a rich three-band *pata* border:
  1. Outer rope / geometric bead-and-diamond band
  2. Main floral creeper (*lata*) with lotus buds and curling vine
  3. Thin inner line
- Uses scanned strips from `/public/ornament` if present; otherwise clean repeatable SVG tiles with dedicated corner lotus medallions.
- Used on: Hero frame, major section transitions, Navbar underside floral band, Story View frame, and Footer closing border.

### Banned Patterns

- All-caps eyebrow labels
- One coloured word in a headline
- `01` / `02` / `03` numbering anywhere **except** the real making process
- Identical rounded cards
- Fade-up reveal on every section
- Arrows appended to buttons
- Stat counters
- Filler copy ("timeless elegance", "unleash", "elevate", lorem ipsum, etc.)

---

## 5. Navigation & Footer (Updated Phase 6A)

### Navbar

- **Desktop (`>= 1024px`)**: Floating bar inset `16–24px`, crowned with clean framing and a continuous floral band underneath.
  - Left: brand title.
  - Centre: `Home`, `Collection`, `The Craft`, `Our Story`, `Journal`.
  - Right: `Visit us` button.
  - Hover & focus: one `--haritala` indicator slides between links (`Motion` `layoutId`).
  - `Collection` opens a wide exhibition panel (`Sarees`, `Paintings`, each with a large artwork plate); opens by hover, click, or keyboard; closes on `Esc` and delayed pointer leave.
  - Compacts after scrolling; hides on scroll down past `400px`, returns on scroll up. Clear active state.
- **Mobile & Tablet (`< 1024px`)**: Compact bar with subtle floral band beneath + menu button. Full-screen `--hingula` sheet unrolls from the top; large links stagger once; WhatsApp and call actions at the bottom; focus trap; stop Lenis while open.

### Footer (Every Page)

- Full-bleed lamp-black `--kala` field (creating clean contrast below the `--hingula` Visit band) crowned by a full-width closing three-band Patachitra border.
- Oversized monumental `Eczar` brand name spanning the top of the footer.
- Page links, contact details, social links only when supplied, and a reference image credits list from `/content/credits.ts`.
- Bottom row: copyright on the left; bottom right **exact string**:
  `Made by - Cynerza Systems Private Limited`

---

## 6. Pages & Routes (Home updated for Phase 6A)

1. **Home (`/`) — In Order**:
   1. **Hero (`100svh`)**: Large three-band framed saree artwork on `--sankha` with cloth grain; monumental `Eczar` headline overlapping the frame edge; border draws once on load; image settles from `scale: 1.06` to `1`.
   2. **Look Closer (Signature 2)**: Full-bleed `--kala` sticky painting pinned while scroll glides across three details (face & gaze, painted border, fine brushwork) with short captions (`Motion` `useScroll` + `useTransform`). Shorter scroll track on mobile; three still cropped plates for `prefers-reduced-motion`. Keyboard jump buttons included.
   3. **Sarees**: Large `3:4` portrait rail on `--sankha`; scroll-driven horizontal track on desktop (`useScroll` + `useTransform`), native snap-swipe on mobile; reduced-motion horizontal snap fallback.
   4. **The hands**: Full-bleed studio brushwork photograph on `--kala` directly beside the ordered making process (`01`–`05`).
   5. **Paintings**: Asymmetric museum gallery wall on `--sankha` with mixed frame sizes.
   6. **Visit**: Full-bleed `--hingula` field separated by a three-band border, with studio address, hours, and WhatsApp CTA.
2. **Collection (`/collection`)**: Tabs (`Sarees`, `Paintings`), editorial grid, no prices.
3. **Story View (`/collection/[slug]`)**: Pinned three-band framed image desktop + unrolling story chapters; mobile pinch-zoom + hotspots + bottom sheet; WhatsApp enquiry.
4. **The Craft (`/craft`)**: Making process sequence, pigments, Puri/Raghurajpur lineage.
5. **Our Story (`/story`)**: Exhibition essay strictly from `/content/story.ts`.
6. **Journal (`/journal` and `/journal/[slug]`)**: Local journal list, article template, and empty state.
7. **Visit & Contact (`/contact`)**: Validated enquiry form opening WhatsApp; map only with coordinates.
8. **Custom 404 (`app/not-found.tsx`)**.

---

## 7. Motion, Responsiveness & Quality Bar

### Motion (Updated Phase 6A)

- Lenis for wheel scrolling, native touch scrolling on phones, completely disabled under `prefers-reduced-motion`.
- Authorised animations:
  1. Hero border draw once on load + hero image settle (`scale: 1.06 → 1`)
  2. Look Closer pinned scroll pan & zoom (`useScroll` + `useTransform`; 3 still crops under `prefers-reduced-motion`)
  3. Sarees portrait rail desktop horizontal scroll (`useScroll` + `useTransform`; snap-scroll under `prefers-reduced-motion`)
  4. Nav active/hover indicator (`layoutId`) & Collection panel reveal
  5. Mobile menu unroll (`clip-path`)
  6. Story view scroll unroll, grid-to-story transition & hotspot zoom
- Only GPU-composited `transform`, `opacity`, `clip-path`, and SVG stroke draw (`pathLength`).

### Responsive Design & Quality Bar

- Checked at `390`, `768`, `1440` (and zero horizontal scroll down to `320px`).
- Touch targets `>= 44px`; full keyboard navigation; WCAG 2.2 AA contrast; `prefers-reduced-motion` honoured everywhere.
- `next/image` with accurate `sizes` attributes; strict TypeScript; zero console errors.
