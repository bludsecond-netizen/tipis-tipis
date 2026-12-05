/**
 * Per-route SEO metadata. Pure data — no DOM, no import.meta — so it is shared by
 * the browser (useSeo updates <head> on navigation) and by vite.config.ts
 * (writes a static HTML file per route so link previews work without JavaScript).
 *
 * When you add a route to App.tsx, add it here too.
 */

import { brand, loc, stories, ui, type Lang, type Localized } from './brand'
import { supportUi } from './support'

export type RouteMeta = {
  title: string
  description: string
  /** path of the share image, relative to the site root */
  image: string
  /** keep out of search results and the sitemap */
  noindex?: boolean
}

const DEFAULT_IMAGE = '/img/cathedral.jpg'

const homeDescription: Localized = {
  en: 'EREMOIR is an independent fragrance house in pre-launch: an archive of places, memories and the traces they leave.',
  id: 'EREMOIR adalah rumah parfum independen dalam tahap pra-peluncuran: arsip tentang tempat, ingatan, dan jejak yang mereka tinggalkan.',
}

const titled = (name: string) => `${name} — ${brand.name}`

/** Static routes that get their own HTML file and a sitemap entry. */
export function staticRoutes(): string[] {
  return [
    '/',
    '/collection',
    '/archive',
    ...stories.map((story) => `/archive/${story.slug}`),
    '/house',
    '/contact',
    '/faq',
    '/shipping',
    '/terms',
  ]
}

export function routeMeta(path: string, lang: Lang): RouteMeta {
  const t = (value: Localized) => loc(value, lang)
  const base = { image: DEFAULT_IMAGE }

  switch (path) {
    case '/':
      return { ...base, title: `${brand.name} — ${t(brand.tagline)}`, description: t(homeDescription) }
    case '/collection':
      return { ...base, title: titled(t(brand.collection)), description: t(ui.collectionLead) }
    case '/archive':
      return { ...base, title: titled(t(ui.navArchive)), description: t(ui.archiveLead) }
    case '/house':
      return { ...base, title: titled(t(ui.navHouse)), description: t(ui.houseLead), image: '/img/house.jpg' }
    case '/contact':
      return { ...base, title: titled(t(ui.navContact)), description: t(supportUi.contactLead) }
    case '/faq':
      return { ...base, title: titled(t(supportUi.navFaq)), description: t(supportUi.faqLead) }
    case '/shipping':
      return { ...base, title: titled(t(supportUi.navShipping)), description: t(supportUi.shippingLead) }
    case '/terms':
      return { ...base, title: titled(t(supportUi.navTerms)), description: t(supportUi.termsLead) }
    case '/cart':
      return { ...base, title: titled(t(ui.cartTitle)), description: t(ui.cartBody), noindex: true }
  }

  if (path.startsWith('/archive/')) {
    const story = stories.find((item) => `/archive/${item.slug}` === path)
    if (story) {
      return {
        title: titled(t(story.title)),
        description: `${t(story.excerpt)} ${t(story.place)}`,
        image: story.image,
      }
    }
  }

  return { ...base, title: `404 — ${brand.name}`, description: t(ui.notFoundBody), noindex: true }
}

/** Absolute URL for a site path, or null when the public site URL is unknown. */
export function absoluteUrl(siteUrl: string | null | undefined, path: string): string | null {
  if (!siteUrl) return null
  return `${siteUrl.replace(/\/+$/, '')}${path === '/' ? '/' : path}`
}
