import type { PageId } from '../navigation'

export default function Header({ activePage }: { activePage: PageId }) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="wordmark" href="#/" aria-label="Nexia — головна">Nexia</a>
        {activePage === 'login'
          ? <a className="header-link" href="#/">На головну</a>
          : <nav className="header-links" aria-label="Додаткові посилання">
            <a className="header-link" href="#/about">Про Nexia</a>
            <a className="header-link" href="#/login">Увійти</a>
          </nav>}
      </div>
    </header>
  )
}
