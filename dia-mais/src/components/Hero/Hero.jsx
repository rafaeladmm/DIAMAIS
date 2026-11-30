import './Hero.css'

import heroImage from '../../assets/images/hero-image.png'
import shadowImage from '../../assets/images/hero-shadow.png'

import { FiArrowRight } from 'react-icons/fi'

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${heroImage})`
      }}
    >

      <div className="hero-shadow">
        <img
          src={shadowImage}
          alt=""
        />
      </div>

      <div className="hero-overlay">

        <div className="hero-content">

          <div className="hero-text">

            <h1>
              Informação que <span>Conecta.</span>
            </h1>

            <h1>
              Cuidado que <span>Orienta.</span>
            </h1>

            <button>
              Como ser atendido
              <FiArrowRight />
            </button>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero