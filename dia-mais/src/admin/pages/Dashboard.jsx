import './Dashboard.css'

import AdminLayout from '../layouts/AdminLayout'

import {
  FiUsers,
  FiClipboard,
  FiBell,
  FiActivity,
  FiCalendar
} from 'react-icons/fi'

function Dashboard() {
  return (
    <AdminLayout>

      <section className="dashboard">

        <div className="dashboard-banner">

          <div>

            <span className="dashboard-badge">
              Painel Administrativo
            </span>

            <h1>
              Bem-vindo ao Dia+
            </h1>

            <p>
              Gerencie campanhas, pacientes e prontuários
              de forma rápida e segura.
            </p>

          </div>

          <div className="dashboard-date">

            <FiCalendar />

            <span>
              Maio 2026
            </span>

          </div>

        </div>

        <div className="stats-grid">

          <div className="stat-card">

            <div className="stat-icon">
              <FiUsers />
            </div>

            <div>
              <h3>Pacientes</h3>
              <span>245</span>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon">
              <FiBell />
            </div>

            <div>
              <h3>Campanhas Ativas</h3>
              <span>12</span>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon">
              <FiClipboard />
            </div>

            <div>
              <h3>Prontuários</h3>
              <span>245</span>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon">
              <FiActivity />
            </div>

            <div>
              <h3>Atendimentos</h3>
              <span>43</span>
            </div>

          </div>

        </div>

        <div className="dashboard-bottom">

          <div className="dashboard-card">

            <h2>
              Campanhas em Destaque
            </h2>

            <ul>

              <li>
                Vacinação contra Influenza
              </li>

              <li>
                Prevenção ISTs
              </li>

              <li>
                Testagem Rápida HIV
              </li>

            </ul>

          </div>

          <div className="dashboard-card">

            <h2>
              Pacientes Recentes
            </h2>

            <ul>

              <li>Maria Silva</li>
              <li>Carlos Souza</li>
              <li>João Oliveira</li>

            </ul>

          </div>

        </div>

      </section>

    </AdminLayout>
  )
}

export default Dashboard