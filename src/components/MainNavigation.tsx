import { navigation, type PageId } from '../navigation'
import Icon from './Icon'

export default function MainNavigation({ activePage }: { activePage: PageId }) {
  return (
    <nav className="wrap navigation" aria-label="Головна навігація">
      {navigation.map(({ id, href, label, icon }) => (
        <a key={id} href={href} aria-current={activePage === id ? 'page' : undefined}>
          <span className="nav-icon"><Icon path={icon} /></span>
          {label}
        </a>
      ))}
    </nav>
  )
}
