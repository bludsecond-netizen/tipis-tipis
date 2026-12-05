import { useEffect } from 'react'
import type { Lang } from './brand'
import { absoluteUrl, routeMeta, type RouteMeta } from './seo'

const SITE_URL = import.meta.env.VITE_SITE_URL?.trim() || null

function setMeta(attr: 'name' | 'property', key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (content === null) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function setCanonical(href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!href) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
}

/** Keeps <title>, description, Open Graph, canonical and robots in step with the route. */
export function useSeo(path: string, lang: Lang): RouteMeta {
  const meta = routeMeta(path, lang)

  useEffect(() => {
    const url = absoluteUrl(SITE_URL, path)
    const image = absoluteUrl(SITE_URL, meta.image) ?? meta.image
    document.title = meta.title
    setMeta('name', 'description', meta.description)
    setMeta('name', 'robots', meta.noindex ? 'noindex' : null)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:locale', lang === 'id' ? 'id_ID' : 'en_US')
    setMeta('name', 'twitter:title', meta.title)
    setMeta('name', 'twitter:description', meta.description)
    setMeta('name', 'twitter:image', image)
    setCanonical(meta.noindex ? null : url)
  }, [path, lang, meta.title, meta.description, meta.image, meta.noindex])

  return meta
}
