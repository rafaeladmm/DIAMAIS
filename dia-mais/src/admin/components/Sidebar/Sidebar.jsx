import './Sidebar.css'

import { Link } from 'react-router-dom'

import logo from '../../../assets/images/logo-dia-plus-branca.png'

import {
  FiGrid,
  FiUsers,
  FiClipboard,
  FiLogOut,
  FiBell
} from 'react-icons/fi'

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">

        <img
          src={logo}
          alt="Hospital Dia+"
          className="sidebar-logo-img"
        />


      </div>

      <nav>

        <Link to="/admin">
          <FiGrid />
          Dashboard
        </Link>

        <Link to="/admin/campaigns">
          <FiBell />
          Campanhas
        </Link>

        <Link to="/admin/patients">
          <FiUsers />
          Pacientes
        </Link>

        <Link to="/admin/medical-records">
          <FiClipboard />
          Prontuários
        </Link>

      </nav>

      <button className="logout-btn">

        <FiLogOut />

        Sair

      </button>

    </aside>
  )
}

export default Sidebar