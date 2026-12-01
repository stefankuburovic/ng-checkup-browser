// Renders the PNG icons Chrome needs (16, 32, 48, 128), with the Chromium that
// Playwright keeps (see test/e2e/chromium.mjs). The store icon (128) is the
// gradient tile, design/mark.svg, since the listing sits on a background we do
// not control; the toolbar sizes are the bare mark, design/mark-bare.svg, on
// transparency, since Chrome draws the toolbar in both themes. Run after
// changing either: node scripts/icons.mjs
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { chromiumPath } from '../test/e2e/chromium.mjs';

const tile = readFileSync('design/mark.svg', 'utf8');
const bare = readFileSync('design/mark-bare.svg', 'utf8');
const browser = await chromium.launch({ executablePath: chromiumPath() });
try {
  for (const size of [16, 32, 48, 128]) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    await page.setContent(`<html><body style="margin:0;background:transparent">${(size === 128 ? tile : bare).replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`)}</body></html>`);
    await page.screenshot({ path: `static/icons/${size}.png`, omitBackground: true });
    await page.close();
  }
} finally {
  await browser.close();
}
