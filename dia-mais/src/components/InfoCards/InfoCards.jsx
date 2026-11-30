import './InfoCards.css'

import {
  FiMapPin,
  FiClock,
  FiPhone
} from 'react-icons/fi'

function InfoCards() {
  return (
    <section className="info-section">

      <div className="container">

        <h2>Informações Importantes</h2>

        <div className="cards">

          <div className="card">
            <FiMapPin />
            <h3>Endereço</h3>
            <p>Rua Exemplo, 221</p>
          </div>

          <div className="card">
            <FiClock />
            <h3>Horário</h3>
            <p>Segunda à Sexta</p>
            <p>07h às 19h</p>
          </div>

          <div className="card">
            <FiPhone />
            <h3>Telefone</h3>
            <p>(00) 0000-0000</p>
          </div>

        </div>

      </div>

    </section>
  )
}

export default InfoCards