// Fails when a built page links to a site path that is outside the base or does not exist in dist/.
import { existsSync, globSync, readFileSync } from 'node:fs';
import config from '../astro.config.mjs';

const base = `${config.base}/`;
let checked = 0;
const broken = [];
for (const file of globSync('dist/**/*.html')) {
  const page = new URL(file.replace(/^dist\//, '').replace(/index\.html$/, ''), `http://site${base}`);
  for (const [, ref] of readFileSync(file, 'utf8').matchAll(/<[^>]+\s(?:href|src)="([^"]+)"/g)) {
    const target = new URL(ref.replaceAll('&amp;', '&'), page);
    if (target.origin !== page.origin) continue;
    checked++;
    const path = decodeURIComponent(target.pathname);
    const local = `dist/${path.slice(base.length)}${path.endsWith('/') ? 'index.html' : ''}`;
    if (!path.startsWith(base) || !existsSync(local)) broken.push(`${file}: ${ref}`);
  }
}
console.log(`${checked} internal links checked, ${broken.length} broken`);
if (broken.length || !checked) {
  console.error(broken.join('\n'));
  process.exit(1);
}
