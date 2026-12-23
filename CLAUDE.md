# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) and other coding agents working in this repository. `AGENTS.md` points here: this is the single source of truth. Keep it current when you change a convention.

## Project

HDM Heaven's Dew Montessori school website — Koforidua, Ghana. Next.js 16 App Router + React 19 (React Compiler) + TypeScript, Tailwind v4, shadcn/ui, `motion`, Lenis, Supabase.

## Commands

**Package manager: Bun**

```bash
bun dev                # Start development server
bun run build          # Production build (also type-checks)
bun start              # Start production server
bun x tsc --noEmit     # Type-check only
bun lint               # ESLint — currently crashes (minimatch/brace-expansion hoisting in the lockfile); use tsc + build
bun add-component      # Add shadcn/ui component (e.g. bun add-component button)
bun run db:seed        # Seed the database (idempotent)
bun run db:sample:add      # Insert SAMPLE news + calendar events (marked, see below)
bun run db:sample:remove   # Delete every sample row; real content untouched
```

No tests are configured. Verify every change with `bun x tsc --noEmit` and `bun run build`.

---

## Ground rules (from the site owner — follow exactly)

1. **Never reword existing copy.** Titles, descriptions, labels, hero text and button text stay word for word unless the user asks for a change. Redesign = layout, type, colour, spacing, accessibility, performance — not words.
2. **Text colour:** body text and titles are near-black (`text-foreground`, token `--hdm-ink`). Do **not** use navy (`text-primary`) for text on light backgrounds. **Gold accent words stay gold** (`<span className="text-secondary">…</span>` inside titles).
3. **Icons keep their default colour** (inherit `currentColor`). Don't tint icons gold/cyan or change their colour on hover/open.
4. **Every `page.tsx` is a server component** and exports `metadata`. Client logic lives in child components.
5. **One component per file.** Never define a sub-component inline in a parent file.
6. **Sections the user didn't ask to redesign** keep their design but still get the consistency / SEO / accessibility / performance upgrades below.
7. **School name:** write "HDM Heaven's Dew Montessori" or "Heaven's Dew Montessori School" - never "Heaven's Dew Montessori" on its own. Exception: the anthem lyrics, which are sung as written.
8. Don't commit unless asked. When asked, split work into focused conventional commits.

---

## Architecture

### Folder conventions

| Folder | Purpose |
|--------|---------|
| `src/app/(main)/` | Public route segments. `src/app/(admin)/`, `src/app/(auth)/` for the dashboard and login. |
| `src/components/layout/` | Site-wide: `nav-bar.tsx`, `footer.tsx` (server), `back-to-top.tsx`, `site-layout.tsx`, `school-logo.tsx`, `smooth-scroll.tsx` |
| `src/components/pages/<page>/` | Page composition components (own the `<main>`) |
| `src/components/shared/` | Reusable atoms — see "Shared building blocks" |
| `src/components/ui/` | shadcn/ui primitives — **do not edit by hand** (exception: `carousel.tsx` exports `useCarousel`) |
| `src/features/<page>/` | Data files (`.ts`) + section components for that page |
| `src/features/navbar/` | Menu data (`nav-data.ts`) and all menu components |
| `src/features/footer/` | Footer data (`footer-data.ts`) |
| `src/features/home/` | Home sections, cards, `home-queries.ts` (server data) |
| `src/lib/` | `utils.ts` (`cn`), `brand-tones.ts`, `jsonLd.ts`, `faqSchema.ts`, `media.ts`, `supabase/*` |
| `src/hooks/` | `use-header-scroll.ts`, `use-mobile.ts` |
| `src/styles/font.ts` | `headingStyle` (legacy serif — home hero only) |

### Root layout

`src/app/layout.tsx`: `MotionProvider` → `SiteLayout` (NavBar + children + `footer` prop) with `<Footer />` passed in so the footer stays a server component. JSON-LD (Organization + FAQ) in `<head>`.

**There is no `<main>` in the layout** — each page component owns its `<main>`. Never add one to the layout.

The header is `position: fixed` (56px phones, 72px from `md`). Anything sticky must sit below it: `top-14 md:top-[72px]`, or `top-24` for side navigation. Filter bars that stick at `top-0` take the header’s place (`data-header-takeover`, see News/Gallery/Calendar).

---

## Design system

### Colours (three brand colours)

| Token | Use |
|-------|-----|
| `bg-primary` | Navy — dark sections, cards, header. `text-primary-foreground` (white) on it |
| `bg-secondary` / `text-secondary` | Gold — accents, accent words in titles, active/current indicators, primary buttons |
| `bg-accent` | Cyan — third brand colour for cards/pills |
| `text-foreground` | Near-black text (`--hdm-ink`). Use `/70` for body copy, `/60` for muted |
| `text-secondary-foreground` | Near-black text on gold |
| `bg-muted` | Light grey cards / page header |

Header, footer and the filter bars that replace the header are solid `bg-primary` (no transparency) so their navy matches.

Card sets rotate navy → gold → cyan with `brandTone(index)` from `src/lib/brand-tones.ts`.

### Typography

- **Titles (owner's choice, Dec 2026):** serif. `section-title` utility — Georgia via `font-display` (`--font-display`), bold 700, `clamp(2.25rem, 3.6vw, 3.25rem)` on every page (never give one title its own size), near-black, `text-wrap: balance`. Keep gold accent words as `<span className="text-secondary">`. Other big titles (article headline, "You might also like") use `font-display font-bold`.
- **Go easy on navy (owner's choice):** no full-width navy sections on the home page. Use `bg-background` / `bg-muted`; navy is for the header, footer, buttons and single cards.
- **Label to title gap on the home page:** always 40px from the gold rule of `SectionLabel` to the title, on every screen size.
- **Home section titles** are always CAPITALS, except "Common questions" (owner's choice): add `uppercase` next to `section-title` (don't retype the words).
- **Page banners (`PageHeader`):** serif bold like the live site: line one italic, line two gold, gold accent line bottom-left (on by default).
- **Card / sub headings:** `font-heading font-semibold tracking-tight`.
- **Small labels:** `text-[11px] font-bold uppercase tracking-[0.3em]` (never smaller than 10px).
- **Body:** default sans (Geist), `text-foreground/70`–`/80`, `leading-relaxed`.
- `headingStyle` is the same Georgia serif as an inline style (older code). In new code use the `font-display` class. The home hero `<h1>`: `font-display` black italic CAPITALS, `text-[clamp(1.5rem,9vw,3.85rem)] md:text-[clamp(3rem,7vw,6.5rem)]`, always exactly two lines (lines don't wrap; size scales with width on phones; 9vw is the largest that fits, owner's choice), `leading-[0.9] tracking-tight`. Do not change it.
- `.about-heading` is deprecated (now identical to `section-title`); use `section-title`.

### Layout & spacing

| Utility / class | Use |
|-----------------|-----|
| `site-container` | Full width up to 1440px, centred, side padding 16 / 32 / 64px (phone / tablet / laptop+). **Same as the navbar** — use it for any full-width wrapper so edges line up with the header and footer. |
| `section-inner` | Max-width 82rem content block inside a padded `.section` |
| `.section` | Section padding with the same side padding as `site-container` |
| `.page-section` | **Standard top/bottom padding for every section of an inner page** (40 / 56px). Use it so all sections are spaced the same |
| `.section-head` | Standard gap under a section's title block (tag + title + intro), 40 / 48px |
| `.section-half` | Older reduced padding (news pages); new inner-page sections use `.page-section` |
| `.section-tag` | Row style used by `SectionTag` |
| `.num-row` | Numbered row style used by `NumberedList` |

### Shared building blocks (`src/components/shared/`)

| Component | Use |
|-----------|-----|
| `PageHeader` | Banner at the top of every inner page (label + two-line h1, line 2 gold, description). Uses `site-container`. |
| `SectionHead` | Inner-page section heading: `SectionTag` + `h2.section-title` (with id for `aria-labelledby`) + optional intro. Use it instead of hand-rolled heading blocks. |
| `SectionTag` | Left-aligned label (gold rule + uppercase text) for inner-page sections. `tone="light"` on navy; `as="h3"` for sub-section titles. |
| `SectionLabel` | Centred label with a gold rule underneath — home page sections. |
| `SectionSubNav` | Row of links between the pages of one menu group (Academics / Campus Life / Community), right under the banner. Light, gold underline on the current page; not sticky. |
| `AnimateInView` | Scroll reveal (`yOffset`, `xOffset`, `duration`, `delay`, `once`). Respects reduced motion. |
| `CTAButton` | Pill buttons. On light sections use `variant="outline"` (navy outline, e.g. "View Full Calendar"). |
| `CarouselArrows` + `CarouselButton` | The original "<" ">" carousel buttons — always use these for carousels. |
| `ResponsiveDialog` | **The only pop-up shell** (public site and admin): centred dialog on laptops, bottom sheet on phones, never taller than `80dvh`. Title stays fixed, content scrolls. Never build a pop-up from `ui/dialog` or `ui/sheet` directly. Delete confirmations keep `AlertDialog`; the gallery lightbox and mobile menu are full-screen by design. |
| `FormDialog` | Button that opens a form in `ResponsiveDialog`. Use for every public form. |
| `FormInput` / `FormSelect` / `FormTextarea` (`FormField.tsx`) | Labelled fields; `look="rounded"` for the grey pill style (gold border on focus). Pair with `useSimpleForm` + `sendContactMessage` (`src/hooks/use-simple-form.ts`), `FormSuccess`, `FormError`. |
| `HDMLetters` | Background watermark at `opacity-[0.04]` in dark sections. |

### Animation

- `motion` via `MotionProvider` (`reducedMotion="user"`). Standard ease `[0.16, 1, 0.3, 1]`.
- Lenis smooth scroll is desktop-only and off for reduced motion; it is window-based, so `position: sticky` works as long as no ancestor has `overflow: hidden`.
- Never add `overflow: hidden` to an ancestor of a sticky element.

---

## Navigation

All menu content lives in `src/features/navbar/nav-data.ts` — the single source for desktop and mobile. Five groups (max five):

| Group | Pages |
|-------|-------|
| About | Our Story (`/about-us`, includes Our Leadership), Gallery, News & Announcements, Contact Us |
| Admissions | Apply, Tuition & Fees, Visit Campus (+ "Admissions questions" footer link) |
| Academics | Programmes, The School Day (`/academics/school-day`), School Calendar (`/calender`) |
| Campus Life | Sports & Clubs, Facilities, Wellbeing, House System (`/campus-life/house-system`) |
| Community | Parents & Families, Service & Outreach |

- **Footer hover** (`.site-footer` in `globals.css`, CSS only): on hover the navy panel draws in and gold shows left, right and bottom. At rest no gold shows, on phones too (a tap on the footer reveals it). Owner's choice: keep it.
- `isActivePath(pathname, href)` / `isGroupActive(pathname, item)` decide the current page everywhere. Links with `#` or `?` are never "current".
- **Desktop** (`main-nav-menu.tsx`): pill menu; a highlight slides (`layoutId="nav-pill"`) to the hovered item, then the open menu, then the current page's group. Current group text is gold. The dropdown is white with near-black text; its current item has a gold bar and bold text. One dropdown panel stays mounted and swaps contents. Icons via `MenuIconTile`.
- **Mobile** (`nav-overlay.tsx` + `mobile-menu*.tsx`): full-screen white drawer sliding from the top, with a navy top bar that matches the header, and numbered big titles in near-black. Sub-pages hang off a connecting tree line; the current page has a thicker gold branch and bold near-black text (gold text is unreadable on white), its group title has a gold underline, and the group opens automatically.
- Header: transparent over the home hero at the top, navy with blur otherwise. Gold "Apply now" button (`/admissions/apply`) in the header and mobile menu. The home hero has no buttons.

---

## Pages

### Redesign status

| Page | Status |
|------|--------|
| Home (`/`) | Done |
| About → Our Story, Gallery, News & Announcements, Contact Us | Done |
| Admissions → Apply, Tuition & Fees, Visit Campus | Done |
| Academics → Programmes, The School Day, School Calendar | Done |
| Campus Life → Sports & Clubs, Facilities, Wellbeing, House System | Done |
| Community → Parents & Families, Service & Outreach | Done |

### Consistency checklist for each page

1. Titles → `section-title` (serif, keep gold accent words); sub headings → `font-heading font-semibold`; replace inline `headingStyle` and `font-black italic` with the shared classes.
2. Labels → `SectionTag` (inner pages) — no hand-rolled label markup.
3. Wrappers → `site-container` / `.section` / `section-inner` so edges match the navbar.
4. No navy text on light backgrounds (`text-primary` → `text-foreground`); gold stays gold; icons default colour.
5. Labels ≥ 10px; body copy ≥ `/70` opacity for contrast.
6. Repeated markup → a shared component in its own file.
7. `next/image` with correct `sizes`; `priority` only for above-the-fold images.
8. Semantic HTML (`section aria-labelledby`, lists as `ul/ol`, `dl` for facts), one `<h1>` per page (from `PageHeader`).
9. Verify with `bun x tsc --noEmit` and `bun run build`.

### Home page data

`src/app/page.tsx` is async with `export const revalidate = 300` (ISR, 5 min). It calls `getHomeData()` (`src/features/home/home-queries.ts`), which uses the cookie-free `createPublicClient()` (`src/lib/supabase/public.ts`) so the page stays static. Each query fails soft to an empty list. The home calendar loads from the 1st of the current month to +120 days; visitors can browse 3 months ahead but not back (history lives on `/calender`).

### Route notes

- School calendar: `/calender` — events and terms load on the server (`calender-queries.ts`, ISR 5 min, refreshed by the admin calendar API). Gold backgrounds are not used for sections; closing bands use `bg-muted`.
- The `/calender` folder name is a typo — don't rename it without updating imports, nav and sitemap.
- News: `/news-&-announcements` (ampersand intentional).
- Moved routes (permanent 308 redirects in `next.config.ts`): `/campus-life/school-day` → `/academics/school-day`, `/community/house-system` → `/campus-life/house-system`.
- When adding or moving a route, update `SITE_PAGES` (`src/lib/llms/site-pages.ts`, feeds sitemap + llms.txt), `nav-data.ts`, the relevant sub-nav and the path passed to `pageMetadata`.
- Home experience cards link to About anchors: `#vision`, `#houses`, `#story`, `#montessori`, `#philosophy`. About section ids live in `sideNavSections` (`src/features/about-us/about.ts`).

### Sample data

`supabase/seed/sample-data.ts` inserts demo news posts (slug `sample-…`) and calendar events (id `sample-ev-…`) into the **live** Supabase project. Remove with `bun run db:sample:remove` before real content goes live. Never present sample rows as real school information.

---

## SEO, link previews & AI (llms.txt)

- **Site address:** `https://hdm.edu.gh` (`SITE_URL`), without `www`. The host redirects `www` to it, so never write `www` in links or metadata.
- **Page metadata:** wrap every page's metadata in `pageMetadata(path, {...})` (`src/lib/metadata.ts`). It sets the canonical address, site name, locale, a large Twitter/X card and a share image showing the page title. Pages only write `title` and `description` (plus `openGraph`/`twitter` text if it differs).
- **Share image:** `/og?title=…` (`src/app/og/route.tsx`): school photo, crest, school name and page title, 1200×630. Must stay a JPEG under ~300 KB or WhatsApp shows no picture. Articles use their own photo when they have one.
- **Structured data:** `src/lib/structured-data.ts` (School + WebSite in the root layout; FAQPage on the home page only, matching the visible FAQ; NewsArticle + BreadcrumbList on articles). Render with `<JsonLd>` (`src/components/shared/json-ld.tsx`). Contact facts come from `footer-data.ts`. No self-written reviews/ratings in structured data.
- **Page list:** `SITE_PAGES` (`src/lib/llms/site-pages.ts`) feeds both `sitemap.xml` and `llms.txt`. Add new public pages there.
- **llms.txt / llms-full.txt** are generated (`src/app/llms*.txt/route.ts`, `src/lib/llms/build-llms.ts`) from the same data the pages show, hourly. Sample rows are excluded.
- **Robots:** admin and login are noindex and disallowed; search engines, AI assistants and link-preview bots are welcome.
- Icons and `site.webmanifest` live in `public/` (files in `src/app` are only served for Next's own names like `favicon.ico`).
- Search console codes: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`.

## Database & Storage (Supabase)

**Storage bucket:** `media` (single bucket for everything).

**Storage path conventions:**
```
gallery/events/{year}/filename
gallery/student-activities/{year}/filename
gallery/campus/{year}/filename
gallery/staff/{year}/filename
gallery/events/covers/filename   ← event cover photos only
news/filename
programmes/filename
staff/filename
```

**Three Supabase clients:**

| Client | File | When to use |
|--------|------|-------------|
| Browser (anon) | `src/lib/supabase/client.ts` | Client components needing auth state |
| Server (SSR cookie) | `src/lib/supabase/server.ts` | Server components, RSC auth checks |
| Service role | `src/lib/supabase/service.ts` | Admin API routes only — bypasses RLS |

**URL helpers (`src/lib/media.ts`):**
```ts
getMediaUrl(storagePath)            // always use for public image display
getTransformedMediaUrl(path, opts)  // Supabase Pro image transforms — DO NOT use on free plan
buildStoragePath(folder, year, filename)
```

If `NEXT_PUBLIC_SUPABASE_URL` is not set in Vercel env vars, all `getMediaUrl()` calls return relative paths — images break in production. `SUPABASE_SERVICE_ROLE_KEY` must also be set (server-only, never `NEXT_PUBLIC_`).

**Key tables (`src/lib/supabase/types.ts`):**

| Table | Purpose |
|-------|---------|
| `media_assets` | Every uploaded file — `storage_path`, `alt`, `title`, `width`, `height`, `mime_type`, `file_size`, `metadata` |
| `media_categories` | Category slugs + domain (`gallery_photos`, `gallery_videos`, `gallery_events`) |
| `gallery_photos` | Links asset → gallery + category |
| `gallery_videos` | Video entries (YouTube/Vimeo URLs or direct) |
| `gallery_events` | Event albums with cover photo, `photo_count`, `video_count` |
| `gallery_event_photos` | Join table: event → photos (photos here must NOT appear in the public Photos tab) |
| `news_posts` | Articles — `content: Array<{type: 'paragraph'|'pullquote', text}>` |
| `announcements` | Urgent/info notices with expiry |
| `academic_terms` | School term dates (`is_current` flag) |
| `calendar_events` | School calendar entries |
| `staff_members` | Staff profiles linked to a media asset |
| `admin_profiles` | Admin users with role (`super_admin`, `school_admin`, `support_admin`) |
| `admissions_faqs` | FAQ entries managed via admin |
| `school_settings` | Key-value store for site-wide settings |

**Gallery public API rule:** Photos that belong to a `gallery_event_photos` row must NOT appear in the public Photos tab (`/api/gallery?main=photos`). The route excludes them by fetching all linked `photo_id`s and calling `.not('id', 'in', '(...)')`.

---

## Admin Dashboard

**Route group:** `src/app/(admin)/admin/` — all routes protected by the admin layout which calls `getCurrentAdmin()` and redirects on failure.

**Three roles:**

| Role | Capabilities |
|------|-------------|
| `super_admin` | Full CRUD on all resources + manage all users |
| `school_admin` | Full CRUD on gallery/news/calendar/staff/faqs, read-only settings/users |
| `support_admin` | Create/read/update gallery/news/calendar, read-only everything else |

**Resources:** `gallery`, `news`, `calendar`, `staff`, `faqs`, `settings`, `users`

**Every admin API route starts with:**
```ts
const { admin, db, err, json } = await apiGuard(req, 'gallery', 'create')
if (err) return err
// db = service-role client (bypasses RLS)
// admin.profile.role = verified role
// json = typed NextResponse.json helper
```

See `src/lib/admin/api-guard.ts`, `src/lib/admin/permissions.ts`, `src/lib/admin/types.ts`.

---

## Upload Flow (Signed URL Pattern)

**Never send files through Next.js API routes** — Vercel has a ~4.5MB serverless body limit.

4-step flow (all wired in `src/features/admin/gallery/upload-helpers.ts`):
1. **Compress** — browser Canvas API resizes to max 2048px, converts to JPEG 85% (GIFs skip)
2. **Sign** — `POST /api/admin/gallery/upload/sign` → server checks auth + RBAC, generates signed Supabase upload URL
3. **Upload** — browser PUTs file directly to Supabase via signed URL (XHR for progress)
4. **Record** — `POST /api/admin/gallery/upload/record` → server inserts `media_assets` + `gallery_photos`, handles event linking

```ts
import { signAndUpload } from '@/features/admin/gallery/upload-helpers'

await signAndUpload({
  file,
  folder: 'gallery/events/2026',
  alt: 'Description',
  title: 'Title',
  categorySlug: 'events',
  categoryDomain: 'gallery_photos',
  eventId: 'uuid-here',       // optional — links photo to event album
  skipGalleryEntry: false,    // true = asset only, no gallery_photos row (for cover photos)
  onProgress: (p) => ...,
})
```

The old `/api/admin/gallery/upload` route is **retired — returns 410**. Do not use.

---

## Email (Resend)

Forms that send emails use the Resend API directly from API routes. Required env vars:
- `RESEND_API_KEY`
- `ADMISSIONS_EMAIL` — recipient for admissions applications
- `CONTACT_EMAIL` — recipient for general contact form submissions

Pattern: `POST https://api.resend.com/emails` from the API route, `from: "HDM <noreply@hdm.edu.gh>"`.

---

## All Images Use `unoptimized`

Gallery `<Image>` components use `unoptimized` — this bypasses the Next.js image optimizer so images load directly from the Supabase CDN. This avoids timeouts on large files. Always use `getMediaUrl(storagePath)` to build the URL.

`next.config.ts` remotePatterns uses a broad Supabase pattern: `pathname: "/storage/v1/**"` (covers both `object` and `render` paths).