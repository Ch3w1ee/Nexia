export const navigation = [
  { id: 'home', href: '#/', label: 'Головна', icon: 'M3 11l9-8 9 8v9H3z M9 20v-6h6v6' },
  { id: 'quests', href: '#/quests', label: 'Квести', icon: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5' },
  { id: 'rating', href: '#/rating', label: 'Рейтинг', icon: 'M4 20v-7h4v7z M10 20V4h4v16z M16 20V9h4v11z' },
  { id: 'shop', href: '#/shop', label: 'Магазин', icon: 'M4 9h16l-2-5H6z M5 9v11h14V9 M10 20v-6h4v6' },
  { id: 'profile', href: '#/profile', label: 'Профіль', icon: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2' },
] as const

const routes = [
  ...navigation,
  { id: 'login', href: '#/login', label: 'Вхід' },
  { id: 'materials', href: '#/materials', label: 'Матеріали' },
  { id: 'about', href: '#/about', label: 'Про Nexia' },
] as const

export type PageId = (typeof routes)[number]['id'] | 'missing'

export function pageTitle(id: PageId) {
  return routes.find((route) => route.id === id)?.label ?? 'Сторінку не знайдено'
}

export function readPage(): PageId {
  const address = window.location.hash || '#/login'
  return routes.find((page) => page.href === address)?.id ?? 'missing'
}

export function subscribeToPage(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}
