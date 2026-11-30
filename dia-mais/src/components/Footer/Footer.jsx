import './Footer.css'
import logo from '../../assets/images/logo-dia-plus-branca.png'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-wave"></div>

      <div className="container footer-content">

        <p>
          © 2026 Hospital Dia. Todos os direitos reservados.
        </p>

        <img src={logo} alt="" />

      </div>

    </footer>
  )
}

export default Footer