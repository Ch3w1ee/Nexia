import { useEffect, useRef, useSyncExternalStore } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { pageTitle, readPage, subscribeToPage } from './navigation'
import HomePage from './pages/HomePage'
import MaterialsPage from './pages/MaterialsPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'
import SectionPage from './pages/SectionPage'
import LoginPage from './pages/LoginPage'

const pages = {
  home: HomePage,
  login: LoginPage,
  materials: MaterialsPage,
  about: AboutPage,
  missing: NotFoundPage,
}

export default function App() {
  const activePage = useSyncExternalStore(subscribeToPage, readPage)
  const main = useRef<HTMLElement>(null)
  const previousPage = useRef(activePage)
  const title = pageTitle(activePage)
  const section = activePage === 'quests' || activePage === 'rating' || activePage === 'shop' || activePage === 'profile'
  const Page = section ? null : pages[activePage]

  useEffect(() => {
    document.title = `${title} · Nexia`
    if (previousPage.current !== activePage) {
      main.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
      previousPage.current = activePage
    }
  }, [activePage, title])

  return (
    <div className="app">
      <button
        className="skip action"
        type="button"
        onClick={() => main.current?.focus()}
      >
        Перейти до вмісту
      </button>
      <Header activePage={activePage} />
      <main ref={main} id="content" className={activePage === 'login' ? 'wrap content login-content' : 'wrap content'} tabIndex={-1}>
        {Page ? <Page /> : section && <SectionPage section={activePage} title={title} />}
      </main>
      {activePage !== 'login' && <Footer activePage={activePage} />}
    </div>
  )
}
