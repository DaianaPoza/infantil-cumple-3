import './InfoCards.css'

export default function DateCard() {
  return (
    <article className="info-card info-card--date" aria-label="Fecha del cumpleaños">
      <div className="info-card__icon" aria-hidden="true">
        <span className="calendar-icon">
          <span />
        </span>
      </div>

      <p className="info-card__eyebrow">Sábado</p>
      <p className="info-card__day">14</p>
      <p className="info-card__month">Noviembre</p>

      <div className="info-card__pill">
        <span className="clock-icon" aria-hidden="true" />
        <span>16:00 hs</span>
      </div>
    </article>
  )
}
