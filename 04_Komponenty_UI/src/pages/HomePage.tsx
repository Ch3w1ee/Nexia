import ActionButton from '../components/ActionButton'
import InfoBlock from '../components/InfoBlock'
import TaskCard from '../components/TaskCard'

export default function HomePage() {
  return (
    <>
      <h1>Головна</h1>
      <p className="intro">Твій навчальний простір у Nexia.</p>
      <div className="home-grid">
        <InfoBlock title="Твій навчальний прогрес">
          <p>Досвід з’явиться після виконання завдань.</p>
          <div className="progress-track" aria-hidden="true" />
        </InfoBlock>
        <InfoBlock title="Швидкий доступ">
          <div className="actions">
            <ActionButton href="#/quests">Квести</ActionButton>
            <ActionButton href="#/profile" variant="secondary">Профіль</ActionButton>
          </div>
        </InfoBlock>
      </div>
      <div className="component-sample">
        <h2>Приклад завдання</h2>
        <TaskCard title="Виконати практичну роботу" context="Інформатика" status="ready" xp={150}>
          <ActionButton href="#/quests" variant="secondary">До квестів</ActionButton>
        </TaskCard>
      </div>
    </>
  )
}
