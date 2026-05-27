import {
  FiCalendar,
  FiArrowRight,
  FiShield,
} from 'react-icons/fi'

function CampaignCard({ campaign }) {

  return (
    <div className="campaign-card">

      <div className="campaign-status">
        {campaign.status}
      </div>

      <div className="campaign-icon">
        <FiShield />
      </div>

      <h2>{campaign.title}</h2>

      <p>{campaign.description}</p>

      <div className="campaign-date">
        <FiCalendar />
        {campaign.date}
      </div>

      <button>
        Saiba mais
        <FiArrowRight />
      </button>

    </div>
  )
}

export default CampaignCard