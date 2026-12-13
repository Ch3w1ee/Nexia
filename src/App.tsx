import { useEffect, useRef, useSyncExternalStore } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { pageTitle, readPage, subscribeToPage, type PageId } from './navigation'
import HomePage from './pages/HomePage'
import MaterialsPage from './pages/MaterialsPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'
import SectionPage from './pages/SectionPage'
import LoginPage from './pages/LoginPage'
import QuestsPage from './pages/QuestsPage'
import ProfilePage from './pages/ProfilePage'
import { getDemoProfile } from './profile/profileData'
import { useQuestStatuses } from './learning/useQuestStatuses'
import './learning/learning.css'

const pages = {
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
  const { statuses, advanceQuest } = useQuestStatuses()
  const profile = getDemoProfile(statuses)

  function renderPage() {
    switch (activePage) {
      case 'home': return <HomePage statuses={statuses} profile={profile} />
      case 'quests': return <QuestsPage statuses={statuses} onAdvance={advanceQuest} />
      case 'profile': return <ProfilePage profile={profile} />
      case 'rating':
      case 'shop': return <SectionPage section={activePage} title={title} />
      default: {
        const Page = pages[activePage]
        return <Page />
      }
    }
  }

  useEffect(() => {
    document.title = `${title} · Nexia`
    if (previousPage.current !== activePage) {
      main.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
      previousPage.current = activePage
    }
  }, [activePage, title])

  const contentClasses: Partial<Record<PageId, string>> = {
    login: 'login-content',
    profile: 'profile-content',
    quests: 'quests-content',
  }
  const contentClass = contentClasses[activePage] ?? ''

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
      <main ref={main} id="content" className={`wrap content ${contentClass}`} tabIndex={-1}>
        {renderPage()}
      </main>
      {activePage !== 'login' && <Footer activePage={activePage} />}
    </div>
  )
}
