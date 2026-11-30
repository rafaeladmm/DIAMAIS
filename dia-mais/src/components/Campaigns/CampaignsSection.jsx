import './CampaignsSection.css'

import CampaignCard from './CampaignCard'

function CampaignsSection() {

  // MOCK
  // depois virá da API

  const campaigns = [
    {
      id: 1,
      status: 'Em andamento',
      title: 'Campanha de Vacinação',
      description:
        'Vacinação disponível para grupos prioritários mediante encaminhamento.',
      date: 'Maio até Agosto de 2026',
    },

    {
      id: 2,
      status: 'Nova campanha',
      title: 'Prevenção e Diagnóstico',
      description:
        'Ações de conscientização e acompanhamento preventivo.',
      date: 'Junho de 2026',
    },

    {
      id: 3,
      status: 'Em breve',
      title: 'Mutirão de Atendimento',
      description:
        'Atendimento ampliado para exames e encaminhamentos específicos.',
      date: 'Setembro de 2026',
    },
  ]

  return (
    <section className="campaigns-page">

      {/* HERO */}

      <div className="campaigns-hero">

        <div className="campaigns-hero-overlay">

          <div className="campaigns-hero-content">

            <span className="campaign-badge">
              Campanhas Ativas
            </span>

            <h1>
              Cuidar da saúde também é
              <span> prevenção.</span>
            </h1>

            <p>
              Confira as campanhas e ações
              disponíveis atualmente no
              Hospital Dia.
            </p>

          </div>

        </div>

      </div>

      {/* CARDS DINÂMICOS */}

      <div className="campaigns-container">

        {campaigns.map((campaign) => (
          <CampaignCard
            key={campaign.id}
            campaign={campaign}
          />
        ))}

      </div>

      {/* INFO */}

      <div className="campaign-info">

        <div className="campaign-info-box">

          <h3>
            Informações importantes
          </h3>

          <p>
            Algumas campanhas podem exigir
            encaminhamento médico ou documentação.
            Consulte a recepção antes do atendimento.
          </p>

        </div>

      </div>

    </section>
  )
}

export default CampaignsSection