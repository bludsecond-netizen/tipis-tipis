import { useEffect, type ReactNode } from 'react'
import CathedralBackdrop from './components/CathedralBackdrop'
import Dust from './components/Dust'
import EntryVeil from './components/EntryVeil'
import Footer from './components/Footer'
import Header from './components/Header'
import { brand, stories } from './lib/brand'
import { cartCopy } from './lib/cart-copy'
import { useI18n } from './lib/i18n'
import { useRouter } from './lib/router'
import Archive from './pages/Archive'
import Cart from './pages/Cart'
import Collection from './pages/Collection'
import Contact from './pages/Contact'
import Home from './pages/Home'
import House from './pages/House'
import NotFound from './pages/NotFound'
import Story from './pages/Story'

export default function App() {
  const { path } = useRouter()
  const { t, tx } = useI18n()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [path])

  let page: ReactNode
  let title = `${brand.name} — ${tx(brand.tagline)}`

  if (path === '/') {
    page = <Home />
  } else if (path === '/collection') {
    page = <Collection />
    title = `${tx(brand.collection)} — ${brand.name}`
  } else if (path === '/archive') {
    page = <Archive />
    title = `${t('navArchive')} — ${brand.name}`
  } else if (path.startsWith('/archive/')) {
    const slug = path.slice('/archive/'.length).replace(/\/$/, '')
    const story = stories.find((item) => item.slug === slug)
    page = <Story slug={slug} />
    if (story) title = `${tx(story.title)} — ${brand.name}`
  } else if (path === '/house') {
    page = <House />
    title = `${t('navHouse')} — ${brand.name}`
  } else if (path === '/contact') {
    page = <Contact />
    title = `${t('navContact')} — ${brand.name}`
  } else if (path === '/cart') {
    page = <Cart />
    title = `${tx(cartCopy.title)} — ${brand.name}`
  } else {
    page = <NotFound />
    title = `404 — ${brand.name}`
  }

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <>
      <EntryVeil />
      <CathedralBackdrop />
      <Dust />
      <div className="grain" aria-hidden="true" />
      <Header />
      <main className="page" id="main" key={path} tabIndex={-1}>
        {page}
      </main>
      <Footer />
    </>
  )
}
