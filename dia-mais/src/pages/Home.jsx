import Hero from '../components/Hero/Hero'
import InfoCards from '../components/InfoCards/InfoCards'
import Services from '../components/Services/Services'
import AboutBanner from '../components/AboutBanner/AboutBanner'
import Location from '../components/Location/Location'

function Home() {
  return (
    <>
      <Hero />
      <InfoCards />
      <Services />
      <AboutBanner />
      <Location />
    </>
  )
}

export default Home