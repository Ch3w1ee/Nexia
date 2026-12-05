import { navigation, type PageId } from '../navigation'

export default function Footer({ activePage }: { activePage: PageId }) {
  return (
    <footer className="site-footer">
      <nav className="wrap navigation" aria-label="Головна навігація">
        {navigation.map((page) => (
          <a key={page.id} href={page.href} aria-current={activePage === page.id ? 'page' : undefined}>
            <span className="nav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={page.icon} />
              </svg>
            </span>
            {page.label}
          </a>
        ))}
      </nav>
    </footer>
  )
}
