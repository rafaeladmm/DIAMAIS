import './AboutBanner.css'
import { FiPlus } from 'react-icons/fi'

function AboutBanner() {
  return (
    <section className="about-banner">

      <div className="container">

        <div className="banner-box">

          <div className="icon-circle">
            <FiPlus />
          </div>

          <p>
            O Hospital Dia é um serviço voltado para coleta de exames
            e acompanhamento de pacientes com HIV, com atendimento
            organizado e encaminhamento prévio.
          </p>

        </div>

      </div>

    </section>
  )
}

export default AboutBanner