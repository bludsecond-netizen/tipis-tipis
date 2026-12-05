import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { brand } from './src/lib/brand'
import { absoluteUrl, routeMeta, staticRoutes } from './src/lib/seo'

const SEO_BLOCK = /<!-- seo:start[\s\S]*?<!-- seo:end -->/

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** <head> tags for one route. Static copy is English, matching <html lang="en">. */
function headFor(path: string, siteUrl: string | null) {
  const meta = routeMeta(path, 'en')
  const url = absoluteUrl(siteUrl, path)
  const image = absoluteUrl(siteUrl, meta.image) ?? meta.image
  const tags = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : '',
    url && !meta.noindex ? `<link rel="canonical" href="${escapeAttr(url)}" />` : '',
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escapeAttr(brand.name)}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:image" content="${escapeAttr(image)}" />`,
    url ? `<meta property="og:url" content="${escapeAttr(url)}" />` : '',
    '<meta property="og:locale" content="en_US" />',
    '<meta property="og:locale:alternate" content="id_ID" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(image)}" />`,
  ]
  return `<!-- seo:start -->\n    ${tags.filter(Boolean).join('\n    ')}\n    <!-- seo:end -->`
}

/**
 * SEO without a server:
 * - fills the <head> of index.html from src/lib/seo.ts;
 * - writes dist/<route>/index.html for every static route, so crawlers and
 *   link previews (WhatsApp, Instagram, Facebook — which do not run JS) see the
 *   right title, description and image for each page;
 * - writes robots.txt, and sitemap.xml when VITE_SITE_URL is set (a sitemap
 *   needs absolute URLs, so it is skipped rather than guessed).
 */
function seoPages(siteUrl: string | null): Plugin {
  let outDir = 'dist'
  return {
    name: 'eremoir-seo-pages',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    transformIndexHtml(html) {
      return html.replace(SEO_BLOCK, headFor('/', siteUrl))
    },
    closeBundle() {
      const shell = readFileSync(join(outDir, 'index.html'), 'utf8')
      const routes = staticRoutes()
      for (const path of routes) {
        if (path === '/') continue
        const dir = join(outDir, path)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), shell.replace(SEO_BLOCK, headFor(path, siteUrl)))
      }
      writeFileSync(join(outDir, '404.html'), shell.replace(SEO_BLOCK, headFor('/404', siteUrl)))

      const sitemap = absoluteUrl(siteUrl, '/sitemap.xml')
      writeFileSync(
        join(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\nDisallow: /cart\n${sitemap ? `\nSitemap: ${sitemap}\n` : ''}`,
      )
      if (siteUrl) {
        const urls = routes
          .map((path) => `  <url><loc>${escapeAttr(absoluteUrl(siteUrl, path)!)}</loc></url>`)
          .join('\n')
        writeFileSync(
          join(outDir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        )
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = env.VITE_SITE_URL?.trim() || null

  return {
    plugins: [react(), seoPages(siteUrl)],
    server: {
      // Empty array lets Vite merge __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS at runtime.
      // No preview hostname is committed to the repository.
      allowedHosts: [],
    },
    build: {
      // three.js (~530 kB) is its own chunk and is only fetched when the 3D bottle
      // on the home page scrolls near the viewport (Bottle3D lazy-loads it; reduced
      // motion never loads it). It is not part of the initial page load, so the
      // default 500 kB warning does not describe a real problem here.
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks: { three: ['three'] },
        },
      },
    },
  }
})
