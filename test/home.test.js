import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { h } from 'preact';
import { renderToString } from 'preact-render-to-string';
import { storeLinks } from '../src/stores.js';
import { Site } from '../src/site.js';

const apple = 'https://apps.apple.com/us/app/example/id123456789';
const google = 'https://play.google.com/store/apps/details?id=example.app';

function renderHome(lang, env) {
  const t = JSON.parse(readFileSync(new URL('../i18n/' + lang + '.json', import.meta.url)));
  return renderToString(h(Site, {
    t, lang, page: 'home', locales: { [lang]: t }, href: p => './' + p,
    local: p => './' + p, canonical: 'https://example.com/', stores: storeLinks(env),
  }));
}

for (const lang of ['en', 'fr', 'es']) {
  test(lang + ' homepage has genuine localized screens and an in-page tour without store links', () => {
    const page = renderHome(lang, {});
    for (const screen of ['library', 'series', 'episode', 'calendar']) {
      assert.ok(page.includes('screens/' + screen + '-' + lang + '.webp'), screen);
    }
    assert.match(page, /href="#inside"/);
    assert.match(page, /id="inside"/);
    assert.doesNotMatch(page, /apps\.apple\.com|play\.google\.com/);
    assert.doesNotMatch(page, /<script\b/);
  });
}

for (const [name, env, appleVisible, googleVisible] of [
  ['Apple only', { APP_STORE_URL: apple }, true, false],
  ['Google only', { GOOGLE_PLAY_URL: google }, false, true],
  ['both', { APP_STORE_URL: apple, GOOGLE_PLAY_URL: google }, true, true],
  ['empty', { APP_STORE_URL: '  ', GOOGLE_PLAY_URL: '' }, false, false],
]) {
  test('store buttons: ' + name, () => {
    const html = renderHome('en', env);
    assert.equal(html.includes('href="' + apple + '"'), appleVisible);
    assert.equal(html.includes('href="' + google + '"'), googleVisible);
  });
}
test('an invalid configured download URL fails the build with the variable name', () => {
  for (const bad of ['javascript:example', 'https://apps.apple.com.evil.test/path', 'invalid']) {
    assert.throws(() => storeLinks({ APP_STORE_URL: bad }), /APP_STORE_URL/);
  }
});

test('the secondary tour link underlines only its label and keeps the icon inside the link', () => {
  const page = renderHome('en', { APP_STORE_URL: apple });
  const tour = page.match(/<a href="#inside" class="([^"]*)">(<i [^>]*ph-squares-four[^>]*><\/i>)(.*?)<\/a>/);
  assert.ok(tour);
  assert.ok(!tour[1].split(' ').includes('underline'));
  assert.match(tour[3], /<span class="[^"]*\bunderline\b[^"]*">See how it works<\/span>/);
});

test('both hero screens load eagerly while the feature screens load on demand', () => {
  const page = renderHome('en', {});
  for (const [shot, loading] of Object.entries({ library: 'eager', series: 'eager', calendar: 'lazy', episode: 'lazy' })) {
    const image = page.match(new RegExp('<img [^>]*screens/' + shot + '-en\\.webp"[^>]*>'))?.[0];
    assert.ok(image?.includes('loading="' + loading + '"'), shot);
  }
});
