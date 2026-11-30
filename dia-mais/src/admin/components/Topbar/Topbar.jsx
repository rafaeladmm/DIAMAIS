import './Topbar.css'

function Topbar() {
  return (
    <header className="topbar">

      <div>

        <h2>
          Hospital Dia+
        </h2>

        <span>
          Sistema de Gestão
        </span>

      </div>

      <div className="admin-user">

        <div className="avatar">
          A
        </div>

        <div>

          <strong>
            Administrador
          </strong>

          <p>
            Online
          </p>

        </div>

      </div>

    </header>
  )
}

export default Topbar