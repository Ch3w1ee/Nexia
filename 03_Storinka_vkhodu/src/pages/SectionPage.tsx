const messages = {
  quests: 'У цьому розділі з’являться навчальні завдання.',
  rating: 'У цьому розділі з’явиться рейтинг учасників.',
  shop: 'У цьому розділі з’являться винагороди.',
  profile: 'У цьому розділі з’являться твій прогрес і досягнення.',
} as const

export default function SectionPage({ section, title }: { section: keyof typeof messages; title: string }) {
  return (
    <>
      <h1>{title}</h1>
      <div className="panel section-panel"><p>{messages[section]}</p></div>
    </>
  )
}
