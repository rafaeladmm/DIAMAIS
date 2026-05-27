import './AttendancePage.css'

import {
  FiFileText,
  FiClipboard,
  FiMapPin,
  FiAlertCircle,
  FiPhone,
} from 'react-icons/fi'

function AttendancePage() {
  return (
    <section className="attendance-page">

      {/* HERO */}

      <div className="attendance-hero">

        <div className="attendance-hero-content">

          <span className="attendance-badge">
            Atendimento
          </span>

          <h1>
            Saiba como realizar
            seu <span>atendimento.</span>
          </h1>

          <p>
            Veja o passo a passo para
            acessar os serviços do
            Hospital Dia com segurança
            e acolhimento.
          </p>

        </div>

      </div>

      {/* PASSO A PASSO */}

      <div className="attendance-container">

        <div className="attendance-header">

          <span className="section-tag">
            Como ser atendido
          </span>

          <h2>
            Veja o passo a passo para realizar
            seu atendimento no Hospital Dia.
          </h2>

        </div>

        <div className="steps-grid">

          {/* PASSO 1 */}

          <div className="step-card">

            <div className="step-number">
              1
            </div>

            <div className="step-icon">
              <FiFileText />
            </div>

            <h3>
              Procure atendimento médico
            </h3>

            <p>
              O primeiro passo é procurar
              uma unidade de saúde ou
              profissional de saúde.
            </p>

          </div>

          {/* PASSO 2 */}

          <div className="step-card">

            <div className="step-number">
              2
            </div>

            <div className="step-icon">
              <FiClipboard />
            </div>

            <h3>
              Receba o encaminhamento
            </h3>

            <p>
              Após avaliação, o profissional
              emitirá o encaminhamento
              para o Hospital Dia.
            </p>

          </div>

          {/* PASSO 3 */}

          <div className="step-card">

            <div className="step-number">
              3
            </div>

            <div className="step-icon">
              <FiMapPin />
            </div>

            <h3>
              Vá até o Hospital Dia
            </h3>

            <p>
              Com o encaminhamento em mãos,
              dirija-se ao Hospital Dia
              no endereço informado.
            </p>

          </div>

        </div>

      </div>

      {/* ALERTA */}

      <div className="warning-section">

        <div className="warning-box">

          <div className="warning-icon">
            <FiAlertCircle />
          </div>

          <div>

            <h3>
              Atenção
            </h3>

            <p>
              O atendimento é realizado
              somente com encaminhamento.
              Não é necessário agendamento prévio.
            </p>

          </div>

        </div>

      </div>

      {/* CONTATO */}

      <div className="attendance-contact">

        <div className="attendance-contact-content">

          <span className="section-tag">
            Ainda tem dúvida?
          </span>

          <h2>
            Entre em contato
            com a gente!
          </h2>

          <p>
            Nossa equipe está preparada
            para ajudar você com informações
            e orientações sobre o atendimento.
          </p>

          <button>
            <FiPhone />
            Fale conosco
          </button>

        </div>

      </div>

    </section>
  )
}

export default AttendancePage