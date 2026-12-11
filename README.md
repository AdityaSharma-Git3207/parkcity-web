# ParkCity landing page

Marketing site for **ParkCity**, a product of OmnyKaa LLP. It is a standalone
Next.js project, separate from the mobile app in `../ParkCity/`. It has its own
dependencies and deploys on its own.

- Next.js 16 (App Router, `cacheComponents`) + TypeScript + Tailwind CSS v4 +
  lucide-react, with GSAP and Lenis for motion (loaded lazily, see "Motion").
- The page is one story, **"A day in the lot"**: Entry (hero) → Circling (the
  problem) → Find (how it works) → Bays (verification) → Your space (for
  owners) → Exit (download / waitlist, FAQ, footer). Every scene is drawn in
  SVG and CSS. There are no screenshots or phone mockups.
- Every page is prerendered at build time. The one server route is
  `POST /api/waitlist` (the waitlist form), which saves to Supabase.
- Colours, type, radius and shadows come from the app's `constants/tokens.ts`.

## Run it

Requires Node 20.9 or newer (tested with Node 22).

```bash
npm install
cp .env.example .env.local   # then fill in values (see below)
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (must pass before deploying) |
| `npm start` | Serve the production build locally |
| `npm run lint` | ESLint |

## Environment variables

Copy `.env.example` to `.env.local`. All four are optional for a local build.

| Variable | Exposed to browser | Read | Effect |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | build time | Canonical, Open Graph, sitemap and robots URLs. Falls back to `http://localhost:3000` |
| `NEXT_PUBLIC_DOWNLOAD_URL` | yes | build time | Set: APK download buttons. Empty: waitlist buttons and form |
| `SUPABASE_URL` | **no** | request time | Waitlist storage. Missing: the form answers 503 with the email fallback |
| `SUPABASE_SERVICE_ROLE_KEY` | **no** | request time | Same |

- `NEXT_PUBLIC_*` values are baked into the build. After changing one, rebuild
  (locally) or redeploy (Vercel).
- Never prefix the Supabase variables with `NEXT_PUBLIC_`.
- `.env.local` is git-ignored. Next.js loads it for `dev`, `build` and `start`,
  so with real Supabase keys in it, **local form tests write to your real
  table**. To test without storage, blank them for one command:
  `SUPABASE_URL= SUPABASE_SERVICE_ROLE_KEY= npm start`.

## Where things live

```
app/
  layout.tsx            Metadata (SEO, Open Graph, Twitter), fonts, navbar, footer,
                        smooth scroll, WaitlistRoot (waitlist state only)
  page.tsx              The landing page: the order of the zones
  globals.css           Design tokens (@theme) and every CSS animation,
                        the single source of truth for styles
  opengraph-image.tsx   Social share image (1200×630), generated at build time
  sitemap.ts robots.ts  sitemap.xml and robots.txt
  icon.png apple-icon.png   Favicons (copied from the app's assets)
  privacy/ terms/       PLACEHOLDER legal pages (see below)
  api/waitlist/route.ts Waitlist endpoint (validation, spam checks)
assets/fonts/           Barlow Condensed SemiBold TTF + OFL licence (OG image only)
components/
  sections/             One file per zone: Navbar Hero Circling Find Bays
                        YourSpace Exit Faq Footer (+ LegalPlaceholder)
  scenes/               The SVG drawings (…Lot, …Map) and their GSAP
                        timelines (…Motion); LotCar, MapCar, SceneSteps,
                        TicketGate (the barrier)
  motion/               SmoothScroll (Lenis), Headlight (cursor glow on the
                        night zone), Magnetic / useMagnetic (button pull)
  ui/                   ButtonLink, DownloadButton (pill or ticket look),
                        Container, TicketLift
  waitlist/             "Take a ticket" form: WaitlistRoot (tiny, always
                        loaded) + WaitlistDialog (lazy chunk)
lib/
  content.ts            ALL page copy
  site.ts               Site URL, company name, email, privacy and terms URLs
  config.ts             Download link logic (APK vs waitlist), mailtos
  motion.ts             Lazy GSAP loader, onMotionReady, shared media queries
  scene.ts              Scene timeline helper (desktop scrub / mobile one-shot)
  smooth-scroll.ts      Lenis registry so the dialog can pause scrolling
  waitlist.ts           Waitlist storage (server only): the Supabase insert
  waitlist-rules.ts     Waitlist field rules, shared by the form and the API
public/
  brand/                ParkCity mark (copied from the app)
```

## Change the copy

Edit **`lib/content.ts`**. Every visible string on the page is in that file:
headings, scene labels, FAQ, button labels, waitlist form text and alt text.
You should not need to touch any JSX. Keep to the honesty rules at the top of
the file.

## Motion

Everything moves with `transform` and `opacity` only. (The one exception is the
navbar shrinking on scroll.)

- **Hero intro:** pure CSS (`.intro-anim` in `globals.css`), so it doesn't wait
  for JavaScript. The first scroll, key press or tap (or 2.2 s) adds
  `html.intro-skip`, which jumps it to the end.
- **GSAP** (`gsap`, ScrollTrigger, DrawSVG) is **not** in the first load.
  `lib/motion.ts` imports it on idle after the first paint. Every scene asks for
  it through `onMotionReady`, which also cleans up on unmount.
- **Scenes** (`lib/scene.ts`, `MQ` in `lib/motion.ts`):
  - Desktop (≥768 px wide and ≥640 px tall): each scene sits in a CSS-sticky
    track and its timeline is scrubbed by scroll.
  - Phones and short windows: a short one-shot that plays when the drawing
    comes into view.
  - Both are built inside `gsap.matchMedia()`, so they are reverted when the
    query changes.
- **Lenis** smooth scrolling (`components/motion/SmoothScroll.tsx`) is for the
  mouse wheel only; touch keeps native scrolling. It runs on GSAP's ticker so
  scenes stay in sync. In-page links glide; the skip link keeps the browser's
  jump and focus. `lib/smooth-scroll.ts` lets the waitlist dialog pause and
  resume it.
- **Headlight and Magnetic:** desktop with a fine pointer only.
- **Reduced motion** (`prefers-reduced-motion: reduce`):
  - Lenis never starts, and no GSAP timeline or Headlight is created.
  - The CSS intro, sticky tracks and the waitlist printing and stamping
    animations are off.
  - Every scene shows its finished, readable final frame.

## Footer year

`Footer.tsx` prints the year with a tiny `"use cache"` component
(`cacheLife("days")`). With `cacheComponents` on, Next 16 doesn't allow reading
the clock during a plain prerender, so the page stays static and the year is
refreshed at most a day after New Year (the route shows `Revalidate 1d` in the
build output).

## Social share image

`app/opengraph-image.tsx` draws a 1200×630 PNG at build time:
- the mark, "Now in Bengaluru" and the hero headline in Barlow Condensed
- a top-down strip of a lot with one open bay

It is illustrative only: no counts, prices or availability. It reads the
headline from `content.ts`. Its colours are repeated by hand from `globals.css`,
because the image renderer can't read CSS variables. The renderer needs a TTF,
not the woff2 that browsers get, so a copy of the app's font lives in
`assets/fonts/` with its SIL Open Font License.

Company details (email, omnykaa.com link, privacy and terms URLs) are in
**`lib/site.ts`**. To hide the Privacy or Terms link in the footer, set its URL to
`""`.

## Set the download link

The app is distributed as an Android APK. There are no Play Store or App Store
listings yet, so the site shows no store badges.

Set `NEXT_PUBLIC_DOWNLOAD_URL` in `.env.local` (and in Vercel):

```bash
NEXT_PUBLIC_DOWNLOAD_URL=https://example.com/path/parkcity.apk
```

- **Set** (to an http or https URL): buttons read "Download for Android" and
  link to the APK, with a short note that it isn't a Play Store link.
- **Empty or invalid**: buttons read "Coming soon: join the waitlist" (navbar:
  "Join waitlist") and open the waitlist form (next section). Without
  JavaScript they fall back to a mailto to hello@omnykaa.com.

`NEXT_PUBLIC_*` values are **baked in at build time**. After changing one in
Vercel, **redeploy** for it to take effect.

## The waitlist form

While `NEXT_PUBLIC_DOWNLOAD_URL` is empty, every "Join waitlist" button (navbar,
mobile menu, hero, exit ticket) opens **"Take a ticket"**: a native `<dialog>`
styled as a ticket machine. It asks for role (driver / space owner / both),
email, an optional first name, city (Bengaluru or another) and consent.

- **Progressive enhancement.** The buttons stay real links (the mailto, or
  `/#download` in the navbar). `WaitlistRoot` intercepts the click and opens the
  form; if the form's code can't load, the link works as before.
- **Lazy.** Only `WaitlistRoot` (about 1 KB) is in the first load. The dialog is
  a separate chunk, fetched on idle after load or on the first hover, focus or
  touch of a button.
- **Honest.** Success ("On the list") is shown only after the server confirms
  the save. No counts, no queue position, no ticket number, no launch date.
  On any error the form keeps what was typed and offers retry plus the mailto.
- When `NEXT_PUBLIC_DOWNLOAD_URL` is set, none of this ships: the buttons are
  plain APK links.

### Storage: Supabase

Set these **server-only** variables (never with a `NEXT_PUBLIC_` prefix) in
`.env.local` and in Vercel:

```bash
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

- They are read at request time by `lib/waitlist.ts`, which inserts through
  Supabase's REST API with `fetch` (no SDK).
- Both the legacy `service_role` JWT and the newer `sb_secret_…` keys work. A
  JWT is also sent as `Authorization: Bearer`; an `sb_secret_` key only as
  `apikey`.
- **If either is missing (or the URL isn't https), the endpoint returns 503**
  and the form shows a calm error with the email fallback. It never shows a
  fake success.

Create the table yourself, `public.waitlist`, with these columns:

| Column | Type | Notes |
|---|---|---|
| `id` | `bigint` identity or `uuid` | primary key, generated by the database |
| `created_at` | `timestamptz` | `not null default now()` |
| `email` | `text` | `not null`, **unique**. Stored trimmed and lowercased |
| `name` | `text` | nullable. Up to 80 characters |
| `role` | `text` | `not null`: `driver`, `owner` or `both` |
| `city` | `text` | `not null`. Up to 80 characters; `Bengaluru` by default |
| `consent` | `boolean` | `not null`. Always `true` (the API rejects anything else) |
| `source` | `text` | `not null`. Always `landing` |

- The insert sends `email, name, role, city, consent, source`; `id` and
  `created_at` come from their defaults.
- The **unique constraint on `email` is required.** A repeat signup hits it
  (Postgres error `23505`), and the API answers exactly like a fresh signup,
  so the endpoint can't be used to check whether an address is on the list.
- Turn on Row Level Security with no policies. The service-role key bypasses
  RLS, and nobody else can read the list.

### What the endpoint checks

`POST /api/waitlist` validates everything on the server: email format and
length, role in the allowlist, name and city length, `consent === true`, a 4 KB
body limit, JSON only, and a same-origin check. All strings are trimmed and
cleaned of control characters.

Responses: `200 { ok: true }`; `400` with per-field codes (`invalid`) or
`too_fast`; `503` storage not configured; `502` storage failed. Messages are
generic. It never logs emails, names or request bodies, only status codes.

**Spam:** a hidden honeypot field (a bot that fills it gets a normal-looking
success and nothing is stored), and a minimum time between opening the form and
sending it (under 2 seconds is rejected). There is no in-memory rate limit,
because that does nothing on serverless. **If spam appears, the next step is
Vercel Firewall rate limiting on `/api/waitlist`, or Cloudflare Turnstile.**

## Set the site URL

`NEXT_PUBLIC_SITE_URL` (no trailing slash) drives canonical URLs, Open Graph
URLs, `sitemap.xml` and `robots.txt`. **TODO:** set it once the production
domain is decided. Until then it falls back to `http://localhost:3000`, which is
fine locally but **wrong in production**.

## Privacy and terms pages: read before changing DNS

The mobile app links to **https://park-city.in/privacy** and
**https://park-city.in/terms**, which are live today. The footer links to those
URLs.

`app/privacy/page.tsx` and `app/terms/page.tsx` are **placeholders only**. They
say "Content to be pasted from the live page", are `noindex`, and are left out
of `sitemap.ts`.

> ⚠️ **Do not point park-city.in at this project until both routes contain the
> real legal text.** Otherwise the app's privacy and terms links will open
> placeholder pages.

Once the real text is in:
1. Remove `robots: { index: false … }` from each page's metadata.
2. Add `/privacy` and `/terms` to `app/sitemap.ts`.
3. Optionally point `privacyUrl` and `termsUrl` in `lib/site.ts` to `/privacy`
   and `/terms`.

## Deploy on Vercel

1. Push this folder to a Git repository. It can be its own repo, or a folder in
   a monorepo.
2. In Vercel: **Add New → Project** and import the repo. If it's a monorepo,
   set **Root Directory** to `parkcity-web`.
3. The framework preset is detected as Next.js. Keep the default build command
   (`next build`) and output settings.
4. Under **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL` and
   `NEXT_PUBLIC_DOWNLOAD_URL` (can be empty) for Production and Preview. For
   the waitlist, also add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`
   (server-only; Production at least).
5. Deploy. After changing any `NEXT_PUBLIC_*` variable, redeploy.
6. Add your domain under **Settings → Domains**. Read the privacy and terms
   warning above first.

## Design tokens

`app/globals.css` maps the app's `constants/tokens.ts` into Tailwind v4
`@theme` variables:

| App token | Tailwind utility | Value |
|---|---|---|
| background | `bg-cream` | #FAF6EE |
| surface / surfaceMuted | `bg-surface` / `bg-surface-muted` | #FFFFFF / #F6EFE1 |
| text / textSecondary | `text-ink` / `text-ink-muted` | #1F1B14 / #6B6457 |
| primary / primaryDeep / primarySoft | `green` / `green-deep` / `green-soft` | #168653 / #116B42 / #E7F2E9 |
| gold / goldDeep | `gold` / `gold-deep` | #D6A02E / #8C6410 |
| champagne / champagneSoft | `champagne` / `champagne-soft` | #E8C879 / #F6ECD2 |
| border / borderStrong | `border-line` / `border-line-strong` | #ECE4D3 / #DCCDAE |
| destinationSurface / footerSurface | `sand` / `sand-soft` | #EFE6D2 / #F3ECDD |
| darkColors background / surface / mutedSurface | `night` / `night-surface` / `night-muted-surface` | #14120E / #201D17 / #2A261E |
| darkColors text / textSecondary / border | `night-text` / `night-muted` / `night-line` | #FAF6EE / #B8AE9C / #3A3428 |
| darkColors primaryDeep / gold | `green-bright` / `night-gold` | #4DB27E / #E0B04A |
| error / errorStrong / errorSoft | `error` / `error-strong` / `error-soft` | #EF4545 / #D93636 / #FDECEC |
| radius.xxl (cards) | `rounded-card` | 28px |

Contrast rules:
- Use `green-deep`, not `green`, for green **text** on cream (AA). On night,
  use `green-bright`.
- Gold (`gold`) is for decoration only. Use `gold-deep` for gold-toned text on
  cream.

Fonts:
- Body text uses the system font stack, like the app (Roboto on Android, SF on
  iOS).
- Display type (headlines, ticket labels) is **Barlow Condensed SemiBold**, the
  app's number-plate font. It is self-hosted by `next/font` (one weight, woff2,
  `display: swap`), exposed as `--font-barlow` and used through the
  `--font-display` token.

If the app's tokens change, update the values in `globals.css`. The colours in
`app/opengraph-image.tsx` are repeated by hand, because the image renderer
can't read CSS variables.
