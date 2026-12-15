/** Central personal data. Change it here, not in the pages. */
export const site = {
  name: 'Stefan Barth',
  title: 'Stefan Barth, M.Sc.',
  email: 'stefanbarth1984@gmail.com',
  url: 'https://stefanbarth.eu',
  /** Postal address, only shown in the imprint (/imprint.html, noindex). Required by § 5 DDG. */
  address: {
    street: 'Kistlerhofstraße 67',
    postalCode: '81379',
    city: 'München',
    country: { en: 'Germany', de: 'Deutschland' },
  },
  themeColor: '#171411',      // dark is the default
  themeColorLight: '#faf7f2',
  socials: {
    github: 'https://github.com/sbarth',
    xing: 'https://www.xing.com/profile/Stefan_Barth33',
  },
} as const;

/**
 * Big photo at the top of the home page. Swap the file to change it
 * (a landscape photo from src/assets/photos/, it is also listed in the gallery).
 */
export { default as heroPhoto } from './assets/photos/ferchensee.jpg';
export const heroPhotoAlt = {
  en: 'Snowy mountains mirrored in the calm water of the Ferchensee',
  de: 'Verschneite Berge spiegeln sich im ruhigen Wasser des Ferchensees',
};
/** Optional caption under the hero photo, e.g. a place. Empty = no caption. */
export const heroPhotoCaption = { en: 'Ferchensee near Mittenwald', de: 'Ferchensee bei Mittenwald' };
