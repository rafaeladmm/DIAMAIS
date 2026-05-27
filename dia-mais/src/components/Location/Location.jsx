import './Location.css'

import {
  FiMapPin,
  FiPhone,
  FiClock,
} from 'react-icons/fi'

function Location() {
  return (
    <section className="location-section">

      <div className="location-container">

        {/* TEXTO */}

        <div className="location-content">

          <span className="location-badge">
            Nossa localização
          </span>

          <h2>
            Estamos prontos para
            <span> atender você.</span>
          </h2>

          <p>
            Encontre facilmente nossa unidade
            e venha receber atendimento com
            conforto, segurança e acolhimento.
          </p>

          <div className="location-info">

            <div className="location-item">

              <FiMapPin />

              <div>
                <strong>Endereço</strong>

                <span>
                  R. Prof. Dr. Araújo, 538 - Pelotas/RS
                </span>
              </div>

            </div>

            <div className="location-item">

              <FiPhone />

              <div>
                <strong>Telefone</strong>

                <span>(53) 99999-9999</span>
              </div>

            </div>

            <div className="location-item">

              <FiClock />

              <div>
                <strong>Atendimento</strong>

                <span>
                  Segunda à Sexta • 07h às 18h
                </span>
              </div>

            </div>

          </div>

          <a
            href="https://maps.google.com/?q=R.%20Prof.%20Dr.%20Ara%C3%BAjo,%20538,%20Pelotas%20RS"
            target="_blank"
            rel="noreferrer"
          >

            <button>
              Como chegar
            </button>

          </a>

        </div>

        {/* MAPA */}

        <div className="location-map">

          <iframe
            src="https://maps.google.com/maps?q=R.%20Prof.%20Dr.%20Ara%C3%BAjo,%20538,%20Pelotas%20RS&t=&z=15&ie=UTF8&iwloc=&output=embed"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa"
          ></iframe>

        </div>

      </div>

    </section>
  )
}

export default Location