// Post-build check: expected routes exist, internal links/assets resolve, and no
// fictional Stitch placeholder copy or dead external profiles leaked into the site.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const errors = [];

// The Net Social PWA is dropped into dist/net-social/app/ at deploy time, not built here.
const DEPLOY_TIME_PATHS = new Set(['/net-social/app/']);

const expectedFiles = [
  'index.html',
  'net-social/index.html',
  'net-ranker/index.html',
  'privacy/index.html',
  '404.html',
  'robots.txt',
  'sitemap-index.xml',
  'favicon.svg',
  'images/trainer.jpg',
  'images/capsule-grass.jpg',
  'images/capsule-fire.jpg',
  'images/capsule-water.jpg',
  'og-net-social.png',
  'images/net-social-home.webp',
  'images/net-social-live.webp',
  'images/net-social-grading.webp',
  'images/net-social-data.webp',
];
for (const file of expectedFiles) {
  if (!existsSync(join(DIST, file))) errors.push(`missing expected file: dist/${file}`);
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const files = walk(DIST);
// PWA files under net-social/app/ use relative refs resolved against their own base
const htmlFiles = files.filter((f) => f.endsWith('.html') && !relative(DIST, f).startsWith('net-social/app/'));

// 1. Internal links + assets in every HTML file
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const refs = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const raw of refs) {
    if (/^(https?:|mailto:|tel:|data:)/.test(raw)) continue;
    const ref = raw.split('#')[0].split('?')[0];
    if (!ref || ref.startsWith('//')) continue;
    if (!ref.startsWith('/')) {
      errors.push(`${relative(DIST, file)}: non-root-relative internal ref "${raw}"`);
      continue;
    }
    if (DEPLOY_TIME_PATHS.has(ref)) continue;
    const rel = decodeURIComponent(ref).replace(/^\//, '');
    const candidateA = join(DIST, rel);
    const candidateB = join(DIST, rel, 'index.html');
    const ok = (rel === '' && existsSync(join(DIST, 'index.html'))) ||
      existsSync(candidateA) ||
      (existsSync(candidateB) && statSync(candidateB).isFile());
    if (!ok) errors.push(`${relative(DIST, file)}: broken internal ref "${raw}"`);
  }
}

// 2. No fictional Stitch placeholder content or dead profile links
const forbidden = [
  'FieldPulse',
  'LedgerDesk',
  'Harbour Physio',
  'Northwall',
  'Kestrel',
  '99.94',
  'Open for Freelance',
  'Starter Lab',
];
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const needle of forbidden) {
    if (html.includes(needle)) errors.push(`${relative(DIST, file)}: forbidden placeholder copy "${needle}"`);
  }
}

// 3. Required product links and privacy disclosures
const read = (p) => readFileSync(join(DIST, p), 'utf8');
const home = read('index.html');
for (const url of ['https://github.com/Hawkeye54781', 'https://www.linkedin.com/in/calum-o-donoghue-5988a567/', 'https://ko-fi.com/calumod21', '/privacy/']) {
  if (!home.includes(url)) errors.push(`index.html: missing required link ${url}`);
}
const social = read('net-social/index.html');
for (const url of [
  '/net-social/app/',
  'https://groups.google.com/g/net-social-testing',
  'https://play.google.com/apps/testing/io.github.hawkeye54781.netsocial',
  'https://ko-fi.com/calumod21',
  '1.99',
  'More social formats are on the way',
  'og-net-social.png',
  'net-social-live.webp',
]) {
  if (!social.includes(url)) errors.push(`net-social/index.html: missing "${url}"`);
}
if (
  social.indexOf('https://groups.google.com/g/net-social-testing') >
  social.indexOf('https://play.google.com/apps/testing/io.github.hawkeye54781.netsocial')
) {
  errors.push('net-social/index.html: tell users to join the Google Group before the Play opt-in link');
}
const privacy = read('privacy/index.html');
for (const needle of ['Google Play Billing', 'Stripe Checkout', 'Resend', 'Ko-fi', 'local storage']) {
  if (!privacy.includes(needle)) errors.push(`privacy/index.html: missing disclosure "${needle}"`);
}
const robots = read('robots.txt');
if (!robots.includes('Sitemap: https://calumod.com/sitemap-index.xml')) {
  errors.push('robots.txt: missing sitemap pointer');
}

if (errors.length) {
  console.error('check failed:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(`check passed: ${htmlFiles.length} HTML pages, ${expectedFiles.length} expected files, all internal refs resolve.`);
