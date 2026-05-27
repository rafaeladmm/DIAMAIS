import './Header.css'

import logo from '../../assets/images/logo-dia-plus.png'

import { FiPhone } from 'react-icons/fi'

import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="header">

      <div className="header-content">

        <Link to="/">
          <img
            src={logo}
            alt="Dia+"
            className="logo"
          />
        </Link>

        <nav>

          <ul className="nav-links">

            <li>
              <Link to="/">Início</Link>
            </li>

            <li>
              <Link to="/sobre">
                Sobre
              </Link>
            </li>

            <li>
              <Link to="/atendimento">
                Atendimento
              </Link>
            </li>

            <li>
              <Link to="/campanhas">
                Campanhas
              </Link>
            </li>

          </ul>

        </nav>

        <Link to="/contato">

          <button className="contact-btn">
            <FiPhone />
            Contato
          </button>

        </Link>

      </div>

    </header>
  )
}

export default Header