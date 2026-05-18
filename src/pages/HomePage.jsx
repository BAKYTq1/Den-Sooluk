import HeroSection from '../components/sections/Hero/HeroSection'
import AboutSection from '../components/sections/About/AboutSection'
import ServicesSection from '../components/sections/Services/ServicesSection'
import DoctorsSection from '../components/sections/Doctors/DoctorsSection'
import ReviewsSection from '../components/sections/Reviews/ReviewsSection'
import ContactSection from '../components/sections/Contact/ContactSection'

function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <DoctorsSection />
      <ReviewsSection />
      <ContactSection />
    </>
  )
}

export default HomePage