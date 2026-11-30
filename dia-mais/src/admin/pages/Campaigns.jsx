import { useState } from 'react'
import './Campaigns.css'

import AdminLayout from '../layouts/AdminLayout'

import {
  FiEdit2,
  FiXCircle,
  FiCalendar
} from 'react-icons/fi'

function Campaigns() {

  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      title: 'Campanha de Vacinação',
      description:
        'Vacinação contra gripe disponível para todos os pacientes.',
      status: 'Ativa',
      date: '05/05/2026'
    }
  ])

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Ativa'
  })

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newCampaign = {
      id: Date.now(),
      ...formData,
      date: new Date().toLocaleDateString('pt-BR')
    }

    setCampaigns([
      ...campaigns,
      newCampaign
    ])

    setFormData({
      title: '',
      description: '',
      status: 'Ativa'
    })
  }

  return (
    <AdminLayout>

      <section className="campaigns-page">

        <div className="page-header">

          <h1>Gestão de Campanhas</h1>

          <p>
            Cadastre, acompanhe e gerencie
            campanhas exibidas aos pacientes.
          </p>

        </div>

        <div className="campaign-stats">

          <div className="campaign-stat-card">
            <h3>Total</h3>
            <span>{campaigns.length}</span>
          </div>

          <div className="campaign-stat-card">
            <h3>Ativas</h3>
            <span>
              {
                campaigns.filter(
                  c => c.status === 'Ativa'
                ).length
              }
            </span>
          </div>

          <div className="campaign-stat-card">
            <h3>Encerradas</h3>
            <span>
              {
                campaigns.filter(
                  c => c.status === 'Encerrada'
                ).length
              }
            </span>
          </div>

        </div>

        <div className="campaign-form-card">

          <h2>Nova Campanha</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="title"
              placeholder="Título da campanha"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Descrição da campanha"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option>Ativa</option>
              <option>Encerrada</option>
            </select>

            <button type="submit">
              Cadastrar Campanha
            </button>

          </form>

        </div>

        <div className="campaigns-grid">

          {campaigns.map(campaign => (

            <div
              className="campaign-card"
              key={campaign.id}
            >

              <div className="campaign-header">

                <span
                  className={`status ${campaign.status}`}
                >
                  {campaign.status}
                </span>

                <div className="campaign-date">

                  <FiCalendar />

                  <span>
                    {campaign.date}
                  </span>

                </div>

              </div>

              <h3>{campaign.title}</h3>

              <p>{campaign.description}</p>

              <div className="campaign-actions">

                <button
                  className="edit-btn"
                >

                  <FiEdit2 />

                  Editar

                </button>

                <button
                  className="close-btn"
                >

                  <FiXCircle />

                  Encerrar

                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

    </AdminLayout>
  )
}

export default Campaigns