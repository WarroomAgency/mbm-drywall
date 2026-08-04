# MBM Drywall — website

Rebuild of [mbmdrywall.com](https://www.mbmdrywall.com), replacing the Wix site
with a static Astro build. Same business, same assets, considerably more
surface area for local search.

- **Framework:** [Astro](https://astro.build) 7 — static output, no client
  framework, no build-time lock-in
- **Styling:** hand-written CSS with design tokens (no Tailwind, no config file
  to learn)
- **JavaScript:** ~6 KB of vanilla JS across the whole site, all progressive
  enhancement — every page works with JS disabled
- **Pages:** 29 (home, 6 services, 12 service areas, projects, about, contact,
  service areas index, 3 legal, 404, thank-you)

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the production build locally
```

Node 20+ required (22 recommended).

---

## Before it goes live — checklist

These are the only things that need a human decision. Everything else is done.

### 1. Connect the estimate form (required)

The form validates and posts correctly but has no destination until a key is
set. Without one it tells the visitor to call instead — it never fails silently.

```bash
cp .env.example .env
```

Then get a free key:

1. Go to [web3forms.com](https://web3forms.com)
2. Enter `diego@mbmdrywall.com`, click **Create Access Key**
3. Check that inbox and paste the key into `.env` as `PUBLIC_FORM_KEY`

Web3Forms' free tier includes file attachments, which is what makes the photo
upload work. Set the same variable in your host's environment settings for
production builds. Any endpoint that accepts `multipart/form-data` works —
change `PUBLIC_FORM_ENDPOINT` if you'd rather use Formspree, Basin or your own.

**Test it:** submit the form on `/contact` with a photo attached and confirm the
email arrives with the attachment.

### 2. Confirm the facts with Diego

Two numbers in `src/data/site.js` are placeholders that read as claims. Verify
or change them:

| Field | Current | Where |
|---|---|---|
| `trust[1]` | "500+ rooms finished" | `business.trust` — homepage + about counters |
| `trust[3]` | "24hr typical quote turnaround" | same |
| `hoursDisplay` / `hours` | Mon–Fri 7–5, Sat 8–2 | `business.hours` — also feeds the schema |
| `foundedYear` | 2013 | `business.foundedYear` |

Also confirm:

- **The two added services.** The original site listed four services. I added
  **Drywall Repair & Patching** and **Popcorn Ceiling Removal** because they are
  the highest-volume local search terms in this trade and both sit inside what
  MBM already does (the logo says *Tape & Texture*). If Diego doesn't want
  either, delete the entry from the `services` array in `src/data/site.js` and
  it disappears from the nav, footer, sitemap and every city page automatically.
- **The social URLs.** `business.social.facebook` and `.instagram` in
  `src/data/site.js` were inferred and should be checked against the real
  profiles.
- **CSLB licence number.** If MBM is licensed, add it — a licence number is one
  of the strongest trust signals a California contractor site can carry, and it
  belongs in the footer and the schema. Tell me the number and I'll wire it in.

### 3. Add the Google reviews

Google does not permit review text to be scraped, and inventing testimonials
would be both dishonest and a manual-action risk — so the reviews section
currently links to the Google profile rather than displaying anything.

To show real reviews, paste them into the `reviews` array in
`src/data/site.js`:

```js
export const reviews = [
  {
    author: 'Jane R.',
    meta: 'Escondido · Google review',
    rating: 5,
    text: 'Diego and his crew were on time every day…',
  },
];
```

The section switches from the "read our reviews" panel to a review grid
automatically as soon as the array has entries.

> **Do not add `aggregateRating` schema** unless the star average and review
> count are real and visible on the page. Google issues manual actions for
> fabricated review markup, and it is one of the fastest ways to lose local
> rankings.

### 4. Point the domain

See **Deploying** below. Keep `https://www.mbmdrywall.com` as the canonical
host — every canonical URL, the sitemap and the schema are built from
`site` in `astro.config.mjs`.

---

## Deploying

The build output is plain static files. Any host works. Configs for the two
easiest are already in the repo.

### Netlify (recommended — `netlify.toml` included)

1. **Add new site → Import an existing project** → connect this repo
2. Build command `npm run build`, publish directory `dist` (auto-detected)
3. **Site settings → Environment variables** → add `PUBLIC_FORM_KEY`
4. **Domain management** → add `www.mbmdrywall.com`, follow the DNS steps
5. Redeploy so the env var is picked up

`netlify.toml` already sets cache headers, security headers, and 301s from the
old Wix URLs.

### Vercel (`vercel.json` included)

Import the repo, add `PUBLIC_FORM_KEY` under Environment Variables, add the
domain. Framework preset auto-detects as Astro.

### Cloudflare Pages

Build command `npm run build`, output directory `dist`. `public/_redirects`
covers the legacy URL redirects.

### DNS cutover from Wix

Wix hosts the current site, so the domain's DNS points at Wix. Once the new
site is deployed and you've clicked through it on the host's preview URL,
change the DNS records at the registrar to the new host. Propagation is
usually under an hour. **Do not cancel Wix until the new site is confirmed
live** — if the domain is registered through Wix, transfer it out first.

---

## After launch — the SEO work that actually moves the needle

The site is technically optimised. These are the off-site steps that determine
whether it ranks, in rough order of impact:

1. **Google Business Profile.** For "drywall contractor near me" searches, the
   map pack outranks everything on the page. Claim/verify the profile, set the
   primary category to *Drywall Contractor*, add the service area cities, set
   hours to match the site, and upload the job-site photos. Then ask every
   finished customer for a review — this is the single highest-leverage thing
   MBM can do.
2. **Google Search Console.** Add the property, submit
   `https://www.mbmdrywall.com/sitemap-index.xml`, and use the URL Inspection
   tool to request indexing on the homepage and the top service pages.
3. **Bing Webmaster Tools.** Import from Search Console — it takes a minute and
   Bing still drives real local traffic.
4. **NAP consistency.** Name, address and phone must match *exactly* across
   Google, Yelp, Facebook, Instagram, HomeAdvisor and any contractor
   directories. Inconsistent NAP is one of the most common local ranking drags.
5. **Photos.** The biggest remaining gap is imagery — there are only five job
   photos on the site. Ask Diego to send phone photos from every job: a before,
   a during and a finished shot. More real project photos improve both
   conversion and rankings. Drop them into `src/assets/` and add an entry to
   the `projects` array in `src/data/site.js`.
6. **Analytics.** Nothing is installed — no tracking, no cookie banner needed.
   If you want traffic data, [Plausible](https://plausible.io) or
   [Umami](https://umami.is) are cookieless and need one script tag in
   `src/layouts/Base.astro`. The quote form already fires a `generate_lead`
   event if `gtag` is present, should you add GA4.

---

## Editing the site

Almost everything lives in **one file**: `src/data/site.js`.

| To change | Edit |
|---|---|
| Phone, email, hours, service area label | `business` |
| Homepage counters | `business.trust` |
| A service (copy, FAQs, meta, bullets) | `services` — one object per service |
| Which four show on the homepage | `featuredSlugs` |
| Add/remove a city | `cities` — adds the page, nav, footer, sitemap and internal links |
| Project photos & captions | `projects` (images live in `src/assets/`) |
| The 5-step process | `process` |
| Homepage FAQs | `faqs` |
| Customer reviews | `reviews` |
| Nav structure | `primaryNav` |

Adding a service or a city automatically creates its page, its schema, its
breadcrumbs, its sitemap entry and every internal link to it. Nothing else
needs touching.

### Project structure

```
src/
├── data/site.js            ← all business content
├── layouts/
│   ├── Base.astro          ← <head>, SEO meta, OG tags, global scripts
│   └── Legal.astro         ← wrapper for the three policy pages
├── components/
│   ├── Header.astro        ← sticky nav + mobile drawer
│   ├── Footer.astro
│   ├── StickyCallBar.astro ← mobile call/text/WhatsApp/quote bar
│   ├── Hero.astro          ← homepage hero + service marquee
│   ├── BeforeAfter.astro   ← draggable comparison slider
│   ├── ServiceGrid.astro
│   ├── ProjectGallery.astro← filterable grid + lightbox
│   ├── Process.astro
│   ├── Reviews.astro
│   ├── FAQ.astro           ← accordion + FAQPage schema source
│   ├── QuoteForm.astro     ← 3-step form with photo upload
│   ├── CTABand.astro
│   ├── AreaStrip.astro
│   ├── PageHero.astro
│   ├── Icon.astro
│   └── Schema.astro        ← JSON-LD graph
├── pages/
│   ├── index.astro
│   ├── services/[slug].astro          → /services/drywall-installation etc.
│   ├── drywall-contractor/[city].astro → /drywall-contractor/escondido etc.
│   └── …
├── assets/                 ← source images (Astro optimises at build)
└── styles/global.css       ← design tokens + base + component layer
```

---

## What was built, and why

### Social share cards

Every page has its **own** 1200×630 card — 24 in total: one per service, one
per city, plus home, services, service areas, projects, about and contact.

They are rendered by headless Chromium from real HTML/CSS
(`scripts/og-render.mjs`), which means they use the actual brand faces —
Archivo 800 and Inter — and the real logo. The previous single card was drawn
with Pillow and silently fell back to DejaVu Sans, which is the main reason it
looked nothing like the site.

```bash
npm run og:proofs   # render the 3 design candidates to og-proofs/
npm run og          # render the full set into public/og/
```

The design is selected with one variable — `OG_DESIGN=A|B|C npm run og`:

- **B** (current) — split imagery with the red divider as the hero, brand
  lockup top-left, solid panel beneath carrying the headline and phone
- **A** — split panel: brand and copy left, job photo right
- **C** — type-led, largest headline, photo subdued

B is picture-led on purpose. It carries **no description or chips**, because
Facebook, LinkedIn, X and WhatsApp all render `og:description` directly beneath
the image — repeating it inside the card would burn the space the photographs
need. All card text sits on a solid panel, never over photography, so nothing
depends on a gradient for legibility.

**On the photo captions:** only `before` + `after` are a genuine matched pair —
the same room at two stages. Everywhere else the two photos are different jobs,
so their captions state what each photo *shows* ("Framing", "Level 5 finish",
"Rough-in") rather than "Before"/"After". Captioning unrelated photos
Before/After would imply a same-job transformation that did not happen. That
constraint is documented in `scripts/og-cards.mjs` — please keep it if you add
pairings.

Card copy lives in `scripts/og-cards.mjs`, next to the design that draws it.
Headlines there are deliberately shorter than the pages' own H1s, because a
share card is read at thumbnail size.

`Base.astro` resolves the right card **by route**, so adding a city or service
picks one up automatically with no per-page prop to remember. Pass `ogImage` to
override. `audit-seo` fails if any `og:image` 404s — a broken card is worse
than a generic one, because the platform falls back to scraping a random inline
image.

### SEO

- **Unique title + meta description on every page**, all within Google's
  display limits. The old site had a single title and *no* meta description
  anywhere.
- Full Open Graph and Twitter card sets: `og:image:secure_url`,
  `og:image:type`, explicit width/height (so platforms reserve layout before
  the image loads), and descriptive `og:image:alt` / `twitter:image:alt`.
- **JSON-LD `@graph`** on every page: `HomeAndConstructionBusiness` +
  `GeneralContractor` with geo coordinates, a 30-mile service radius, opening
  hours and an offer catalogue; plus `Service`, `BreadcrumbList`, `FAQPage` and
  `WebPage` nodes as appropriate.
- **12 city landing pages** at `/drywall-contractor/{city}` with genuinely
  distinct local copy, neighborhoods and ZIP codes — not the same paragraph
  with the city name swapped, which Google treats as doorway pages.
- **6 service pages** with substantive technical copy targeting the terms
  people actually search (`level 5 finish`, `popcorn ceiling removal`,
  `texture matching`, `metal stud framing`).
- **FAQ schema** on the homepage, every service page and every city page —
  eligible for rich results and for AI answer engines.
- Sitemap, robots.txt, canonicals, Open Graph and Twitter cards, geo meta tags,
  descriptive alt text on every image, and 301s from the legacy Wix URLs.

### Performance

Static HTML, no framework runtime. Images are converted to WebP at multiple
widths and served with `srcset`/`sizes`; the hero is preloaded with
`fetchpriority="high"`. Fonts are self-hosted and subset by unicode-range, with
the two critical faces preloaded. Total JS across the site is a few kilobytes.

### Accessibility

Targets WCAG 2.1 AA. Skip link, semantic landmarks, one `<h1>` per page with no
heading-level skips, visible focus rings, labelled form fields with inline
error messages, `aria-label` on every icon-only control, and full
`prefers-reduced-motion` support.

---

## Verification

Nothing above is asserted from memory — it is measured. The harness in
`scripts/` is committed so any of it can be re-run after a change:

```bash
npm i -D playwright pngjs   # audit-only, deliberately not in package.json
npm run build
npm run audit               # seo + responsive + overflow + contrast
npm run audit:vitals        # LCP / CLS / image loading strategy
npm run audit:contrast-photos
```

Playwright and pngjs are **not** listed as devDependencies on purpose: Netlify
runs `npm install` on every deploy and pulling a browser binary each time would
slow builds for tooling the client will never run.

| Audit | What it checks | Current result |
|---|---|---|
| `audit-responsive` | 320 / 360 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1920 px — overflow, clipped text, sub-24px pointer targets (WCAG 2.5.8), sub-11px text | **0 issues** |
| `audit-overflow` | Whether any page *actually* scrolls horizontally, plus elements clipped by their container | **0 pages scroll** |
| `audit-contrast` | Computes real contrast ratios from the rendered DOM, compositing alpha and walking ancestors for the effective background | **0 failures** |
| `audit-contrast-over-photos` | Text over hero images: screenshots the region with the text hidden, then compares against both the average *and* the single brightest pixel | **all pass** |
| `audit-vitals` | LCP element, CLS, and eager/lazy correctness vs. each image's real page position | **CLS 0**, LCP = hero image |
| `audit-seo` | Per-page title/description length, duplicate titles/descs/H1s, canonical correctness, OG/Twitter completeness, heading order, alt text, `rel=noopener`, JSON-LD required fields, dangling `@id` refs, FAQ-answers-visible-on-page, sitemap vs. built routes | **1 finding** (below) |

The one open finding is `THIN-CONTENT /accessibility 220 words`. That's the
accessibility statement — a short utility page is the correct length for it, and
padding it to satisfy a word-count heuristic would make it worse. Left as-is
deliberately.

### Defects this pass found and fixed

Worth recording, because several were invisible to inspection:

- **Horizontal scroll on 320px phones.** The sticky call bar's four labels set a
  min-content floor of 357px, dragging the whole document wider than the
  viewport. Fixed with `min-width: 0` on the grid items plus a shorter label
  below 360px; `overflow-x: clip` on `html` (not `hidden`, which breaks
  `position: sticky`) is the backstop.
- **Clipped button text at 320px.** `.btn` is `white-space: nowrap`, so long
  labels overflowed their container and got cut off. They now wrap below 430px.
- **Footer CTA rendered grey-on-red (2.9:1).** `.ftr__col a` out-specified
  `.btn`'s own colour. Fixed with `:not(.btn)`.
- **Body font never loaded.** Fontsource registers the family as
  `'Inter Variable'`, not `'Inter'`, so the stack silently fell through to
  system sans on every page.
- **Three gallery thumbnails loaded eagerly ~5,000–8,400px down** the homepage
  and city pages, competing with the hero for bandwidth. Now opt-in per page
  via `eagerCount`.
- **Six contrast failures** on small text: the red accent is only 4.0:1 on the
  dark sections (now a lightened `--red-on-dark`), and `--slate-2` / `--mute`
  sat just under 4.5:1 (both re-derived against every surface in use).
- **Sub-24px pointer targets** in the footer, legal row, nearby-city lists and
  404 columns.
- **Duplicate `FAQPage` markup** — the same eight Q&As were emitted on `/`,
  `/services` and `/contact`. Schema now only ships where the FAQs are unique.
- **Dead code in the JSON-LD builder**: an unused `orgId` and a
  `cond ? 'WebPage' : 'WebPage'` no-op. Index pages are now correctly
  `CollectionPage`, and `dateModified` / `hasMap` / a shared logo `ImageObject`
  were added.

### Conversion

Phone number visible in the header at every breakpoint. A sticky
call / text / WhatsApp / quote bar on mobile. A 3-step quote form with drag-and-drop
photo upload that keeps the form from feeling like a wall of fields. Trust
signals — family owned, owner walks every job, clean sites, firm quotes —
placed where people look for reassurance rather than buried on an about page.

---

## Honest notes

- **Only five real project photos exist.** They're used well, but more photos
  is the single biggest improvement available. See point 5 above.
- **The before/after slider** uses the composite image from the original Wix
  site, split into two halves. It's a stock photo, not MBM's own work. If Diego
  has a genuine before/after pair from one job, swapping it in would be
  stronger — replace `before-drywall-remodel-san-diego.jpg` and
  `after-drywall-finished-san-diego.jpg` in `src/assets/`.
- **The legal pages are reasonable starting points, not legal advice.** They
  describe what the site actually does. Have someone qualified review them if
  that matters to you.
- **The "12+ years" figure** comes from the original site, which said both
  "12+" and "10+" in different places. I used 12.
