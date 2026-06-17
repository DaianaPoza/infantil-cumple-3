import ballImage from '../assets/river-ball.png'
import brushImage from '../assets/river-brush.png'
import playerImage from '../assets/river-player.png'
import './Hero.css'

export default function Hero() {
  return (
    <section className="arg-hero" aria-labelledby="birthday-title">
      <div className="arg-hero__paint arg-hero__paint--one" aria-hidden="true" />
      <div className="arg-hero__paint arg-hero__paint--two" aria-hidden="true" />
      <img className="arg-hero__brush" src={brushImage} alt="" aria-hidden="true" />

      <img className="arg-hero__player" src={playerImage} alt="" aria-hidden="true" />

      <div className="arg-hero__content">
        <p className="arg-hero__ribbon">Estás invitado/a a mi cumple</p>

        <h1 id="birthday-title" className="arg-hero__title">
          Juan
        </h1>

        <div className="arg-hero__underline" aria-hidden="true">
          <span />
          <strong>10</strong>
          <span />
        </div>

        <p className="arg-hero__text">
          Te espero para festejar juntos
          <br />
          una tarde llena de <strong>fútbol, juegos y diversión.</strong>
        </p>
      </div>

      <img className="arg-hero__ball" src={ballImage} alt="" aria-hidden="true" />

      <div className="arg-hero__confetti" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </section>
  )
}
