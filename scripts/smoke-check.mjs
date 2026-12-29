import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const requiredMockFiles = [
  'src/data/mock/engineering-services.json',
  'src/data/mock/engineering-projects.json',
  'src/data/mock/travel-services.json',
  'src/data/mock/destinations.json',
  'src/data/mock/travel-packages.json',
  'src/data/mock/testimonials.json',
  'src/data/mock/dashboard-statistics.json',
  'src/data/mock/sample-enquiries.json',
  'src/data/mock/vitanature-categories.json',
  'src/data/mock/vitanature-products.json',
  'src/data/mock/vitanature-enquiries.json',
];

for (const rel of requiredMockFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required mock file: ${rel}`);
  }
  JSON.parse(fs.readFileSync(full, 'utf8'));
}

if (fs.existsSync(path.join(root, 'src/app/api'))) {
  throw new Error('Preview folder must not contain src/app/api backend routes.');
}

console.log(
  `Preview smoke check passed: all ${requiredMockFiles.length} mock JSON files valid, zero API routes present.`
);
