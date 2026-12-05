export default function HomePage() {
  return (
    <>
      <h1>Головна</h1>
      <p className="intro">Твій навчальний простір у Nexia.</p>
      <div className="home-grid">
        <section className="panel" aria-labelledby="progress-heading">
          <h2 id="progress-heading">Твій навчальний прогрес</h2>
          <div className="progress-track" aria-hidden="true" />
          <p>Тут з’явиться твій досвід після виконання навчальних завдань.</p>
        </section>
        <section className="panel" aria-labelledby="access-heading">
          <h2 id="access-heading">Швидкий доступ</h2>
          <div className="actions">
            <a className="action" href="#/quests">Квести</a>
            <a className="action secondary" href="#/profile">Профіль</a>
          </div>
        </section>
      </div>
    </>
  )
}
