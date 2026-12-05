import type { PageId } from '../navigation'
import MainNavigation from './MainNavigation'

export default function Footer({ activePage }: { activePage: PageId }) {
  return (
    <footer className="site-footer">
      <MainNavigation activePage={activePage} />
    </footer>
  )
}
