import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Text of an app in one language. */
const appText = z.object({
  /**
   * Search engine texts for the support page (optional, otherwise generated).
   * title: ~50–60 characters, name + what it is + platform, e.g. "Lefty – Free Budget Tracker for iPhone | Support & FAQ".
   * description: ~140–160 characters, what the app does in plain words + "help, FAQ and contact".
   */
  seo: z
    .object({
      title: z.string().max(70),
      description: z.string().min(70).max(170),
    })
    .optional(),
  /** One sentence for the app card on the home page. */
  summary: z.string(),
  /** Short line under the app name in the support page header. */
  tagline: z.string(),
  /** Paragraphs for "What is <App>?". */
  intro: z.array(z.string()).min(1),
  /** Bullet list of features (optional). */
  features: z.array(z.string()).optional(),
  /** Closing paragraphs after the feature list (optional). */
  outro: z.array(z.string()).optional(),
  /** "What is <App> not?" section (optional). */
  notFor: z
    .object({
      intro: z.string(),
      items: z.array(z.string()).min(1),
    })
    .optional(),
  /** FAQ entries (optional). */
  faq: z
    .array(z.object({ q: z.string(), a: z.string() }))
    .optional(),
  /**
   * Privacy policy of the app: paragraphs shown on /privacy.html#<slug>.
   * Only facts checked in the app's code (network, iCloud, analytics, purchases, notifications).
   * Required for every app in the App Store (privacy policy URL).
   */
  privacy: z.array(z.string()).min(1).optional(),
});

/**
 * One YAML file per app in src/content/apps/<slug>.yaml.
 * The file name is the slug and decides the URL: /support-<slug>.html
 */
const apps = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/apps' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Shown after the name, e.g. "Budget Tracker". */
      subtitle: z.string().optional(),
      /** Sort order on the home page, lower comes first. */
      order: z.number().int(),
      /** Square app icon, at least 512x512. Path relative to the YAML file. */
      icon: image(),
      /**
       * Main colour of the app (hex), picked from the icon. Only used as a very light tint
       * behind the app on the home page and its support page – never for text or buttons.
       */
      color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
      /**
       * App Store screenshots per language (portrait iPhone, e.g. 1320x2868), max. 3,
       * each with a descriptive alt text (what the screen shows – also helps Google Images).
       * Paths relative to the YAML file. The home page shows the first two, the support page all.
       */
      screenshots: z
        .object({
          en: z.array(z.object({ src: image(), alt: z.string() })).min(1).max(3),
          de: z.array(z.object({ src: image(), alt: z.string() })).min(1).max(3),
        })
        .optional(),
      /** schema.org category for search engines, e.g. FinanceApplication, EducationalApplication. */
      category: z.enum([
        'BusinessApplication',
        'EducationalApplication',
        'EntertainmentApplication',
        'FinanceApplication',
        'GameApplication',
        'HealthApplication',
        'LifestyleApplication',
        'ProductivityApplication',
        'TravelApplication',
        'UtilitiesApplication',
      ]),
      /** true if the app is free to download. Leave out if unsure. */
      free: z.boolean().optional(),
      appStoreUrl: z.url().optional(),
      playStoreUrl: z.url().optional(),
      platforms: z.array(z.enum(['iOS', 'iPadOS', 'macOS', 'watchOS', 'Android', 'Web'])).min(1),
      supportEmail: z.email(),
      /**
       * live: support page is linked from the home page.
       * placeholder: page exists (URL may be in the App Store) but is not linked yet.
       */
      supportStatus: z.enum(['live', 'placeholder']),
      en: appText,
      de: appText,
    }),
});

/** Photos: one list in src/content/photos.yaml, images in src/assets/photos/. */
const photos = defineCollection({
  loader: file('./src/content/photos.yaml'),
  schema: ({ image }) =>
    z.object({
      image: image(),
      /** Alt text / caption. */
      title: z.object({ en: z.string(), de: z.string() }),
      /** Rough place, no exact address, e.g. Rome / Rom. */
      location: z.object({ en: z.string(), de: z.string() }).optional(),
      /** YYYY-MM-DD, newest photos are shown first. */
      date: z.coerce.date(),
      /** Show on the home page teaser. */
      featured: z.boolean().default(false),
    }),
});

export const collections = { apps, photos };
