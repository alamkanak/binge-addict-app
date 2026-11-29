import { strict as assert } from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const site = 'https://alamkanak.github.io/binge-addict-app/';
const output = new URL('../docs/', import.meta.url);

for (const locale of ['en', 'fr', 'es']) {
  const prefix = locale === 'en' ? '' : locale + '/';
  for (const page of ['', 'support/', 'privacy/', 'data/', 'trakt/callback.html']) {
    const path = prefix + page;
    test(`${locale} ${page || 'home'} renders independently under the project site`, () => {
      const html = readFileSync(new URL(path + (path.endsWith('.html') ? '' : 'index.html'), output), 'utf8');
      assert.ok(html.includes(`lang="${locale}"`));
      assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
      assert.ok(html.includes('<main'));
      assert.ok(html.includes('name="viewport"'));
      const callback = page.endsWith('.html');
      if (callback) {
        assert.ok(html.includes('content="no-referrer"'));
        assert.doesNotMatch(html, /<script|http-equiv="refresh"/i);
      }
      for (const [, attribute] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        if (attribute.startsWith('mailto:') || attribute.startsWith('#')) continue;
        const url = new URL(attribute, site + path);
        if (url.origin !== new URL(site).origin) continue;
        assert.ok(url.href.startsWith(site), url.href);
        const relative = url.pathname.slice(new URL(site).pathname.length);
        const target = new URL(relative + (url.pathname.endsWith('/') ? 'index.html' : ''), output);
        assert.ok(existsSync(target), url.href);
      }
    });
  }
}

for (const locale of ['en', 'fr', 'es']) {
  test(locale + ' explains the optional PostHog collection on privacy and data pages', () => {
    const prefix = locale === 'en' ? '' : locale + '/';
    for (const page of ['privacy', 'data']) {
      const html = readFileSync(new URL(prefix + page + '/index.html', output), 'utf8');
      assert.match(html, /PostHog/);
      assert.match(html, /crash reports|rapports de plantage|informes de fallos/i);
      if (page === 'privacy') assert.match(html, /Firebase Crashlytics/);
      assert.doesNotMatch(html, /<script\b/i);
    }
  });
}

for (const [locale, retention] of Object.entries({ en: 'one year', fr: 'un an', es: 'un año' })) {
  test(locale + ' publishes feedback retention, deletion references and the production consent name', () => {
    const prefix = locale === 'en' ? '' : locale + '/'
    const read = page => readFileSync(new URL(prefix + page + '/index.html', output), 'utf8')
    assert.ok(read('privacy').includes(retention))
    assert.match(read('data'), /reference|référence|referencia/i)
    assert.ok(!read('support').includes('Series Addict'))
  })
}
