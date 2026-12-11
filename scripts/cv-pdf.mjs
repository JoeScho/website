// Prints the /cv page to "Joe Schofield CV.pdf" in the repo root, with headless Chrome.
// Needs `npm run dev` running. Phone and email come from CV_PHONE and CV_EMAIL in
// .env.local, so they reach the PDF but never the public site.
//
//   npm run cv                      # prints from http://localhost:3000/cv
//   CV_URL=http://localhost:3001/cv npm run cv
//   CHROME=/path/to/chrome npm run cv

import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const url = process.env.CV_URL ?? 'http://localhost:3000/cv';
const out = resolve(import.meta.dirname, '..', 'Joe Schofield CV.pdf');
const chrome =
  process.env.CHROME ??
  [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].find((path) => existsSync(path));

if (!chrome) {
  console.error('Chrome not found. Set CHROME to its path.');
  process.exit(1);
}

let html;
try {
  html = await (await fetch(url)).text();
} catch {
  console.error(`Nothing at ${url}. Start the site with \`npm run dev\` first.`);
  process.exit(1);
}
if (!html.includes('href="tel:')) {
  console.warn('No phone number on the page: set CV_PHONE and CV_EMAIL in .env.local for a PDF to send out.');
}

execFileSync(
  chrome,
  ['--headless', '--no-pdf-header-footer', '--virtual-time-budget=3000', `--print-to-pdf=${out}`, url],
  { stdio: 'ignore' },
);
console.log(`Saved ${out}`);
