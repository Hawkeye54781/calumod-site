// Single place for URLs and identity. All internal links are root-relative so the
// site works from a workers.dev URL today and from calumod.ie later.
export const SITE_URL = 'https://calumod.ie';

export const site = {
  name: "Calum O'Donoghue",
  brand: 'Starter Lab',
  title: "Calum O'Donoghue — Starter Lab",
  description:
    "Software engineer building offline-first, account-free apps: Net Social, Net Ranker and Net Rank Builder.",
  github: 'https://github.com/Hawkeye54781',
  kofi: 'https://ko-fi.com/calumod21',
};

export const links = {
  netSocialApp: '/net-social/app/',
  netSocialGroup: 'https://groups.google.com/g/net-social-testing',
  netSocialOptIn: 'https://play.google.com/apps/testing/io.github.hawkeye54781.netsocial',
  netSocialIssues: 'https://github.com/Hawkeye54781/net-social/issues',
  netRankBuilderApp: 'https://net-rank-builder.orkestr.run/',
  netRankBuilderSite: 'https://net-rank-builder.calumod21.workers.dev/',
};

export const nav = [
  { label: 'Apps', short: 'Apps', href: '/apps/' },
  { label: 'Net Social', short: 'Social', href: '/net-social/' },
  { label: 'Net Ranker', short: 'Ranker', href: '/net-ranker/' },
];

export const starters = [
  {
    num: '#001',
    capsule: 'grass',
    pill: 'Grass · Apps',
    icon: 'leaf',
    title: 'Apps Built',
    body: 'Small apps for phones and the web — built to work offline, with no account where none is needed.',
    action: 'Inspect apps',
    href: '/apps/',
    img: '/images/capsule-grass.jpg',
    alt: 'Grass-type emerald capsule representing the apps list',
    tone: 'green',
  },
  {
    num: '#002',
    capsule: 'water',
    pill: 'Water · Live',
    icon: 'droplet',
    title: 'Net Social',
    body: 'A free rotating-doubles scheduler for social tennis nights. Works offline, no account, no ads.',
    action: 'Open Net Social',
    href: '/net-social/',
    img: '/images/capsule-water.jpg',
    alt: 'Water-type sapphire capsule representing Net Social',
    tone: 'blue',
  },
  {
    num: '#003',
    capsule: 'fire',
    pill: 'Fire · Soon',
    icon: 'flame',
    title: 'Net Ranker',
    body: 'Local-first, account-free ladder and round-robin leagues for tennis and racket sports. Coming soon.',
    action: "See what's coming",
    href: '/net-ranker/',
    img: '/images/capsule-fire.jpg',
    alt: 'Fire-type ruby capsule representing Net Ranker',
    tone: 'red',
  },
] as const;

export const apps = [
  {
    slug: 'net-social',
    name: 'Net Social',
    tag: 'Tennis · Web PWA + Android',
    status: 'Live',
    body: 'Rotating-doubles scheduler for social tennis nights. Fill every court in one tap, remember your regulars, and keep sessions on your device. Optional €1.99 skill-grading add-on.',
    meta: 'Free · Android closed test open · No account · Works offline',
    cta: 'View Net Social',
    href: '/net-social/',
    external: false,
    tone: 'blue',
  },
  {
    slug: 'net-rank-builder',
    name: 'Net Rank Builder',
    tag: 'Club tennis · Web app',
    status: 'Live',
    body: 'Tennis club management: Singles and Doubles rankings, match recording, social sessions and court booking. One club subscription covers every member; data is hosted in the EU.',
    meta: 'Club subscription · EU hosted',
    cta: 'Open the app',
    href: links.netRankBuilderApp,
    secondary: { label: 'About Net Rank Builder', href: links.netRankBuilderSite },
    external: true,
    tone: 'green',
  },
  {
    slug: 'net-ranker',
    name: 'Net Ranker',
    tag: 'Racket sports · Android + web',
    status: 'Coming soon',
    body: 'Local-first, account-free peer-to-peer ladder and round-robin leagues. Players join by invite code, matches count once both sides confirm, and devices sync directly with encrypted bundles.',
    meta: 'In development · No central server needed',
    cta: 'See what is coming',
    href: '/net-ranker/',
    external: false,
    tone: 'red',
  },
] as const;

// Smaller things in the lab — kept separate from the three product cards.
export const moreWork = [
  {
    name: 'Avenue GP',
    tag: 'Client site · Astro + Tailwind',
    body: 'Static website for a general practice in Carrickmacross: services, news, patient information and online payments, with content edited by staff through Pages CMS.',
  },
  {
    name: 'Storm UI',
    tag: 'Experiment · React + Three.js',
    body: 'A weather HUD experiment: a 3D weather scene with hourly and daily forecasts from Open-Meteo, built as an installable PWA.',
  },
] as const;

export const socialFeatures = [
  {
    icon: 'repeat',
    title: 'Rotating doubles',
    body: 'Four to a court, partners and opponents mixed each round. Fill every court in one tap, top up a court that is a player short, or swap someone out.',
  },
  {
    icon: 'users',
    title: 'Regulars remembered',
    body: 'Sitting-out players come back in next round and match counts stay level. Tap a name from a past session to add them again.',
  },
  {
    icon: 'wifi-off',
    title: 'Offline and yours',
    body: 'Everything works in airplane mode. Sessions, names and settings stay on your phone — nothing is uploaded, and there are no ads or tracking.',
  },
  {
    icon: 'sliders',
    title: 'Optional skill grading',
    body: 'Grade players 1–3 to keep courts balanced. This is a one-time €1.99 add-on; the base app is free without it.',
  },
  {
    icon: 'timer',
    title: 'Session timer and history',
    body: 'A live timer for the night and a past-sessions list showing who played and how many matches.',
  },
  {
    icon: 'download',
    title: 'JSON backup',
    body: 'Export a single JSON file before changing phones or reinstalling, and import it on the new device.',
  },
] as const;
