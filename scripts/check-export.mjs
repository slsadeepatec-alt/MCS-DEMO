import fs from 'node:fs';
import path from 'node:path';

const prefix = process.env.NEXT_PUBLIC_BASE_PATH || '/MCS-DEMO';
const files = fs.readdirSync('out', { recursive: true }).filter(p => p.endsWith('.html'));
if (!files.length) throw new Error('Export missing');
const broken = new Map();
const checked = new Set();
for (const file of files) {
  const html = fs.readFileSync(path.join('out', file), 'utf8').replace(/<link rel="preconnect"[^>]*>/g, '');
  for (const [, attr, raw] of html.matchAll(/ (href|src)="(\/[^"]*)"/g)) {
    if (raw.startsWith('//')) continue;
    const url = decodeURIComponent(raw.split(/[?#]/)[0]);
    if (checked.has(url)) continue;
    checked.add(url);
    const rel = url.slice(prefix.length);
    if ((url === prefix || url.startsWith(prefix + '/')) &&
        [rel, rel + '.html', path.join(rel, 'index.html')].some(value => {
          const name = path.join('out', value);
          return fs.existsSync(name) && fs.statSync(name).isFile();
        })) continue;
    broken.set(url, { file, attr });
  }
}
console.log({ pages: files.length, paths: checked.size, broken: broken.size });
if (broken.size) {
  console.error([...broken.entries()].slice(0, 25));
  process.exitCode = 1;
}
