export const languages = { en: 'English', de: 'Deutsch' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/**
 * All UI strings. Every key must exist in both languages:
 * TypeScript (`astro check`) fails the build otherwise.
 */
const en = {
  'meta.title': 'Stefan Barth | Software Developer',
  'meta.description':
    'Stefan Barth, M.Sc. – Software Developer with 20+ years of experience in Java, Android, iOS and Flutter. Creator of the apps Parlito and Lefty.',

  'nav.apps': 'Apps',
  'nav.about': 'About',
  'nav.photos': 'Photos',
  'nav.contact': 'Contact',
  'nav.home': 'Home',
  'nav.switch': 'Deutsch',
  'nav.theme': 'Switch between dark and light mode',

  'hero.greeting': 'Hi, I’m Stefan.',
  'hero.lead': 'I build apps that feel simple – and take photos when I’m not coding.',
  'hero.cta': 'My apps',
  'hero.more': 'About me',

  'apps.eyebrow': 'Apps',
  'apps.title': 'Small apps. Made with care.',
  'apps.lead': 'Each one does one thing – and does it well.',
  'apps.appStore': 'App Store',
  'apps.playStore': 'Google Play',
  'apps.support': 'Support',
  'apps.iconAlt': 'App icon of',

  'about.eyebrow': 'About me',
  'about.title': 'Software developer for more than 20 years.',
  'about.p1': 'I’ve been building software professionally for over two decades – from scalable Java systems to native apps for Android and iOS. Today I especially enjoy small apps that solve an everyday problem really well.',
  'about.p2': 'When I’m not coding, I’m usually outside with my camera.',
  'about.photoAlt': 'Portrait of Stefan Barth',
  'experience.java': '20+ years of professional experience',
  'experience.android': 'Native mobile development',
  'experience.ios': 'Swift & the Apple ecosystem',
  'experience.flutter': 'Cross-platform apps',

  'photos.eyebrow': 'Photography',
  'photos.title': 'Photography',
  'photos.lead': 'Moments I caught in my free time.',
  'photos.all': 'All photos',
  'photos.empty': 'The first photos are on their way.',
  'photos.close': 'Close',

  'contact.title': 'Let’s talk.',
  'contact.lead': 'Questions, feedback or an idea? I’m happy to hear from you.',
  'contact.mail': 'Write me',

  'support.back': 'Back to homepage',
  'support.download': 'Download',
  'support.what': 'What is {app}?',
  'support.not': 'What is {app} not?',
  'support.faq': 'FAQ',
  'support.faqLabel': 'Frequently asked questions about {app}',
  'support.contact': 'Need help?',
  'support.contactLead': 'Questions, feedback or a problem? Just write me.',
  'support.response': 'I typically respond within 48 hours.',
  'support.placeholder': 'More help, FAQs and tips for {app} are coming soon.',
  'support.title': 'Support',
  'support.seoTitle': '{app} for {devices} | Support & FAQ',
  'support.seoSuffix': 'Help, FAQ and contact.',

  'footer.role': 'Software Developer',
  'footer.privacy': 'Privacy',
  'footer.imprint': 'Imprint',
  'footer.solar': 'Solar system',
  'solar.title': 'The solar system right now',
  'solar.close': 'Close',
  'solar.canvasLabel': 'The eight planets on their orbits around the sun, at the date shown',
  'solar.here': 'you are here',
  'solar.mercury': 'Mercury',
  'solar.venus': 'Venus',
  'solar.earth': 'Earth',
  'solar.mars': 'Mars',
  'solar.jupiter': 'Jupiter',
  'solar.saturn': 'Saturn',
  'solar.uranus': 'Uranus',
  'solar.neptune': 'Neptune',
  'solar.pluto': 'Pluto',
  'solar.moon': 'Moon',
  'solar.ganymede': 'Ganymede',
  'solar.callisto': 'Callisto',
  'solar.plutoToggle': 'Pluto is a planet',
  'solar.plutoBy': '– Jerry',
  'solar.play': 'Time-lapse',
  'solar.pause': 'Pause',
  'solar.speed': 'Speed of the time-lapse',
  'solar.speedDay': '1 day per second',
  'solar.speedMonth': '1 month per second',
  'solar.speedYear': '1 year per second',
  'solar.speedDecade': '10 years per second',
  'solar.today': 'Today',
  'solar.zoomIn': 'Zoom in',
  'solar.zoomOut': 'Zoom out',
  'solar.zoomReset': 'Reset view',
  'solar.trueScale': 'True distances',
  'solar.note': 'Positions and orbital periods are real, calculated from NASA/JPL orbital elements. Distances are compressed so the inner planets stay visible; planet sizes are not to scale. Zoom in all the way to see the larger moons, their distances to the planet drawn on a log scale.',
  'solar.noteLinear': 'Now with true distances: this is how far out the outer planets really are. Mercury, Venus and Mars huddle close to the sun. Planet sizes are not to scale. Zoom in all the way to see the larger moons.',
  'imprint.title': 'Imprint',
  'imprint.legal': 'Information according to § 5 DDG (German Digital Services Act)',
  'imprint.contact': 'Contact',
  'imprint.privacy': 'How I handle data is described in the privacy policy.',
  'support.privacy': 'Privacy policy for {app}',
  'privacy.title': 'Privacy Policy',
  'privacy.lead': 'In short: this website and my apps don’t collect personal data. No cookies, no tracking, no ads. Here are the details.',
  'privacy.controller.title': 'Who is responsible',
  'privacy.controller.text': 'Responsible for this website and the apps listed below is {name}. You can reach me by e-mail:',
  'privacy.site.title': 'This website',
  'privacy.site.hosting': 'The website is hosted on GitHub Pages (GitHub, Inc., USA). When you open a page, GitHub processes technically necessary data such as your IP address in server logs, to deliver the page and to protect it against attacks. Data may be transferred to the USA in the process. I have no access to these logs. The legal basis is the legitimate interest in a secure, working website (Art. 6(1)(f) GDPR).',
  'privacy.site.githubLink': 'GitHub privacy statement',
  'privacy.site.noTracking': 'No cookies, no tracking, no analytics. Fonts and images are served by this website itself, not by third-party servers.',
  'privacy.site.theme': 'If you switch between dark and light mode, your choice is stored in your browser (localStorage). It stays on your device and is never sent anywhere.',
  'privacy.site.mail': 'If you write me an e-mail, I use your address and your message only to answer you. My mailbox is hosted by Google (Gmail).',
  'privacy.site.links': 'Links to other websites (App Store, GitHub, XING) take you to their services; their privacy rules apply there.',
  'privacy.apps.title': 'My apps',
  'privacy.rights.title': 'Your rights',
  'privacy.rights.text': 'You have the right to access, rectification, erasure, restriction of processing, data portability and to object. You can also lodge a complaint with a data protection supervisory authority. As I don’t store any data about you apart from e-mails, this mainly concerns e-mails you sent me – just write me.',
  'privacy.updated': 'Last updated: December 2026',
  'notfound.title': 'Page not found',
  'notfound.lead': 'This page doesn’t exist (anymore).',
} as const;

type Keys = keyof typeof en;

const de: Record<Keys, string> = {
  'meta.title': 'Stefan Barth | Softwareentwickler',
  'meta.description':
    'Stefan Barth, M.Sc. – Softwareentwickler mit über 20 Jahren Erfahrung in Java, Android, iOS und Flutter. Entwickler der Apps Parlito und Lefty.',

  'nav.apps': 'Apps',
  'nav.about': 'Über mich',
  'nav.photos': 'Fotos',
  'nav.contact': 'Kontakt',
  'nav.home': 'Start',
  'nav.switch': 'English',
  'nav.theme': 'Zwischen dunklem und hellem Modus wechseln',

  'hero.greeting': 'Hi, ich bin Stefan.',
  'hero.lead': 'Ich baue Apps, die sich einfach anfühlen – und fotografiere, wenn ich nicht programmiere.',
  'hero.cta': 'Meine Apps',
  'hero.more': 'Über mich',

  'apps.eyebrow': 'Apps',
  'apps.title': 'Kleine Apps. Mit Sorgfalt gemacht.',
  'apps.lead': 'Jede macht eine Sache – und die richtig gut.',
  'apps.appStore': 'App Store',
  'apps.playStore': 'Google Play',
  'apps.support': 'Support',
  'apps.iconAlt': 'App-Icon von',

  'about.eyebrow': 'Über mich',
  'about.title': 'Seit über 20 Jahren Softwareentwickler.',
  'about.p1': 'Ich entwickle seit mehr als zwei Jahrzehnten beruflich Software – von skalierbaren Java-Systemen bis zu nativen Apps für Android und iOS. Heute baue ich am liebsten kleine Apps, die ein alltägliches Problem richtig gut lösen.',
  'about.p2': 'Wenn ich nicht programmiere, bin ich meistens mit der Kamera draußen unterwegs.',
  'about.photoAlt': 'Porträt von Stefan Barth',
  'experience.java': 'Über 20 Jahre Berufserfahrung',
  'experience.android': 'Native Mobile-Entwicklung',
  'experience.ios': 'Swift & das Apple-Ökosystem',
  'experience.flutter': 'Plattformübergreifende Apps',

  'photos.eyebrow': 'Fotografie',
  'photos.title': 'Fotografie',
  'photos.lead': 'Momente, die ich in meiner Freizeit festgehalten habe.',
  'photos.all': 'Alle Fotos',
  'photos.empty': 'Die ersten Fotos sind unterwegs.',
  'photos.close': 'Schließen',

  'contact.title': 'Schreib mir.',
  'contact.lead': 'Fragen, Feedback oder eine Idee? Ich freue mich, von dir zu hören.',
  'contact.mail': 'E-Mail schreiben',

  'support.back': 'Zurück zur Startseite',
  'support.download': 'Laden',
  'support.what': 'Was ist {app}?',
  'support.not': 'Was ist {app} nicht?',
  'support.faq': 'Häufige Fragen',
  'support.faqLabel': 'Häufige Fragen zu {app}',
  'support.contact': 'Brauchst du Hilfe?',
  'support.contactLead': 'Fragen, Feedback oder ein Problem? Schreib mir einfach.',
  'support.response': 'Ich antworte in der Regel innerhalb von 48 Stunden.',
  'support.placeholder': 'Weitere Hilfe, FAQs und Tipps zu {app} folgen bald.',
  'support.title': 'Support',
  'support.seoTitle': '{app} für {devices} | Hilfe & FAQ',
  'support.seoSuffix': 'Hilfe, FAQ und Kontakt.',

  'footer.role': 'Softwareentwickler',
  'footer.privacy': 'Datenschutz',
  'footer.imprint': 'Impressum',
  'footer.solar': 'Sonnensystem',
  'solar.title': 'Das Sonnensystem gerade jetzt',
  'solar.close': 'Schließen',
  'solar.canvasLabel': 'Die acht Planeten auf ihren Bahnen um die Sonne, zum angezeigten Datum',
  'solar.here': 'du bist hier',
  'solar.mercury': 'Merkur',
  'solar.venus': 'Venus',
  'solar.earth': 'Erde',
  'solar.mars': 'Mars',
  'solar.jupiter': 'Jupiter',
  'solar.saturn': 'Saturn',
  'solar.uranus': 'Uranus',
  'solar.neptune': 'Neptun',
  'solar.pluto': 'Pluto',
  'solar.moon': 'Mond',
  'solar.ganymede': 'Ganymed',
  'solar.callisto': 'Kallisto',
  'solar.plutoToggle': 'Pluto ist ein Planet',
  'solar.plutoBy': '– Jerry',
  'solar.play': 'Zeitraffer',
  'solar.pause': 'Pause',
  'solar.speed': 'Geschwindigkeit des Zeitraffers',
  'solar.speedDay': '1 Tag pro Sekunde',
  'solar.speedMonth': '1 Monat pro Sekunde',
  'solar.speedYear': '1 Jahr pro Sekunde',
  'solar.speedDecade': '10 Jahre pro Sekunde',
  'solar.today': 'Heute',
  'solar.zoomIn': 'Hineinzoomen',
  'solar.zoomOut': 'Herauszoomen',
  'solar.zoomReset': 'Ansicht zurücksetzen',
  'solar.trueScale': 'Echte Abstände',
  'solar.note': 'Positionen und Umlaufzeiten sind echt, berechnet aus den Bahndaten der NASA/JPL. Die Abstände sind gestaucht, damit die inneren Planeten sichtbar bleiben; die Planetengrößen sind nicht maßstabsgetreu. Zoom ganz nah heran, dann siehst du die größeren Monde, ihre Abstände zum Planeten logarithmisch verkleinert.',
  'solar.noteLinear': 'Jetzt mit echten Abständen: So weit draußen sind die äußeren Planeten wirklich. Merkur, Venus und Mars drängen sich nah an der Sonne. Die Planetengrößen sind nicht maßstabsgetreu. Zoom ganz nah heran, dann siehst du die größeren Monde.',
  'imprint.title': 'Impressum',
  'imprint.legal': 'Angaben gemäß § 5 DDG',
  'imprint.contact': 'Kontakt',
  'imprint.privacy': 'Wie ich mit Daten umgehe, steht in der Datenschutzerklärung.',
  'support.privacy': 'Datenschutz bei {app}',
  'privacy.title': 'Datenschutzerklärung',
  'privacy.lead': 'Kurz gesagt: Diese Website und meine Apps sammeln keine persönlichen Daten. Keine Cookies, kein Tracking, keine Werbung. Hier steht es im Detail.',
  'privacy.controller.title': 'Wer verantwortlich ist',
  'privacy.controller.text': 'Verantwortlich für diese Website und die unten genannten Apps ist {name}. Du erreichst mich per E-Mail:',
  'privacy.site.title': 'Diese Website',
  'privacy.site.hosting': 'Die Website liegt bei GitHub Pages (GitHub, Inc., USA). Wenn du eine Seite aufrufst, verarbeitet GitHub technisch notwendige Daten wie deine IP-Adresse in Server-Logs, um die Seite auszuliefern und vor Angriffen zu schützen. Dabei können Daten in die USA übertragen werden. Auf diese Logs habe ich keinen Zugriff. Rechtsgrundlage ist das berechtigte Interesse an einer sicheren, funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO).',
  'privacy.site.githubLink': 'Datenschutzerklärung von GitHub',
  'privacy.site.noTracking': 'Keine Cookies, kein Tracking, keine Analyse. Schriften und Bilder kommen von dieser Website selbst, nicht von fremden Servern.',
  'privacy.site.theme': 'Wenn du zwischen dunklem und hellem Modus wechselst, wird deine Wahl in deinem Browser gespeichert (localStorage). Sie bleibt auf deinem Gerät und wird nirgendwohin geschickt.',
  'privacy.site.mail': 'Wenn du mir eine E-Mail schreibst, nutze ich deine Adresse und deine Nachricht nur, um dir zu antworten. Mein Postfach liegt bei Google (Gmail).',
  'privacy.site.links': 'Links zu anderen Websites (App Store, GitHub, XING) führen zu deren Angeboten; dort gelten deren Datenschutzregeln.',
  'privacy.apps.title': 'Meine Apps',
  'privacy.rights.title': 'Deine Rechte',
  'privacy.rights.text': 'Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren. Da ich außer E-Mails keine Daten über dich speichere, betrifft das vor allem E-Mails, die du mir geschickt hast – schreib mir einfach.',
  'privacy.updated': 'Stand: Dezember 2026',
  'notfound.title': 'Seite nicht gefunden',
  'notfound.lead': 'Diese Seite gibt es nicht (mehr).',
};

const ui = { en, de } as const;

export function useTranslations(lang: Lang) {
  return function t(key: Keys, vars: Record<string, string> = {}): string {
    let text: string = ui[lang][key] ?? ui[defaultLang][key];
    for (const [name, value] of Object.entries(vars)) text = text.replaceAll(`{${name}}`, value);
    return text;
  };
}

/** URL of a page in the given language. Path without language prefix, e.g. "/support-lefty.html". */
export function localePath(lang: Lang, path = '/'): string {
  return lang === defaultLang ? path : `/${lang}${path === '/' ? '/' : path}`;
}

/** Counterpart of the current URL in the other language. */
export function switchLangPath(lang: Lang, pathname: string): string {
  const other: Lang = lang === 'en' ? 'de' : 'en';
  const bare = lang === defaultLang ? pathname : pathname.replace(/^\/de(?=\/|$)/, '') || '/';
  return localePath(other, bare);
}
