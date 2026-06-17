import Hero from './components/Hero.jsx'
import ActivitiesCard from './components/ActivitiesCard.jsx'
import DateCard from './components/DateCard.jsx'
import PlaceCard from './components/PlaceCard.jsx'
import ConfirmationForm from './components/ConfirmationForm.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <Hero />
      <section className="event-info" aria-label="Detalles del cumpleaños">
        <DateCard />
        <PlaceCard />
        <ActivitiesCard />
      </section>
      <ConfirmationForm />
      <Footer />
    </>
  )
}
