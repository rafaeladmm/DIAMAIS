import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Atendimento from './pages/Atendimento'
import Campanhas from './pages/Campanhas'
import Contato from './pages/Contato'

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/sobre"
          element={<Sobre />}
        />

        <Route
          path="/atendimento"
          element={<Atendimento />}
        />

        <Route
          path="/campanhas"
          element={<Campanhas />}
        />

        <Route
          path="/contato"
          element={<Contato />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  )
}

export default App