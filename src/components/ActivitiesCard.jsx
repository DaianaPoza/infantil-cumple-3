import './InfoCards.css'

const activities = [
  { icon: '🏆', label: 'Juegos' },
  { icon: '⚽', label: 'Actividades' },
  { icon: '🥤', label: 'Merienda' },
  { icon: '🎁', label: 'Sorpresas' },
]

export default function ActivitiesCard() {
  return (
    <article className="info-card info-card--activities" aria-label="Actividades del cumpleaños">
      <div className="info-card__icon" aria-hidden="true">
        <span className="ball-icon">
          <span />
        </span>
      </div>

      <p className="info-card__eyebrow info-card__eyebrow--blue">Habrá</p>

      <ul className="activities-list">
        {activities.map((activity) => (
          <li key={activity.label}>
            <span aria-hidden="true">{activity.icon}</span>
            <span>{activity.label}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}
