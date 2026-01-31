import { useState } from 'react'
import Home from './Home'
import About from './About'
import Journey from './Journey'
import Skills from './Skills'
import Services from './Services'
import Contact from './Contact'

const LandingPage = () => {
  const [selectedService, setSelectedService] = useState('')

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleServiceClick = (serviceTitle) => {
    setSelectedService(serviceTitle)
    scrollToContact()
  }

  const handleBoostClick = () => {
    setSelectedService('')
    scrollToContact()
  }

  const handleJourneyClick = () => {
    setSelectedService('')
    scrollToContact()
  }

  return (
    <>
      <Home id="home" />
      <About id="about" />
      <Journey
        id="journey"
        onBoostClick={handleBoostClick}
        onJourneyClick={handleJourneyClick}
      />
      <Skills id="skills" />
      <Services id="services" onServiceClick={handleServiceClick} />
      <Contact id="contact" prefilledService={selectedService} />
    </>
  )
}

export default LandingPage
