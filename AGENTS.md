# AGENTS.md – Homepage stefanbarth.eu

Guide for AI agents (and humans) working on this repo. Read it fully before changing anything.
Keep it up to date: when a decision changes, update the relevant section and add a line to the decision log.

## What this is

Personal homepage of Stefan Barth (software developer, 20+ years, Java / Android / iOS / Flutter).

- Shows who Stefan is, his apps, his photography and how to reach him. **No blog.**
- Hosts the **support pages of his apps**. Their URLs are entered in App Store Connect.
- Two languages: **English** (default, at `/`) and **German** (at `/de/`).
- Lives in the repo `sbarth/homepage` (local clone `~/workspace/Personal/homepage`), served at `stefanbarth.eu`.
  Live since 2026-12-15; it replaced an old hand-written static site (still in the git history).

## Stack

- [Astro](https://astro.build) 7, static output, no UI framework, plain CSS.
- Hosted on **GitHub Pages**, deployed by `.github/workflows/deploy.yml` on every push to `main`.
  The repo setting *Settings → Pages → Source* must be **GitHub Actions**.
- Node.js is installed via Homebrew (`brew install node`).

| Command | What it does |
| --- | --- |
| `npm install` | install dependencies |
| `npm run dev` | dev server at http://localhost:4321 |
| `npm run build` | type check (`astro check`) + build into `dist/` |
| `npm run preview` | serve the built `dist/` locally |

**Always run `npm run build` before you say a change is done.** It must end with 0 errors.

## Hard rules

1. **Legacy URLs must keep working.** They are linked from the App Store:
   - `/`, `/index.html`
   - `/support-lefty.html`
   - `/support-parlito.html`
   - in general `/support-<slug>.html` for every app, forever.
   Never rename `src/pages/support-[app].astro`, never rename an app's YAML file once it is live,
   never change `build.format: 'preserve'` in `astro.config.mjs`.
2. **`public/CNAME` stays** and contains `stefanbarth.eu`. Without it the domain breaks.
3. **Every text exists in English and German.** UI strings in `src/i18n/ui.ts` (TypeScript enforces
   both languages), app texts in the `en:` and `de:` blocks of the app YAML.
4. **No trackers, no external fonts, no CDNs.** Everything is served from this site (privacy).
5. **Personal data lives in `src/site.ts`** (name, e-mail, social links). Don't hard-code it in pages.
6. Don't invent facts about Stefan or his apps (features, prices, dates). Ask, or leave a `TODO`.

## Structure

```
public/                      copied as-is: CNAME, favicon.svg + apple-touch-icon.png (plum "SB"), fonts/
src/
  site.ts                    personal data (name, e-mail, socials)
  i18n/ui.ts                 all UI strings (en + de), localePath(), switchLangPath()
  content.config.ts          schemas for apps and photos (the source of truth for fields)
  content/apps/<slug>.yaml   one file per app: data + texts in en and de
  content/photos.yaml        list of photos for the gallery
  assets/apps/<slug>/        app icon (icon.webp, square, >= 512 px)
  assets/photos/             original photos (Astro optimises them at build time)
  assets/profile.webp        portrait in the "about me" section
  styles/global.css          the whole design system (tokens at the top)
  layouts/Base.astro         <html>, meta tags, nav, footer, scroll reveal
  components/                HomePage, AppBlock, SupportPage, PhotosPage, Gallery, Nav, Footer, Icon,
                             SolarSystem (easter egg, opened from the footer)
  pages/                     thin wrappers, one per language:
    index.astro              → /index.html          de/index.astro          → /de/index.html
    support-[app].astro      → /support-<slug>.html de/support-[app].astro  → /de/support-<slug>.html
    photos.astro             → /photos.html         de/photos.astro         → /de/photos.html
    privacy.astro            → /privacy.html        de/privacy.astro        → /de/privacy.html
    imprint.astro            → /imprint.html        de/imprint.astro        → /de/imprint.html
    404.astro                → /404.html (GitHub Pages uses it for unknown URLs)
.claude/skills/add-app/      skill: add or update an app + its support page
scripts/fetch-appstore.mjs   downloads name, texts, icon, screenshots of an app from the App Store into .appstore/
```

Pages contain no content of their own: they pass `lang` to a component in `src/components/`.
New page = component with `lang` prop + one wrapper per language.

## Apps and support pages

Each app is **one YAML file** in `src/content/apps/`. The file name is the slug and becomes the URL
`/support-<slug>.html`. All fields and their meaning are documented in `src/content.config.ts`.
Short version:

- `name`, `subtitle` (optional), `order` (sort on home page), `icon`, `color` (main colour of the icon, only used as a very light tint)
- `screenshots` (optional): `en:` and `de:` lists of max. 3 portrait iPhone screenshots in
  `src/assets/apps/<slug>/screenshots/<lang>/`, each `{ src, alt }`. The alt text describes what the screen
  shows (helps accessibility and Google Images). Home page shows the first two, the support page all three.
- `category` (schema.org app category), `free` (only if the app really is free)
- `en.seo` / `de.seo` (optional, but set it for every live app): search engine `title` (~50–60 chars:
  name – what it is – for iPhone | Support & FAQ) and `description` (140–160 chars, plain words).
- `appStoreUrl` / `playStoreUrl` (optional), `platforms`, `supportEmail`
- `supportStatus`: `live` = linked from the home page, `placeholder` = page exists but is not linked
- `en:` / `de:` each with `summary`, `tagline`, `intro`, and optional `features`, `outro`, `notFor`, `faq`, `privacy`

The support page layout is the same for every app (`src/components/SupportPage.astro`):
centered header with icon (+ screenshots in phone frames) → "What is X?" → "What is X not?" → FAQ → contact.
Sections without data are left out. **Don't build custom one-off support pages.** If an app needs
something new, extend the schema and the component so every app can use it.

Lefty is the reference: its YAML shows the complete, expected level of detail.

Use the project skill **`add-app`** to add a new app or refresh an existing one. It uses
`node scripts/fetch-appstore.mjs <app-store-url> <slug>` to download the App Store data.

## Privacy policy

One page for the website and all apps: `/privacy.html` and `/de/privacy.html` (`src/components/PrivacyPage.astro`),
linked in the footer and from every support page.

- Website part: texts in `src/i18n/ui.ts` (`privacy.*`): GitHub Pages hosting (server logs), no cookies/tracking,
  theme choice in localStorage, e-mail via Gmail, external links, rights under the GDPR.
- One section per app from `privacy` in the app YAML (en + de), anchor = slug. **Privacy policy URL for App Store
  Connect:** `https://stefanbarth.eu/privacy.html#<slug>` (German store: `/de/privacy.html#<slug>`).
- **Only write what the app's code shows.** Check it before changing a privacy text: network access (`URLSession`),
  iCloud/CloudKit, analytics/crash SDKs, notifications, purchases. Checked 2026-12-15 for Lefty and Parlito:
  no network, no iCloud, no analytics, no ads; Parlito uses local notifications and StoreKit.
- When a site or app starts processing data (e.g. a contact form, iCloud sync, analytics), update the page and
  the "Stand"/"Last updated" date (`privacy.updated`).
- The old plain-text policies live in the repo `sbarth/docs` (linked in App Store Connect today). Keep them
  until App Store Connect points to the new page.

## Imprint (Impressum)

`/imprint.html` and `/de/imprint.html` (`src/components/ImprintPage.astro`), linked in the footer.
Required by § 5 DDG (Parlito sells an in-app purchase). Shows name, postal address and e-mail.

- The address lives in `src/site.ts` (`address`). A PO box is not enough; it must be a real postal address.
- Kept out of search results on purpose (Stefan, 2026-12-15): `noindex` and left out of the sitemap
  (filter in `astro.config.mjs`). The address is written as HTML entities, which only stops simple scrapers.
- The address is still plain text in `src/site.ts`, so it is visible in the public repo.

## Search engines (SEO)

Built into the templates, so every page and every app gets it automatically:

- Unique `<title>` and meta description per page; support pages use `seo` from the app YAML
  (fallback: generated from name, subtitle, platform and summary).
- `canonical`, `hreflang` (en, de, x-default) on every page; `noindex` on 404, the imprint and the empty gallery.
- Open Graph / Twitter preview (support pages: app icon, other pages: portrait).
- JSON-LD on support pages: `MobileApplication`, `BreadcrumbList` and `FAQPage` (if there is a FAQ).
  Never add ratings, reviews or prices that aren't real.
- `apple-itunes-app` meta tag: Safari on iPhone shows the App Store banner.
- Sitemap via `@astrojs/sitemap` (`/sitemap-index.xml`, with hreflang alternates). Its URLs are rewritten
  in `astro.config.mjs` to the real `.html` URLs. The gallery is left out while it has no photos.
- `public/robots.txt` points to the sitemap.
- Google Search Console: domain property `stefanbarth.eu` (verified 2026-12-16 via a TXT record set by IONOS – keep it),
  sitemap `https://stefanbarth.eu/sitemap-index.xml` submitted (domain properties need the full URL), the four support
  pages requested for indexing. New pages: request indexing under "URL-Prüfung".

## Photos

Stefan picks the photos; they come from his favourites in the Photos app (export via AppleScript works from here).

1. **No people, nothing private** (no selfies, family, documents, signature) unless Stefan explicitly asks.
   Avoid near-duplicates: one strong photo per motif.
2. Prepare the file before it goes into `src/assets/photos/`: JPG, long edge max. 3000 px (panoramas 5000 px),
   EXIF orientation applied, **all metadata removed** (GPS, camera). The repo is public, so originals with GPS
   must never be committed. `sharp` (in node_modules) does all of it: `sharp(src).rotate().resize(3000, 3000,
   { fit: 'inside' }).jpeg({ quality: 84, mozjpeg: true })` writes no metadata. Verify with `sharp(...).metadata()`.
3. Add an entry to `src/content/photos.yaml`: id, image, title `{ en, de }`, location `{ en, de }`
   (rough place only, e.g. "Rome, Italy" / "Rom, Italien", never an address), date, featured.
4. The gallery (`/photos.html`, `/de/photos.html`) shows photos newest first. Photos with
   `featured: true` (max. 8) appear in the photo strip on the home page. Without photos, the nav link
   and home section are hidden and the gallery page shows a "coming soon" message.

## Design

Chosen with Stefan on 2026-12-15 (after a first version was too playful):
**Apple product page layout + warm, natural colours + serif headlines + personal, warm tone. Apps come first.**
Since 2026-12-15 (branch `redesign/glass`) **+ glass**: content sits on frosted, translucent panels.

- **Glass** (Apple "Liquid Glass" style, pronounced):
  - Every panel uses one recipe: class `.glass` in `src/styles/global.css` (translucent, blurred, bright rim,
    light reflection on the top edge). Used for: the floating nav pill, the hero card on the photo,
    app blocks, the "about me" card, the contact card, support page sections and the support contact box.
  - Glass only works with something colourful behind it: soft colour areas on the page background
    (`body::before`: plum, dusty rose, lavender), behind each app block in the app's own colour (`.app-stage`),
    behind the support page header (`.support-hero`) and behind about/contact (`.section-glow`).
  - **Two dials** at the top of `global.css`: `--glass-opacity` (how solid the panels are; 100% = no glass)
    and `--ambient` (strength of the colour areas; 0 = plain paper). Tune these instead of single rules.
  - Users with "reduce transparency" and browsers without `backdrop-filter` get solid panels automatically.
  - Colour areas must never make the page wider than the window (sections use `overflow-x: clip`).

- **Layout:** centered, big headlines, a lot of whitespace. Home page order:
  hero (big photo with the greeting on a glass card) → apps → about me → photos (only when there are any) → contact.
- **Apps on the home page:** one big block per app (`src/components/AppBlock.astro`): icon, name,
  subtitle, one sentence, App Store button, "Support ›" link. With screenshots, text and two phones sit side
  by side, alternating left/right from app to app; without screenshots the block is centered.
  Not a grid of small cards. Screenshots are what makes the page feel alive – every app should have them.
- **Colours** (tokens at the top of `src/styles/global.css`), palette "plum":
  dark (default): warm brown-black `#171411`, light text `#f2ede6`, plum accent `#dca3cf`;
  light: paper `#faf7f2`, warm near-black text `#2b2622`, plum accent `#7d3c6e`.
  Colour areas behind the glass: plum, dusty rose, lavender. An app's own `color` is only used as a very
  light background tint of its block and support page header – buttons and links always use the site accent.
- **Dark is the default** (Stefan, 2026-12-15), independent of the system setting. A sun/moon button in the
  nav switches to light; the choice is stored in `localStorage` (`theme`), nothing else. Tokens: light palette
  in `:root`, dark palette in `:root:not([data-theme="light"])`. A tiny inline script in `Base.astro` applies the
  saved choice before the first paint. Never pure black. Check both modes after design changes.
- **Type:** headlines in Newsreader (serif, self-hosted via `@fontsource-variable/newsreader`),
  body text in the system font (SF Pro on Apple devices, local Inter as fallback).
- **Hero photo:** one of Stefan's own photos, configured in `src/site.ts` (`heroPhoto`, alt text, caption).
  Currently the Ferchensee near Mittenwald (`src/assets/photos/ferchensee.jpg`, also in the gallery).
- **Alive, but calm:** life comes from content (screenshots, photos), not decoration. No emojis, no
  floating / wobbling / tilting elements, no gradient text. Motion is only tied to scrolling (Apple-style,
  CSS scroll-driven animations): fade-in of blocks, hero photo slowly settling from 108 % to 100 %,
  screenshots rising into place (second one later). Browsers without support show everything static;
  everything is off with `prefers-reduced-motion`.
- **Photo strip:** below "about me" a horizontal, swipeable strip of up to 8 photos (`featured` first),
  linking to the gallery. Hidden while there are no photos.
- **Buttons:** one filled pill button per block for the main action (accent colour with a glass-like
  reflection and rim); secondary actions are text links
  with a chevron (`.link-more` = "Text ›", `.link-back` = "‹ Text").
- Change the design via the tokens and classes in `src/styles/global.css`; avoid inline styles.
- **Tone of texts:** personal and warm ("Hi, I'm Stefan."), German with "du", short sentences,
  no marketing superlatives, no emojis.

## Open points

- Parlito 1.3.0 (visual refresh): screenshots on the site updated 2026-12-15, in English and German, made with the
  app's own script (`alexandria/VocabularyTrainer2/fastlane/take_screenshots.sh`, copy with `LOCALES` en + de and
  `SCREENS="quiz vocabulary vocabularyFilter"`). Still to check once 1.3.0 is in the App Store: the texts against the
  new app (Premium filter, learning methods; daily reminder in the settings).
- After go-live (Stefan): in App Store Connect switch the privacy policy URLs (see above); then `sbarth/docs` can go.
  In 2–4 weeks: check Search Console ("Leistung") and App Store search terms, then sharpen the support page texts.

## Easter egg: solar system

The footer link "Solar system" / "Sonnensystem" opens a `<dialog>` (`src/components/SolarSystem.astro`) with the
eight planets at today's positions, drawn on a canvas. Positions come from JPL's Keplerian elements
("Approximate Positions of the Planets", valid 1800–2050, error well below 1°), calculated in the browser.
Orbital periods are real; distances use a square-root scale (checkbox: true distances); sizes are not to scale.
Time-lapse only runs when the visitor presses the button. A checkbox "Pluto is a planet – Jerry" adds Pluto (and zooms out). Zoom with wheel, pinch or the +/− buttons, drag to pan, double click resets. Zoomed in all the way (zoom ≥ 40), 15 larger moons appear: circular orbits with real
period and orbit plane, starting from JPL Horizons state vectors of 2026-12-29 (error < 2° per year; refresh the
vectors in `MOONS` if it drifts too far), Earth's Moon from a lunar formula. Moon distances use a log scale. The canvas is always dark ("space"), in both modes.

## Decision log

- 2026-12-15: Astro instead of plain HTML: one data file per app, shared templates, image optimisation for photos.
- 2026-12-15: English at `/`, German at `/de/`: the old site and App Store links are English.
- 2026-12-15: `build.format: 'preserve'` so legacy `.html` URLs keep working without redirects.
- 2026-12-15: Support pages generated from YAML so all apps look alike; skill `add-app` creates them.
- 2026-12-15: First design was too playful. Redesigned after a style interview: Apple product page layout,
  warm natural palette, serif headlines, personal-warm tone, apps first, own photo in the hero, auto dark mode.
- 2026-12-15: "More life": App Store screenshots in phone frames, light app colour tint, scroll-driven
  effects (hero photo, phones), photo strip below "about me".
- 2026-12-15: SEO for support pages: per-app seo texts, JSON-LD, sitemap with real .html URLs, robots.txt,
  OG images, screenshot alt texts, App Store banner. Contact/support e-mail is now stefanbarth1984@gmail.com.
- 2026-12-15: Skill `add-app` + `scripts/fetch-appstore.mjs`: new apps are added from App Store data and the app repo,
  in the same structure as Lefty.
- 2026-12-15: Glass redesign (Stefan is a fan of Apple's glass design), pronounced variant: glass panels over
  soft colour areas, floating nav pill, greeting on a glass card over the hero photo. On branch `redesign/glass`.
- 2026-12-15: Palette "plum" (purple accent, plum/rose/lavender colour areas) instead of terracotta.
  Dark mode is now the default, with a light/dark toggle in the nav (was: automatic via system setting).
- 2026-12-15: First 16 photos from Stefan's favourites (Mittenwald, Italy, Brazil), hero = Ferchensee.
  Photos without people, max. 3000 px, metadata stripped; photo location is now bilingual (`{ en, de }`).
- 2026-12-15: Privacy policy as a page on the site (website + one section per app from the app YAML) instead of
  plain text files on GitHub. The "Photos" nav link is now decided in `Base.astro` for every page.
- 2026-12-15: Imprint page with Stefan's address, `noindex` and not in the sitemap, so it doesn't show up in search.
- 2026-12-15: Went live. The old static site was removed from `sbarth/homepage`, Pages now deploys via GitHub Actions.
- 2026-12-29: Parlito `appStoreUrl` switched from `/us/` to `/de/`: the app is only sold in DE, AT, CH, so the `/us/` page (and a link without a country code) shows "not found" in a browser. Lefty stays `/us/` (sold there, link works).
- 2026-12-29: Easter egg: solar system with today's planet positions, opened from a footer link left of the imprint. Toggle "Pluto is a planet – Jerry" adds Pluto.
