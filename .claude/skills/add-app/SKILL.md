---
name: add-app
description: Adds a newly released app of Stefan's to the homepage, or refreshes an existing one – app entry on the home page plus a bilingual support page (/support-<slug>.html) in exactly the same style as Lefty, with icon, screenshots, FAQ and texts optimised so the page is found on Google. Use when Stefan says he released or published a new app, wants an app on the site, needs a support page / support URL for App Store Connect, or wants an app's page updated from the App Store.
---

# add-app

Goal: a new app looks and reads exactly like the existing ones (Lefty is the reference), in English and German,
with facts only from real sources. Work in this order and don't skip the checks.

## 0. Read first

- `AGENTS.md` – hard rules (legacy URLs, both languages, no invented facts), design and tone.
- `src/content.config.ts` – every field of an app and its meaning. **This is the source of truth.**
- `src/content/apps/lefty.yaml` – the reference for level of detail, structure and tone.

Never change templates, CSS or the schema just for one app. If an app really needs something new,
stop and ask Stefan first – then change it so every app can use it.

## 1. Collect the input

Ask Stefan in **one** message for whatever is missing:

1. **App Store link** (or "not released yet").
2. **Path to the app's repo** on this Mac (optional, e.g. `~/workspace/Personal/<repo>`) – best source for
   exact UI labels, features and limits.
3. Anything the App Store text doesn't say: what the app deliberately does **not** do, known limits, planned features.
4. The **keywords** from App Store Connect (the hidden 100-character keyword field), if he has them at hand –
   they are the best hint for what people search.

Then decide:

- **slug**: lowercase short name, `a-z0-9-` (e.g. `lefty`). It becomes `/support-<slug>.html` and the YAML
  file name. **It can never change once the page is live** (the URL goes into App Store Connect).
- **New or update?** If `src/content/apps/<slug>.yaml` exists, this is an update: keep the slug, keep texts
  Stefan has approved, only change what is outdated.

## 2. Fetch App Store data

```bash
node scripts/fetch-appstore.mjs "<app-store-url>" <slug>
```

Downloads into `.appstore/<slug>/` (git-ignored scratch folder): `info.json` (name, English + German
description, price, category, screenshot list), `icon.png` (1024 px) and all iPhone screenshots per language.
Read `info.json`. If the app isn't in the App Store yet, skip this and ask Stefan for icon and screenshots.

## 3. Gather the facts

Sources, in this order: App Store descriptions (`info.json`) → app repo (README, docs, App Store texts,
`Localizable.strings` / `.xcstrings` for **exact** button and tab names in both languages) → Stefan's answers.

- Write down every fact you use. Anything you can't back with a source is either asked or left out.
- Never invent features, prices, ratings, release dates, numbers or roadmap promises.
- Use the app's real UI labels in FAQ answers (e.g. tap the "Budget" tile), German labels on the German page.

## 4. Icon, screenshots, colour

1. Copy `.appstore/<slug>/icon.png` → `src/assets/apps/<slug>/icon.png`.
2. **Look at** the screenshots (open the images) and pick **3** per language:
   main screen first, then the most important list/detail screen, then creating/editing something.
   Skip empty states and settings screens.
3. Copy them to `src/assets/apps/<slug>/screenshots/<lang>/01-<what>.png`, `02-…`, `03-…`
   (e.g. `01-overview.png`). If `info.json` says `sameScreenshotsInAllLanguages: true`, put them once into
   `src/assets/apps/<slug>/screenshots/` and reference the same files for `en` and `de` (like Parlito) –
   and note in a YAML comment which language the screenshots show.
4. Alt text per screenshot: describe what the screen shows, with the app name, in the page's language
   (see Lefty). No "Screenshot 1".
5. `color`: the dominant colour of the icon as hex. It is only used as a very light background tint.

## 5. Search terms (so Google finds the page)

People don't search for the app's name – they search for what they need ("budget app iphone",
"haushaltsbuch app kostenlos", "englisch vokabeln lernen app"). Before writing texts:

1. Collect **per language** 1 main term and 4–6 related terms. Sources: Stefan's App Store keywords,
   the App Store description, the app's category, and how a non-technical person would describe the problem
   the app solves. German terms are **not** translations of the English ones – think about how Germans search
   (e.g. "Haushaltsbuch", "Ausgaben tracken", "Budget-App").
2. Also collect 2–4 **questions** people type into Google about this problem
   (e.g. "How do I keep track of my monthly budget?", "Wie lerne ich die wichtigsten englischen Wörter?").
   The app must really answer them.
3. Put them where Google weighs them – naturally, never as a keyword list:
   - main term in `seo.title` and `seo.description`
   - main term or a close variant in the first sentence of `intro`
   - related terms spread over `features` and `intro`
   - the questions from step 2 as FAQ entries, answered honestly with how the app helps
4. Each term at most 2–3 times per page. If a sentence sounds written for a search engine, rewrite it –
   readability beats keywords.
5. Keep the terms list for the hand-over (step 8), so Stefan can check them.

## 6. Write `src/content/apps/<slug>.yaml`

Use `lefty.yaml` as the model. Fill every field the schema has:

- `order`: a new app goes to the top of the home page → one less than the smallest existing `order`
  (unless Stefan wants it elsewhere).
- `supportEmail`: the e-mail from `src/site.ts`.
- `category`: from `info.json` (schema.org value, e.g. `FinanceApplication`).
- `free: true` only if `info.json` says the price is 0.
- `appStoreUrl`: `https://apps.apple.com/us/app/<name>/id<id>` (US store link like the others).
- `supportStatus`: `live` once texts are complete and Stefan agreed; otherwise `placeholder`
  (page exists, not linked from the home page).

Texts – English and German with the **same content**, German with "du":

| Field | What |
| --- | --- |
| `summary` | one sentence for the home page, ≤ 90 characters, says what it is |
| `tagline` | short, friendly line under the name on the support page |
| `intro` | 1–2 paragraphs: what the app does and for whom |
| `features` | 4–6 short bullet points |
| `outro` | optional, 1–2 short paragraphs |
| `notFor` | what the app deliberately isn't – sets expectations, prevents support mails |
| `privacy` | 2–3 short paragraphs for the privacy page (`/privacy.html#<slug>`): what data the app stores and where, whether anything leaves the device, purchases/notifications. **Check the app's code first** (`URLSession`, CloudKit, analytics SDKs, `UNUserNotificationCenter`, StoreKit) – never guess. Same structure as Lefty. |
| `faq` | 6–10 real questions: is it free, the 3–5 most common how-tos with exact UI labels, the search questions from step 5, a known limit, "How can I get help?" (with the e-mail), "How can I support the app?" |
| `seo.title` | ~50–60 chars with the main search term: `<Name> – <main term> for iPhone \| Support & FAQ` / `… fürs iPhone \| Hilfe & FAQ` |
| `seo.description` | 140–160 chars, plain words with the main term: what it does + "Help, FAQ and contact." |

Tone (from `AGENTS.md`): personal and warm, short sentences, no emojis, no marketing superlatives,
no exclamation marks.

## 7. Check

```bash
npm run build          # must end with "0 errors"
```

Then verify in `dist/`:

- `dist/support-<slug>.html` and `dist/de/support-<slug>.html` exist; for an update, the URL is unchanged.
- `<title>` ≤ 65 characters, meta description 120–160 characters (both languages).
- JSON-LD `MobileApplication` (+ `FAQPage` when there is a FAQ) is present.
- The main search term of each language appears in `<title>`, meta description, `<h1>`/first paragraph
  and at least one FAQ question – and no term more than 3 times.
- `dist/sitemap-0.xml` lists both support URLs with `.html`.
- Home page shows the app (live: with "Support ›" link).

If Playwright is available, take screenshots of the home page and support page (light + dark, desktop + mobile)
and look at them. Otherwise tell Stefan to check with `npm run dev` →
`http://localhost:4321/support-<slug>.html`.

## 8. Hand over to Stefan

Reply in German, short:

- What was added (files, URLs: `https://stefanbarth.eu/support-<slug>.html` and `/de/…`).
- **Please review**: list texts that are your wording rather than a copy of a source, and every open question.
- The search terms per language you used, so he can correct them.
- After deploying:
  - enter `https://stefanbarth.eu/privacy.html#<slug>` as **Privacy Policy URL** in App Store Connect,
  - enter `https://stefanbarth.eu/support-<slug>.html` as **Support URL** in App Store Connect
    (the link from the App Store also helps Google find the page),
  - in **Google Search Console** → URL inspection: request indexing for
    `https://stefanbarth.eu/support-<slug>.html` and `https://stefanbarth.eu/de/support-<slug>.html`.
- Don't commit or push unless Stefan asks.

Finally add a line to the decision log in `AGENTS.md` only if something about the process changed.
