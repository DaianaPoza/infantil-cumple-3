import riverStadiumImage from '../assets/river-stadium.png'
import { useState } from 'react'
import './ConfirmationForm.css'

export default function ConfirmationForm() {
  const [isConfirmed, setIsConfirmed] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setIsConfirmed(true)
  }

  return (
    <section className="rsvp-section" aria-labelledby="rsvp-title">
      <div className="rsvp-section__media" aria-hidden="true">
        <img src={riverStadiumImage} alt="" />
      </div>

      <form className="rsvp-card" onSubmit={handleSubmit}>
        <div className="rsvp-card__header">
          <span className="rsvp-card__icon" aria-hidden="true">
            <span />
          </span>
          <h2 id="rsvp-title">¿Nos acompañás?</h2>
        </div>

        <label className="rsvp-card__field">
          <span>Nombre</span>
          <input type="text" name="nombre" placeholder="Tu nombre" autoComplete="given-name" />
        </label>

        <label className="rsvp-card__field">
          <span>Apellido</span>
          <input type="text" name="apellido" placeholder="Tu apellido" autoComplete="family-name" />
        </label>

        <label className="rsvp-card__field">
          <span>Cantidad de invitados</span>
          <select name="invitados" defaultValue="">
            <option value="" disabled>
              Seleccionar
            </option>
            <option value="1">1 invitado</option>
            <option value="2">2 invitados</option>
            <option value="3">3 invitados</option>
            <option value="4">4 invitados</option>
            <option value="5">5 invitados</option>
          </select>
        </label>

        <button className="rsvp-card__button" type="submit">
          <span aria-hidden="true">✓</span>
          <span>Confirmar asistencia</span>
        </button>

        {isConfirmed && (
          <p className="rsvp-card__success" role="status">
            ¡Muchas gracias por confirmar tu asistencia!
          </p>
        )}
      </form>
    </section>
  )
}
