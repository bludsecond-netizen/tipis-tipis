import { useEffect, type ReactNode } from 'react'
import CathedralBackdrop from './components/CathedralBackdrop'
import Dust from './components/Dust'
import EntryVeil from './components/EntryVeil'
import Footer from './components/Footer'
import Header from './components/Header'
import { useI18n } from './lib/i18n'
import { scrollToHash, useRouter } from './lib/router'
import { useSeo } from './lib/useSeo'
import Archive from './pages/Archive'
import Cart from './pages/Cart'
import Collection from './pages/Collection'
import Contact from './pages/Contact'
import Faq from './pages/Faq'
import Home from './pages/Home'
import House from './pages/House'
import NotFound from './pages/NotFound'
import Shipping from './pages/Shipping'
import Story from './pages/Story'
import Terms from './pages/Terms'

export default function App() {
  const { path } = useRouter()
  const { lang } = useI18n()

  useEffect(() => {
    // Land on "#section" links (e.g. /shipping#returns) once the page has rendered.
    if (window.location.hash && scrollToHash(window.location.hash)) return
    window.scrollTo(0, 0)
  }, [path])

  let page: ReactNode

  if (path === '/') {
    page = <Home />
  } else if (path === '/collection') {
    page = <Collection />
  } else if (path === '/archive') {
    page = <Archive />
  } else if (path.startsWith('/archive/')) {
    page = <Story slug={path.slice('/archive/'.length)} />
  } else if (path === '/house') {
    page = <House />
  } else if (path === '/contact') {
    page = <Contact />
  } else if (path === '/faq') {
    page = <Faq />
  } else if (path === '/shipping') {
    page = <Shipping />
  } else if (path === '/terms') {
    page = <Terms />
  } else if (path === '/cart') {
    page = <Cart />
  } else {
    page = <NotFound />
  }

  useSeo(path, lang)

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
