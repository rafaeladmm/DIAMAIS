import './AboutPage.css'

import {
  FiHeart,
  FiShield,
  FiUsers,
  FiActivity,
} from 'react-icons/fi'

function AboutPage() {
  return (
    <section className="about-page">

      {/* HERO */}

      <div className="about-hero">

        <div className="about-hero-content">

          <span className="about-badge">
            Sobre o Hospital Dia
          </span>

          <h1>
            Humanização,
            cuidado e
            <span> acolhimento.</span>
          </h1>

          <p>
            O Dia+ oferece um atendimento
            especializado e humanizado,
            promovendo qualidade de vida
            e suporte contínuo aos pacientes.
          </p>

        </div>

      </div>

      {/* INSTITUCIONAL */}

      <div className="about-container">

        <div className="about-text">

          <span className="section-tag">
            Nossa missão
          </span>

          <h2>
            Atendimento especializado
            com foco no bem-estar
            do paciente.
          </h2>

          <p>
            O Hospital Dia atua oferecendo
            acompanhamento clínico,
            acolhimento e tratamento
            especializado para pacientes,
            proporcionando mais conforto,
            segurança e qualidade no cuidado.
          </p>

          <p>
            Nosso objetivo é garantir
            atendimento humanizado,
            promovendo saúde, dignidade
            e suporte contínuo durante
            todas as etapas do tratamento.
          </p>

        </div>

        <div className="about-cards">

          <div className="about-card">

            <FiHeart />

            <h3>
              Atendimento Humanizado
            </h3>

            <p>
              Cuidado acolhedor e próximo
              para pacientes e familiares.
            </p>

          </div>

          <div className="about-card">

            <FiShield />

            <h3>
              Segurança e Estrutura
            </h3>

            <p>
              Ambiente preparado para
              acompanhamento especializado.
            </p>

          </div>

          <div className="about-card">

            <FiUsers />

            <h3>
              Equipe Multidisciplinar
            </h3>

            <p>
              Profissionais capacitados
              para oferecer suporte completo.
            </p>

          </div>

          <div className="about-card">

            <FiActivity />

            <h3>
              Diagnóstico e Tratamento
            </h3>

            <p>
              Monitoramento contínuo
              e tratamentos específicos.
            </p>

          </div>

        </div>

      </div>

      {/* HISTÓRIA */}

      <div className="history-section">

        <div className="history-container">

          <div className="history-content">

            <span className="section-tag">
              Nossa história
            </span>

            <h2>
              Um modelo de cuidado
              que valoriza a vida
              e o convívio familiar.
            </h2>

            <p>
              O Hospital Dia é um serviço
              especializado voltado para
              pacientes portadores de HIV/AIDS,
              oferecendo internação parcial
              para tratamento de enfermidades
              oportunistas e acompanhamento clínico.
            </p>

            <p>
              Diferente da internação
              convencional, o paciente
              permanece apenas algumas horas
              na unidade, podendo continuar
              suas atividades diárias e manter
              o convívio familiar durante
              o tratamento.
            </p>

            <p>
              A unidade atua no diagnóstico
              e tratamento de doenças como
              pneumonia, tuberculose,
              sífilis, toxoplasmose e outras
              intercorrências relacionadas
              ao HIV/AIDS, além de realizar
              exames e transfusões com suporte
              completo da estrutura hospitalar.
            </p>

          </div>

          <div className="history-highlight">

            <div className="highlight-box">

              <h3>
                Atendimento mais humano
              </h3>

              <p>
                Um modelo que reduz impactos
                da internação tradicional e
                promove qualidade de vida.
              </p>

            </div>

            <div className="highlight-box">

              <h3>
                Estrutura especializada
              </h3>

              <p>
                Apoio clínico, exames e
                acompanhamento contínuo
                com equipe preparada.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default AboutPage