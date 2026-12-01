import { h } from 'preact';
import htm from 'htm';

const html = htm.bind(h);
const frame = 'mx-auto w-full max-w-frame px-5 sm:px-10 lg:px-14';
const rule = 'border-rule dark:border-edge';
const muted = 'text-muted dark:text-mist';
const accent = 'text-leaf dark:text-mint';
const link = 'underline decoration-current/40 underline-offset-4 hover:decoration-current';
const navTarget = 'inline-flex min-h-11 min-w-11 items-center justify-center';
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf dark:focus-visible:outline-mint';

function Icon({ name, size = 'text-xl' }) {
  return html`<i aria-hidden="true" class=${'ph ph-' + name + ' ' + size}></i>`;
}

function Header({ t, href, local, page }) {
  const home = page === 'home';
  return html`<header class=${home ? 'border-b border-ivory/10 bg-cinema text-ivory' : 'border-b ' + rule}>
    <div class=${frame + ' flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 sm:py-4'}>
      <a class=${navTarget + ' gap-3 text-xl font-bold tracking-tight ' + focus} href=${local('home')}>
        <img class="h-9 w-9 rounded-xl" src=${href('assets/app-icon.png')} width="36" height="36" alt=""/>
        ${t.brand}
      </a>
      <nav class="flex flex-wrap items-center gap-x-4 sm:gap-x-7">
        ${home && html`<a href="#inside" class=${'hidden min-h-11 items-center text-sm font-semibold hover:underline sm:inline-flex ' + focus}>${t.home.tour}</a>`}
        ${(home ? ['support'] : ['support', 'privacy']).map(id => html`<a href=${local(id)}
          aria-current=${page === id ? 'page' : undefined}
          class=${navTarget + ' text-sm font-semibold hover:underline ' + focus}>${t.nav[id]}</a>`)}
      </nav>
    </div>
  </header>`;
}

function Footer({ lang, t, locales, local, page }) {
  return html`<footer class=${'mt-auto border-t ' + rule}>
    <div class=${frame + ' flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 text-sm'}>
      <nav class="flex flex-wrap items-center gap-x-5">
        ${['support', 'privacy', 'data'].map(id => html`<a href=${local(id)} class=${navTarget + ' ' + link + ' ' + focus}>${t.nav[id]}</a>`)}
      </nav>
      <nav aria-label=${t.nav.language} class="flex flex-wrap items-center gap-x-3">
        <${Icon} name="translate" />
        ${Object.entries(locales).map(([code, text]) => html`<a href=${local(page, code)} lang=${code}
          hreflang=${code} aria-current=${code === lang ? 'true' : undefined}
          class=${navTarget + ' ' + focus + (code === lang ? ' font-bold ' + accent : ' hover:underline')}>
          ${text.languageLabel}</a>`)}
      </nav>
    </div>
  </footer>`;
}

function Device({ shot, t, lang, href, priority = false }) {
  return html`<div class="relative rounded-device bg-bezel p-device shadow-device ring-1 ring-ivory/40">
    <img class="block h-auto w-full rounded-glass bg-night" src=${href('assets/screens/' + shot + '-' + lang + '.webp')}
      width="640" height="1391" alt=${t.home.shots[shot]}
      loading=${priority ? 'eager' : 'lazy'} fetchpriority=${priority ? 'high' : undefined} decoding=${priority ? 'auto' : 'async'}/>
    <span aria-hidden="true" class="pointer-events-none absolute left-1/2 top-island h-island w-island -translate-x-1/2 rounded-full bg-bezel"></span>
  </div>`;
}

const heroActionStyles = {
  primary: 'bg-mint text-cinema hover:bg-ticket',
  secondary: 'text-ivory',
  store: 'bg-ivory text-cinema hover:bg-ticket',
};

function HeroAction({ href, icon, label, variant }) {
  return html`<a href=${href} class=${'group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-center font-semibold ' + heroActionStyles[variant] + ' ' + focus}>
    <${Icon} name=${icon} size=${variant === 'store' ? 'text-2xl' : 'text-xl'}/>
    <span class=${variant === 'secondary' ? 'underline decoration-mint/50 underline-offset-4 group-hover:decoration-mint' : undefined}>${label}</span>
  </a>`;
}

function DownloadLinks({ t, stores }) {
  const c = t.home;
  return html`<div class="mt-6 grid gap-1 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
    ${stores.map(({id, href}) => html`<${HeroAction} href=${href} variant="store"
      icon=${id === 'apple' ? 'apple-logo' : 'google-play-logo'} label=${c.stores[id]}/>`)}
    <${HeroAction} href="#inside" variant=${stores.length ? 'secondary' : 'primary'} icon="squares-four" label=${c.explore}/>
  </div>`;
}

function Showcase(props) {
  return html`<div class="isolate mx-auto grid w-full max-w-sm grid-cols-12 items-start px-4 pb-6 pt-3 sm:px-6 lg:max-w-stage lg:py-8">
    <div class="col-start-7 col-end-13 row-start-1 rotate-3">
      <${Device} ...${props} shot="series" priority/>
    </div>
    <div class="col-start-1 col-end-8 row-start-1 mt-6 -rotate-3 sm:mt-8">
      <${Device} ...${props} shot="library" priority/>
    </div>
  </div>`;
}

function FeatureCard({ shot, feature, ...props }) {
  const calendar = shot === 'calendar';
  const surface = calendar ? 'bg-sage dark:bg-forest' : 'bg-linen dark:bg-umber';
  return html`<article class=${'flex flex-col overflow-hidden rounded-3xl ' + surface}>
    <div class="px-6 pb-6 pt-7 sm:px-10 sm:pb-7 sm:pt-10">
      <p class="mb-4 flex items-center gap-2 text-sm font-semibold">
        <${Icon} name=${calendar ? 'calendar-dots' : 'eye-slash'}/>${feature.label}</p>
      <h3 class="font-display text-card">${feature.title}</h3>
      <p class=${'mt-3 max-w-md leading-relaxed ' + muted}>${feature.body}</p>
    </div>
    <div class="mt-auto flex justify-center px-4 pb-6 pt-2 sm:pb-8">
      <div class="w-feature"><${Device} ...${props} shot=${shot}/></div>
    </div>
  </article>`;
}

function Home(props) {
  const { t, href, stores } = props;
  const c = t.home;
  return html`<main>
    <section class="relative isolate overflow-hidden bg-cinema text-ivory">
      <img aria-hidden="true" alt="" class="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-25"
        src=${href('assets/screens/severance-still.webp')} width="956" height="376"/>
      <div aria-hidden="true" class="absolute inset-0 -z-10 bg-gradient-to-r from-cinema via-cinema/90 to-cinema/20"></div>
      <div class=${frame + ' grid items-center lg:grid-cols-hero lg:gap-6'}>
        <div class="relative z-10 min-w-0 pb-3 pt-7 sm:pt-12 lg:py-16">
          <p class="mb-3 flex items-center gap-2 text-sm font-semibold tracking-wide text-mint sm:mb-5">
            <${Icon} name="film-slate"/>${c.category}</p>
          <h1 class="text-balance font-display text-hero lg:text-hero-wide">${c.title}<br/><em class="text-mint">${c.accent}</em></h1>
          <p class="mt-4 max-w-readable leading-relaxed text-fog sm:mt-5 sm:text-xl">${c.intro}</p>
          <${DownloadLinks} t=${t} stores=${stores}/>
          ${!stores.length && html`<p class="mt-4 text-sm text-fog">${c.availability}</p>`}
        </div>
        <${Showcase} ...${props}/>
      </div>
    </section>
    <section id="inside" class=${frame + ' scroll-mt-6 py-12 sm:py-16 lg:py-20'}>
      <div class="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 sm:mb-9">
        <h2 class="max-w-2xl font-display text-section">${c.inside}</h2>
        <p class=${'max-w-sm leading-relaxed ' + muted}>${c.insideIntro}</p>
      </div>
      <div class="grid gap-5 md:grid-cols-2 lg:gap-7">
        ${['calendar', 'episode'].map(shot => html`<${FeatureCard} ...${props} shot=${shot} feature=${c.features[shot]}/>`)}
      </div>
    </section>
    <section class=${frame + ' pb-12 sm:pb-20'}>
      <div class=${'grid items-baseline gap-4 border-t pt-8 sm:grid-cols-2 sm:gap-10 ' + rule}>
        <h2 class="flex items-center gap-3 font-display text-card"><${Icon} name="arrows-clockwise"/>${c.syncTitle}</h2>
        <p class=${'max-w-prose leading-relaxed ' + muted}>${c.syncBody}</p>
      </div>
    </section>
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
