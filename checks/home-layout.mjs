import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';

let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

for (const lang of ['en', 'fr', 'es']) {
  for (const width of [320, 393, 768, 1280]) {
    test(`${lang} landing page at ${width}px keeps screenshots inside their containers`, async () => {
      const page = await browser.newPage({ viewport: { width, height: 852 }, hasTouch: true });
      try {
        const path = lang === 'en' ? 'index.html' : lang + '/index.html';
        await page.goto(new URL('../docs/' + path, import.meta.url).href);
        await page.evaluate(() => document.fonts.ready);
        const screens = page.locator('main img[alt]:not([alt=""])');
        assert.equal(await screens.count(), 4);
        const clipped = await screens.evaluateAll(images => images.filter(image => {
          const bounds = image.getBoundingClientRect();
          if (!bounds.width || bounds.left < 0 || bounds.right > innerWidth) return true;
          for (let ancestor = image.parentElement; ancestor; ancestor = ancestor.parentElement) {
            const { overflowX, overflowY } = getComputedStyle(ancestor);
            const clip = ancestor.getBoundingClientRect();
            if (overflowX !== 'visible' && (bounds.left < clip.left - 1 || bounds.right > clip.right + 1)) return true;
            if (overflowY !== 'visible' && (bounds.top < clip.top - 1 || bounds.bottom > clip.bottom + 1)) return true;
          }
          return false;
        }).map(image => image.alt));
        assert.deepEqual(clipped, []);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await page.locator('main a[href="#inside"]').click();
        assert.equal(new URL(page.url()).hash, '#inside');
      } finally {
        await page.close();
      }
    });
  }
}
