import './Services.css'

import {
  FiActivity,
  FiClipboard,
} from 'react-icons/fi'

import { TbTestPipe } from 'react-icons/tb'

function Services() {
  return (
    <section className="services">

      <div className="container">

        <h2>Serviços oferecidos</h2>

        <div className="services-grid">

          <div className="service-item">
            <TbTestPipe />
            <div>
              <h3>Coleta de Exames</h3>
              <p>Exames laboratoriais para acompanhamento da saúde.</p>
            </div>
          </div>

          <div className="service-item">
            <FiActivity />
            <div>
              <h3>Acompanhamento</h3>
              <p>Acompanhamento contínuo e humanizado.</p>
            </div>
          </div>

          <div className="service-item">
            <FiClipboard />
            <div>
              <h3>Outros serviços</h3>
              <p>Orientações e suporte ao paciente.</p>
            </div>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Services