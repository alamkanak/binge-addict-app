import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { h } from 'preact';
import { renderToString } from 'preact-render-to-string';
import { storeLinks } from './stores.js';
import { Site } from './site.js';
import { writeIcons } from './icons.js';

const stores = storeLinks(process.env);
const locales = ['en', 'fr', 'es'];
const copy = Object.fromEntries(locales.map(lang => [
  lang, JSON.parse(readFileSync(`i18n/${lang}.json`, 'utf8')),
]));
const pages = { home: '', support: 'support/', data: 'data/', privacy: 'privacy/', callback: 'trakt/callback.html' };
const publicURL = 'https://alamkanak.github.io/binge-addict-app/';

function route(lang, page) {
  return (lang === 'en' ? '' : lang + '/') + pages[page];
}

mkdirSync('docs/assets', { recursive: true });
cpSync('assets/app-icon.png', 'docs/assets/app-icon.png');
cpSync('assets/screens', 'docs/assets/screens', { recursive: true });
writeFileSync('docs/.nojekyll', '');

const iconClasses = new Set();
for (const lang of locales) {
  for (const page of Object.keys(pages)) {
    const path = route(lang, page);
    const filename = path.endsWith('.html') ? path : path + 'index.html';
    const href = (path) => {
      const root = posix.relative(posix.dirname(filename), '.') || '.';
      return root + '/' + path;
    };
    const local = (page, language = lang) => href(route(language, page));
    const tree = h(Site, { lang, page, t: copy[lang], locales: copy, stores, href, local,
      canonical: new URL(path, publicURL).href });
    const output = join('docs', filename);
    mkdirSync(dirname(output), { recursive: true });
    const markup = renderToString(tree);
    for (const [, name] of markup.matchAll(/class="ph (ph-[a-z-]+)/g)) iconClasses.add(name);
    writeFileSync(output, '<!doctype html>\n' + markup + '\n');
  }
}

await writeIcons(iconClasses);
