import { h } from 'preact';
import htm from 'htm';

const html = htm.bind(h);
const frame = 'mx-auto w-full max-w-frame px-6 sm:px-10 lg:px-14';
const rule = 'border-rule dark:border-edge';
const muted = 'text-muted dark:text-mist';
const accent = 'text-leaf dark:text-mint';
const link = 'underline decoration-current/40 underline-offset-4 hover:decoration-current';
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf dark:focus-visible:outline-mint';

function Icon({ name, size = 'text-xl' }) {
  return html`<i aria-hidden="true" class=${'ph ph-' + name + ' ' + size}></i>`;
}

function Header({ t, href, local, page }) {
  return html`<header class=${'border-b ' + rule}>
    <div class=${frame + ' flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 sm:py-5'}>
      <a class=${'flex items-center gap-3 text-xl font-bold tracking-tight ' + focus} href=${local('home')}>
        <img class="h-9 w-9 rounded-xl" src=${href('assets/app-icon.png')} width="36" height="36" alt=""/>
        ${t.brand}
      </a>
      <nav class="flex flex-wrap items-center gap-x-4 sm:gap-x-7">
        ${['support', 'privacy'].map(id => html`<a href=${local(id)}
          aria-current=${page === id ? 'page' : undefined}
          class=${'py-2 text-sm font-semibold hover:underline ' + focus}>${t.nav[id]}</a>`)}
      </nav>
    </div>
  </header>`;
}

function Footer({ lang, t, locales, local, page }) {
  return html`<footer class=${'mt-auto border-t ' + rule}>
    <div class=${frame + ' flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-6 text-sm'}>
      <nav class="flex flex-wrap items-center gap-x-5 gap-y-2">
        ${['support', 'privacy', 'data'].map(id => html`<a href=${local(id)} class=${link + ' ' + focus}>${t.nav[id]}</a>`)}
      </nav>
      <nav aria-label=${t.nav.language} class="flex items-center gap-3">
        <${Icon} name="translate" />
        ${Object.entries(locales).map(([code, text]) => html`<a href=${local(page, code)} lang=${code}
          hreflang=${code} aria-current=${code === lang ? 'true' : undefined}
          class=${'py-2 ' + focus + (code === lang ? ' font-bold ' + accent : ' hover:underline')}>
          ${text.languageLabel}</a>`)}
      </nav>
    </div>
  </footer>`;
}

// An abstract cinema ticket uses the same clapperboard mark and mint palette as the iOS app.
function Ticket({ href }) {
  return html`<div aria-hidden="true" class="relative isolate flex aspect-poster w-full items-center justify-center overflow-hidden rounded-3xl bg-leaf">
    <div class="absolute -left-1/3 -top-2/3 aspect-square w-full rounded-full border border-mint/30"></div>
    <div class="absolute -bottom-1/2 -right-1/3 aspect-square w-full rounded-full border border-mint/30"></div>
    <div class="absolute left-8 top-7 flex gap-2 text-ticket"><${Icon} name="sparkle" size="text-2xl"/></div>
    <div class="absolute bottom-7 right-8 text-ticket"><${Icon} name="sparkle" size="text-2xl"/></div>
    <div class="relative flex w-4/5 -rotate-12 overflow-hidden rounded-xl bg-ticket text-screen shadow-2xl">
      <div class="flex w-3/4 flex-col p-4 sm:p-6">
        <div class="flex items-center justify-between border-y border-screen/50 py-1 text-xs">
          <${Icon} name="film-strip"/><div class="h-px w-3/5 bg-screen/40"></div><${Icon} name="star-four"/></div>
        <img class="my-5 aspect-square w-1/2 self-center rounded-2xl" src=${href('assets/app-icon.png')} width="128" height="128" alt=""/>
        <div class="flex items-center justify-between border-y border-screen/50 py-1">
          <div class="h-px w-3/5 bg-screen/40"></div><${Icon} name="ticket"/></div>
      </div>
      <div class="flex w-1/4 flex-col items-center justify-between border-l-2 border-dashed border-screen/40 py-5">
        <${Icon} name="star-four"/>
        <div class="flex h-20 w-2/3 justify-between" role="presentation">
          ${[1, 2, 1, 1, 2, 1, 2].map(width => html`<span class=${width === 1 ? 'w-px bg-screen' : 'w-1 bg-screen'}></span>`)}
        </div>
        <${Icon} name="star-four"/>
      </div>
    </div>
  </div>`;
}

function Home({ t, local, href }) {
  const c = t.home;
  const featureIcons = ['film-slate', 'calendar-dots', 'eye-slash', 'list-checks'];
  return html`<main class=${frame}>
    <div class="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-14">
      <div>
        <p class=${'mb-6 flex items-center gap-2 text-sm font-semibold ' + accent}>
          <span class="h-2 w-2 rounded-full bg-current" aria-hidden="true"></span>${c.eyebrow}</p>
        <h1 class="text-balance font-display text-billboard">${c.title}</h1>
        <p class=${'mt-6 max-w-lg text-lg leading-relaxed sm:text-xl ' + muted}>${c.intro}</p>
        <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href=${local('support')} class=${'inline-flex items-center gap-2 rounded-full bg-screen px-5 py-3 font-semibold text-ivory dark:bg-mint dark:text-screen ' + focus}>
            <${Icon} name="lifebuoy"/>${c.supportLink}</a>
          <a href=${local('data')} class=${link + ' ' + focus}>${c.dataLink}</a>
        </div>
      </div>
      <${Ticket} href=${href}/>
    </div>
    <div class=${'grid gap-8 border-t py-10 sm:grid-cols-2 lg:grid-cols-3 sm:py-14 ' + rule}>
      ${c.features.map((feature, i) => html`<section>
        <div class=${'mb-3 ' + accent}><${Icon} name=${featureIcons[i % featureIcons.length]} size="text-3xl"/></div>
        <h2 class="font-display text-2xl tracking-tight">${feature.title}</h2>
        <p class=${'mt-2 max-w-prose leading-relaxed ' + muted}>${feature.body}</p>
      </section>`)}
    </div>
  </main>`;
}

function Article({ t, local, page }) {
  const c = t[page];
  return html`<main class=${frame + ' py-12 sm:py-20'}>
    <article class="mx-auto max-w-3xl">
      <a href=${local('home')} class=${'mb-7 inline-flex items-center gap-2 text-sm font-semibold ' + accent + ' ' + focus}>
        <${Icon} name="film-slate"/>${t.nav.home}</a>
      <h1 class="text-balance font-display text-heading">${c.title}</h1>
      <p class=${'mt-5 max-w-prose text-lg leading-relaxed ' + muted}>${c.intro}</p>
      ${c.updated && html`<p class=${'mt-4 text-sm ' + muted}>${c.updated}</p>`}
      <div class="mt-8 sm:mt-12">
        ${(c.sections || []).map(section => html`<section class=${'border-t py-6 ' + rule}>
          <h2 class="font-display text-2xl tracking-tight">${section.title}</h2>
          <p class=${'mt-2 leading-relaxed ' + muted}>${section.body}</p>
          ${section.links?.length > 0 && html`<ul class="mt-3 space-y-2">
            ${section.links.map(({label, href}) => html`<li><a class=${accent + ' ' + link + ' ' + focus}
              href=${href.startsWith('@') ? local(href.slice(1)) : href}>${label}</a></li>`)}
          </ul>`}
        </section>`)}
      </div>
    </article>
  </main>`;
}

export function Site(props) {
  const { lang, page, t, href, canonical } = props;
  const title = page === 'home' ? t.brand : t[page].title + ' · ' + t.brand;
  return html`<html lang=${lang}>
    <head>
      <meta charset="utf-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1"/>
      <meta name="referrer" content="no-referrer"/>
      ${page === 'callback' && html`<meta name="robots" content="noindex, nofollow"/>`}
      <title>${title}</title>
      <meta name="description" content=${t[page].intro}/>
      <link rel="canonical" href=${canonical}/>
      <link rel="icon" type="image/png" href=${href('assets/app-icon.png')}/>
      <link rel="stylesheet" href=${href('assets/icons.css')}/>
      <link rel="stylesheet" href=${href('assets/site.css')}/>
    </head>
    <body class="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased dark:bg-night dark:text-ivory">
      <${Header} ...${props}/>
      ${page === 'home' ? html`<${Home} ...${props}/>` : html`<${Article} ...${props}/>`}
      <${Footer} ...${props}/>
    </body>
  </html>`;
}
