#!/usr/bin/env node
/**
 * Downloads everything the homepage needs about an app from its public App Store page:
 * name, description (English + German), price, category, icon and iPhone screenshots.
 *
 * Usage:  node scripts/fetch-appstore.mjs <app-store-url> <slug>
 * Output: .appstore/<slug>/
 *           info.json                  facts + list of downloaded files
 *           icon.png                   1024x1024
 *           screenshots/en/01.png ...  iPhone screenshots as shown to English users
 *           screenshots/de/01.png ...  iPhone screenshots as shown to German users
 *
 * .appstore/ is a scratch folder (git-ignored). Pick the files you need and copy them
 * into src/assets/apps/<slug>/. No dependencies, Node 18+.
 */
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const [url, slug] = process.argv.slice(2);
if (!url || !slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: node scripts/fetch-appstore.mjs <app-store-url> <slug>   (slug: lowercase, a-z 0-9 -)');
  process.exit(1);
}

const id = url.match(/id(\d+)/)?.[1];
const country = url.match(/apps\.apple\.com\/([a-z]{2})\//)?.[1] ?? 'us';
if (!id) {
  console.error(`No app id (id123...) found in: ${url}`);
  process.exit(1);
}

const LANGS = { en: 'en-US', de: 'de-DE' };
const outDir = join('.appstore', slug);
await rm(outDir, { recursive: true, force: true });

async function fetchText(u) {
  const res = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (homepage build script)' } });
  if (!res.ok) throw new Error(`${res.status} for ${u}`);
  return res.text();
}

async function download(u, file) {
  const res = await fetch(u);
  if (!res.ok) throw new Error(`${res.status} for ${u}`);
  await mkdir(join(file, '..'), { recursive: true });
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
}

/** Collects all screenshot artworks below shelfMapping.product_media_phone_. */
function phoneScreenshots(data) {
  const found = [];
  const walk = (o) => {
    if (!o || typeof o !== 'object') return;
    if (Array.isArray(o)) return o.forEach(walk);
    for (const [k, v] of Object.entries(o)) {
      if (k === 'product_media_phone_' && Array.isArray(v?.items)) {
        for (const item of v.items) if (item?.screenshot?.template) found.push(item.screenshot);
      } else walk(v);
    }
  };
  walk(data);
  return found;
}

const info = { appStoreUrl: `https://apps.apple.com/us/app/id${id}`, id, country, languages: {} };
const templatesByLang = {};

for (const [lang, locale] of Object.entries(LANGS)) {
  const pageUrl = `https://apps.apple.com/${country}/app/id${id}?l=${locale}`;
  const html = await fetchText(pageUrl);

  const ld = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => JSON.parse(m[1]))
    .find((d) => d['@type'] === 'SoftwareApplication');
  if (!ld) throw new Error(`No app data found on ${pageUrl}`);

  const server = html.match(/<script[^>]*id="serialized-server-data"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  const shots = server ? phoneScreenshots(JSON.parse(server)) : [];
  templatesByLang[lang] = shots.map((s) => s.template);

  const files = [];
  for (const [i, shot] of shots.entries()) {
    const file = join(outDir, 'screenshots', lang, `${String(i + 1).padStart(2, '0')}.png`);
    await download(shot.template.replace('{w}', shot.width).replace('{h}', shot.height).replace('{c}', 'bb').replace('{f}', 'png'), file);
    files.push({ file, width: shot.width, height: shot.height, originalName: decodeURIComponent(shot.template.split('/').at(-2)) });
  }

  if (lang === 'en' && ld.image) {
    // ld.image ends with ".../AppIcon...png/1200x630wa.png" – ask for the square 1024 version instead
    await download(ld.image.replace(/\/[^/]+$/, '/1024x1024bb.png'), join(outDir, 'icon.png'));
  }

  info.languages[lang] = {
    pageUrl,
    name: ld.name,
    description: ld.description,
    free: ld.offers?.price === 0,
    price: ld.offers ? `${ld.offers.price} ${ld.offers.priceCurrency}` : null,
    category: ld.applicationCategory,
    devices: ld.availableOnDevice,
    operatingSystem: ld.operatingSystem,
    screenshots: files,
  };
}

info.icon = join(outDir, 'icon.png');
info.sameScreenshotsInAllLanguages =
  JSON.stringify(templatesByLang.en) === JSON.stringify(templatesByLang.de);

await writeFile(join(outDir, 'info.json'), JSON.stringify(info, null, 2));

const en = info.languages.en;
console.log(`✓ ${en.name} (id ${id})`);
console.log(`  category: ${en.category}, price: ${en.price}, devices: ${en.devices}`);
console.log(`  screenshots: en ${en.screenshots.length}, de ${info.languages.de.screenshots.length}` +
  (info.sameScreenshotsInAllLanguages ? ' (identical in both languages)' : ' (localized)'));
console.log(`  → ${join(outDir, 'info.json')}`);
