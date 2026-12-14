# AGENTS.md — KCC – Kalinga Craft and Cousin

Authoritative project rules, anti-hallucination constraints, design system, and engineering standards for every step of this repository.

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

## 3. Anti-Hallucination Rules (Highest Priority)

1. **Client facts come only from `/content` files filled by the user.** Never invent artisan names, villages, prices, years, awards, certifications, GI claims, testimonials, statistics, addresses, phone numbers, map coordinates, or social links.
2. **Missing values**: Render a visible `[To be confirmed: ...]` marker in development (`process.env.NODE_ENV !== 'production'`) and hide that entire block in production.
3. **No fabricated or stock imagery**: Never generate, draw, or pull stock images of Patachitra, sarees, or artisans. Use plain labelled placeholder frames with correct aspect ratios and `alt` fields until real client photography is supplied.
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

## 4. Design System

### Colour Palette (Patachitra Pigments)

| Token | Hex | Role |
| --- | --- | --- |
| `--sankha` | `#EFEDE6` | Page ground (conch white) |
| `--hingula` | `#8E1F1B` | Signature colour, used as whole fields like the painted ground of a *pata* |
| `--kala` | `#17120F` | Text and line work (lamp black) |
| `--haritala` | `#D9A21B` | Small accent: active nav line, focus ring on dark. **Never** text on `--sankha`. |
| `--neela` | `#1F2F5C` | Journal and secondary sections |
| `--patra` | `#3F5A3A` | Tiny tags only |

- **Approximate visual balance**: 60 / 22 / 12 / 4 / 2.
- **Forbidden surfaces**: No gradients, glassmorphism, neon, or soft-shadow cards. The artwork supplies all other colour.
- **Reference images**: If provided, use only to tune warmth and proportion, never to copy layout.

### Typography

- **Display & story headings**: `Eczar` (via `next/font/google`)
- **Body & UI**: `Anek Latin` (via `next/font/google`)
- **Accent script**: `Anek Odia` (via `next/font/google`)
- **Scale & measure**: Fluid sizes with `clamp()`, body `17–18px`, measure `60–75ch`, **sentence case** throughout.

### Layout & Structural Motif

- **Grid**: 12 columns desktop, 8 columns tablet, 4 columns mobile.
- **Composition**: Asymmetric editorial composition; square-cornered artwork frames (`rounded-none`).
- **One structural motif**: A double-rule frame inspired by the painted border of a *pata*, used **only** on the navbar, story view, and footer. Simple original SVG geometry — no fake traditional clip art.

### Banned Patterns

- All-caps eyebrow labels
- One coloured word in a headline
- `01` / `02` / `03` numbering anywhere **except** the real making process on `/craft`
- Identical rounded cards
- Fade-up reveal on every section
- Arrows appended to buttons
- Stat counters
- Filler copy ("timeless elegance", "unleash", "elevate", lorem ipsum, etc.)

---

## 5. Navigation & Footer

### Navbar

- **Desktop (`>= 1024px`)**: Floating bar inset `16–24px`, double-rule frame with notched corners (SVG or `clip-path`).
  - Left: brand mark/title.
  - Centre: `Home`, `Collection`, `The Craft`, `Our Story`, `Journal`.
  - Right: `Visit us` button.
  - Hover & focus: one indicator slides between links (`Motion` `layoutId`).
  - `Collection` opens a panel (`Sarees`, `Paintings`, each with an image slot); opens by hover, click, or keyboard; closes on `Esc` and delayed pointer leave.
  - Compacts after scrolling; hides on scroll down past `400px`, returns on scroll up. Clear active state.
- **Mobile & Tablet (`< 1024px`)**: Compact bar + menu button. Full-screen `--hingula` sheet unrolls from the top; large links stagger once; WhatsApp and call actions at the bottom; focus trap; stop Lenis while open.

### Footer (Every Page)

- Full `--hingula` field with the double-rule frame motif.
- Contains brand, page links, contact info, and social links only if provided in `/content/site.ts`.
- Bottom row: copyright on the left; bottom right **exact string**:
  `Made by - Cynerza Systems Private Limited`

---

## 6. Pages & Routes

1. **Home (`/`)**:
   - Hero: one real saree or painting in the frame beside the headline; the border draws once on load; no slider.
   - Featured sarees (3–4, one large asymmetric lead).
   - "Read a saree": live interactive example of motif hotspots.
   - The craft in brief.
   - Paintings strip.
   - Visit the studio (hours and WhatsApp).
2. **Collection (`/collection`)**:
   - Tabs: `Sarees` (default) and `Paintings`.
   - Theme filters appear **only** if content data defines themes.
   - Editorial grid, no prices. Desktop hover shows a second image; tap/click opens the story.
3. **Story View (`/collection/[slug]`) — Signature Feature**:
   - **Desktop (`>= 1024px`)**: Saree image stays pinned left while its story unrolls on the right like a scroll.
   - Chapters: *The tale*, *Read the motifs* (hotspots on the image; choosing one zooms to it), *Colours and cloth*, *The hands*, *Care*. A chapter renders **only** if it has data.
   - **Mobile (`< 1024px`)**: Image first with pinch-zoom; tappable hotspots open a bottom sheet; chapters stacked below.
   - Grid-to-story shared image transition via Motion, with a plain fallback.
   - `"Enquire about this saree"` (or painting) opens WhatsApp with the piece name prefilled.
4. **The Craft (`/craft`)**:
   - Making process as a true sequence (editable steps in `/content`; do not assume silk is prepared like a cloth *patta*).
   - Pigment swatches.
   - Raghurajpur context (general tradition facts only).
5. **Our Story (`/story`)**:
   - Origin, people, workshop — strictly from `/content`.
6. **Journal (`/journal` and `/journal/[slug]`)**:
   - Editorial list and article template from local `/content/journal/` files.
   - No invented posts; design a thoughtful empty state.
7. **Visit & Contact (`/contact`)**:
   - WhatsApp, call, email, address, hours; map only when coordinates are provided.
   - Enquiry form (`name`, `phone`, `interest`, `message`) with validation.
   - Submit opens WhatsApp (`https://wa.me/...`) with the composed message. Never show a fake "sent" confirmation.
8. **Custom 404 (`app/not-found.tsx`)**:
   - Editorial 404 page matching the design system.

---

## 7. Motion, Responsiveness & Quality Bar

### Motion

- Lenis for wheel scrolling, native touch scrolling on phones, completely disabled under `prefers-reduced-motion`.
- **Only these elements animate**:
  1. Hero border draw (once on load)
  2. Nav active/hover indicator (`layoutId`)
  3. Mobile menu unroll (`clip-path`)
  4. Story view scroll unroll
  5. Grid-to-story shared image transition & hotspot zoom
- Duration `150–600ms`. Only `transform` and `opacity` (plus `clip-path` for the unroll).

### Responsive Design

- Target breakpoints/widths: `360`, `390`, `768`, `1024`, `1280`, `1440`, `1920px`.
- Zero horizontal scroll at `320px`.
- Touch targets `>= 44px`.
- Nothing available by hover only.
- Test landscape phone orientations.
- Pinned split layouts stack below `1024px`.
- Respect safe-area insets (`env(safe-area-inset-*)`).

### Quality Bar

- WCAG 2.2 AA contrast across all surface/text pairs (note: never `--haritala` text on `--sankha`).
- Full keyboard navigation and clearly visible focus rings (`--haritala` on dark fields, `--hingula`/`--kala` on light fields).
- Semantic HTML landmarks, exactly one `<h1>` per page.
- `next/image` with accurate `sizes` attributes.
- Performance targets: LCP `< 2.5s`, CLS `< 0.1`.
- Zero console errors; `next build` passes with strict TypeScript.

---

## 8. Content Model

All client data lives in `/content/`:

- `/content/site.ts` — brand constant, contact (WhatsApp, phone, email, address, coordinates), studio hours, social links, studio copy slots.
- `/content/sarees.ts` — array of `Saree` records.
- `/content/paintings.ts` — array of `Painting` records.
- `/content/craft.ts` & `/content/story.ts` — editable making process steps and KCC origin/workshop copy slots.
- `/content/journal/` — local journal article files (empty by default until client supplies posts).

### Core Saree Schema

```ts
export interface PieceImage {
  src: string;
  alt: string;
  role: 'full' | 'pallu' | 'border' | 'detail';
  aspectRatio?: string;
}

export interface MotifHotspot {
  x: number; // percentage 0-100 set by client
  y: number; // percentage 0-100 set by client
  title: string;
  meaning: string;
}

export interface PigmentInfo {
  name: string;
  source?: string;
  swatchHex?: string;
}

export interface ArtisanCredit {
  name: string;
  village?: string;
  consent: boolean;
}

export interface Saree {
  slug: string;
  name: string;
  images: PieceImage[];
  theme?: string;
  tale?: string;
  motifs?: MotifHotspot[];
  fabric?: string;
  colours?: PigmentInfo[];
  artisan?: ArtisanCredit;
  daysToMake?: number;
  care?: string;
}
```

- Render `artisan` **only** when `artisan.consent === true`.
- Hotspot `x` and `y` are percentages supplied in `/content`; never guess or fabricate motif meanings.
