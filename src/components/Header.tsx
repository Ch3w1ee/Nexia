import type { PageId } from '../navigation'
import Icon from './Icon'

function Notifications() {
  return (
    <details className="notification-menu">
      <summary className="symbol-box" aria-label="Сповіщення">
        <Icon path="M18 8a6 6 0 0 0-12 0c0 8-3 8-3 9h18c0-1-3-1-3-9 M10 21h4" />
      </summary>
      <p>Нових сповіщень немає.</p>
    </details>
  )
}

export default function Header({ activePage }: { activePage: PageId }) {
  if (activePage === 'profile' || activePage === 'quests') {
    const isProfile = activePage === 'profile'
    return (
      <header className={isProfile ? 'profile-header' : 'quests-header'}>
        <div className="wrap header-inner">
          <div className="page-heading">
            <h1>{isProfile ? 'Мій профіль' : 'Квести'}</h1>
            <p>{isProfile ? 'Твої результати та досягнення.' : 'Твій шлях до нових знань.'}</p>
          </div>
          <Notifications />
        </div>
      </header>
    )
  }

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="wordmark" href="#/" aria-label="Nexia — головна">Nexia</a>
        {activePage === 'login'
          ? <a className="header-link" href="#/">На головну</a>
          : <div className="header-links">
            <nav className="header-links" aria-label="Додаткові посилання">
              <a className="header-link" href="#/about">Про Nexia</a>
              <a className="header-link" href="#/login">Увійти</a>
            </nav>
            <Notifications />
          </div>}
      </div>
    </header>
  )
}
