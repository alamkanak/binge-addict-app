import { cpSync, readFileSync, writeFileSync } from 'node:fs';
import postcss from 'postcss';
import subsetFont from 'subset-font';

// Keep the package's original glyph mappings and styles; ship only the icons used by the pages.
export async function writeIcons(iconClasses) {
  const pkg = 'node_modules/@phosphor-icons/web';
  const weight = pkg + '/src/regular/';
  const sheet = postcss.parse(readFileSync(weight + 'style.css', 'utf8'));
  const glyphs = new Set();
  const found = new Set();
  sheet.walkAtRules('font-face', face => {
    face.walkDecls('src', decl => {
      decl.value = decl.value.split(',').find(format => format.includes('woff2')).trim();
    });
  });
  sheet.walkRules(rule => {
    if (rule.selector === '.ph') return;
    const names = rule.selector.match(/ph-[a-z0-9-]+/g) ?? [];
    const used = names.filter(name => iconClasses.has(name));
    if (!used.length) {
      rule.remove();
      return;
    }
    for (const name of used) found.add(name);
    rule.walkDecls('content', decl => {
      const code = decl.value.match(/[0-9a-f]+/i)[0];
      glyphs.add(String.fromCodePoint(parseInt(code, 16)));
    });
  });
  if (!found.size || found.size !== iconClasses.size) {
    throw new Error('Missing Phosphor icons: ' + [...iconClasses].filter(name => !found.has(name)).join(', '));
  }
  const font = await subsetFont(readFileSync(weight + 'Phosphor.woff2'), [...glyphs].join(''), { targetFormat: 'woff2' });
  writeFileSync('docs/assets/Phosphor.woff2', font);
  writeFileSync('docs/assets/icons.css', sheet.toString());
  cpSync(pkg + '/LICENSE', 'docs/assets/Phosphor-LICENSE.txt');
}
