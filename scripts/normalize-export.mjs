// Windows exports can use directory separators inside a segment filename.
// Preserve original files and add only missing dotted Next.js prefetch paths.
import fs from 'node:fs';
import path from 'node:path';

const out = path.resolve('out');
let added = 0;
if (fs.existsSync(out)) {
  for (const file of fs.readdirSync(out, { recursive: true })) {
    const parts = file.split(path.sep);
    const start = parts.findIndex(part => part.startsWith('__next.'));
    if (start < 0 || start === parts.length - 1 || !file.endsWith('.txt')) continue;
    const target = path.join(out, ...parts.slice(0, start), parts.slice(start).join('.'));
    const source = path.join(out, file);
    if (fs.existsSync(target)) {
      if (!fs.readFileSync(target).equals(fs.readFileSync(source))) {
        throw new Error('Conflicting exported segment: ' + file);
      }
      continue;
    }
    fs.copyFileSync(source, target, fs.constants.COPYFILE_EXCL);
    added++;
  }
}
console.log('Added missing static segment aliases:', added);
