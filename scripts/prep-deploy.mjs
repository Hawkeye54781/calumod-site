// Assembles the single Cloudflare Worker deployment: Astro portfolio + Net Social PWA
// at /net-social/app/ + licence API bundled from ../net-social/workers/licence.
import { build } from 'esbuild';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, '..');
const netSocial = process.env.NET_SOCIAL_REPO || resolve(site, '../net-social');

if (!existsSync(join(netSocial, 'workers/licence/src/index.js'))) {
  throw new Error(`net-social repo not found at ${netSocial}`);
}

const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: 'inherit' });

// 1. Build the PWA (base /net-social/app/) and the portfolio.
run('npm', ['run', 'build:pwa'], netSocial);
run('npm', ['run', 'build'], site);

// 2. Drop the PWA into the site dist at its public path.
const pwaDest = join(site, 'dist/net-social/app');
rmSync(pwaDest, { recursive: true, force: true });
cpSync(join(netSocial, 'dist-pwa'), pwaDest, { recursive: true });

// 3. Bundle the licence Worker with the assets binding fallback.
mkdirSync(join(site, '.deploy'), { recursive: true });
const entry = join(site, '.deploy/entry.js');
writeFileSync(
  entry,
  `import licence from ${JSON.stringify(join(netSocial, 'workers/licence/src/index.js'))};\n` +
    `export default {\n` +
    `  async fetch(request, env) {\n` +
    `    const url = new URL(request.url);\n` +
    '    if (url.hostname.startsWith(\'www.\')) return Response.redirect(`https://${url.hostname.slice(4)}${url.pathname}${url.search}`, 308);\n' +
    `    if (url.pathname.startsWith('/net-social/api/')) return licence.fetch(request, env);\n` +
    `    return env.ASSETS.fetch(request);\n` +
    `  },\n` +
    `};\n`,
);
await build({
  entryPoints: [entry],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  outfile: join(site, '.deploy/worker.js'),
});

console.log('prep-deploy ok: dist/ + .deploy/worker.js ready');
