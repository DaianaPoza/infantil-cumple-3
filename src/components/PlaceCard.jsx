import './InfoCards.css'

export default function PlaceCard() {
  return (
    <article className="info-card info-card--place" aria-label="Lugar del cumpleaños">
      <div className="info-card__icon" aria-hidden="true">
        <span className="pin-icon" />
      </div>

      <p className="info-card__eyebrow info-card__eyebrow--blue">Lugar</p>
      <h2 className="info-card__venue">Florida Party</h2>

      <a
        className="info-card__pill info-card__pill--link"
        href="https://www.google.com/maps/place/Florida+Party/@-38.691554,-62.270777,17z/data=!3m1!4b1!4m6!3m5!1s0x95edbb4bd17bac7d:0xa46c27f99205d98!8m2!3d-38.691554!4d-62.2682021!16s%2Fg%2F11f4qzlpbs?entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D"
        target="_blank"
        rel="noreferrer"
      >
        <span className="small-pin-icon" aria-hidden="true" />
        <span>Ver ubicación</span>
      </a>
    </article>
  )
}
