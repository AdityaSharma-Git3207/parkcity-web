# ParkCity landing page

Marketing site for **ParkCity**, a product of OmnyKaa LLP. It is a standalone
Next.js project, separate from the mobile app in `../ParkCity/`. It has its own
dependencies and deploys on its own.

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + lucide-react
- Fully static: every route is prerendered at build time. There are no server
  dependencies and no client-side libraries beyond React.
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
| `npm run placeholders` | Regenerate the placeholder screenshots. **This overwrites real ones.** |

## Where things live

```
app/
  layout.tsx            Metadata (SEO, Open Graph, Twitter), navbar, footer
  page.tsx              The landing page: the order of the sections
  globals.css           Design tokens (@theme), the single source of truth for styles
  opengraph-image.tsx   Social share image, generated at build time
  sitemap.ts robots.ts  sitemap.xml and robots.txt
  icon.png apple-icon.png   Favicons (copied from the app's assets)
  privacy/ terms/       PLACEHOLDER legal pages (see below)
components/
  sections/             One file per page section
  ui/                   Small shared pieces (buttons, badge, phone mockup…)
lib/
  content.ts            ALL page copy
  site.ts               Site URL, company name, email, privacy and terms URLs
  config.ts             Download link logic (APK vs waitlist)
public/
  brand/                ParkCity mark (copied from the app)
  screenshots/          App screenshots (placeholders for now)
```

## Change the copy

Edit **`lib/content.ts`**. Every visible string on the page is in that file:
headings, FAQ, button labels, alt text and the hero mockup. You should not need
to touch any JSX. Keep to the honesty rules at the top of the file.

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
- **Empty or invalid**: buttons read "Coming soon: join the waitlist" and open
  a mailto to hello@omnykaa.com with a prefilled subject.

`NEXT_PUBLIC_*` values are **baked in at build time**. After changing one in
Vercel, **redeploy** for it to take effect.

## Add the screenshots

Replace the placeholder files in `public/screenshots/`, keeping the **same
filenames**:

| File | Shows (caption in content.ts) |
|---|---|
| `screen-1.png` | Search near your destination |
| `screen-2.png` | Compare nearby spots |
| `screen-3.png` | Details and directions |
| `screen-4.png` | Track your parking time |
| `screen-5.png` | List your own space |

- **Size:** 1080 × 2340 px, portrait (9:19.5). Other sizes with the same ratio
  work; a different ratio will be letterboxed by the layout's fixed aspect.
- **Format:** PNG or JPG. If you use `.jpg`, update the `src` in `content.ts`.
  Next.js resizes and serves WebP or AVIF automatically.
- **Take them with demo mode OFF**, so the badges, prices and slot counts are
  real. Demo mode assigns verification badges at random.
- Update the `alt` and `caption` for each one in `content.ts` to match what it
  shows.
- Don't run `npm run placeholders` afterwards: it overwrites these files.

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
   `NEXT_PUBLIC_DOWNLOAD_URL` (can be empty) for Production and Preview.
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
| radius.xxl (cards) | `rounded-card` | 28px |

Contrast rules:
- Use `green-deep`, not `green`, for green **text** on cream (AA).
- Gold (`gold`) is for decoration only. Use `gold-deep` for gold-toned text.
- The page uses the system font stack, like the app (Roboto on Android, SF on
  iOS), so no font files are downloaded.

If the app's tokens change, update the values in `globals.css`. The colours in
`app/opengraph-image.tsx` are repeated by hand, because the image renderer
can't read CSS variables.
