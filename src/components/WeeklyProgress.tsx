import InfoBlock from './InfoBlock'

const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд']

export default function WeeklyProgress({ className = '' }: { className?: string }) {
  return (
    <InfoBlock title="Тижневий прогрес" aside="4 із 7 днів" className={className}>
      <ul className="week-days" aria-label="Демонстраційна активність за тиждень">
        {days.map((day, index) => (
          <li key={day}>
            <span className={index < 4 ? 'day-dot day-active' : 'day-dot'} aria-hidden="true">{index < 4 && '✓'}</span>
            <span>{day}</span>
            <span className="visually-hidden">{index < 4 ? ', день з активністю' : ', день без активності'}</span>
          </li>
        ))}
      </ul>
      <p>4 активні дні з 7. Продовжуй свій ритм навчання.</p>
    </InfoBlock>
  )
}
