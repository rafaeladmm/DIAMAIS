import { useState } from 'react'
import './Patients.css'

import AdminLayout from '../layouts/AdminLayout'

function Patients() {

  const [patients, setPatients] = useState([
    {
      id: 1,
      name: 'Maria Silva',
      diagnosis: 'Monitoramento HIV',
      doctor: 'Dr. João Silva',
      status: 'Ativo'
    }
  ])

  const [formData, setFormData] = useState({
    name: '',
    cpf: '',
    susCard: '',
    birthDate: '',
    phone: '',
    email: '',
    address: '',

    diagnosis: '',
    doctor: '',
    referralDate: '',
    originUnit: '',

    allergies: '',
    medications: '',
    observations: '',

    status: 'Ativo'
  })

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newPatient = {
      id: Date.now(),
      ...formData
    }

    setPatients([
      ...patients,
      newPatient
    ])

    setFormData({
      name: '',
      cpf: '',
      susCard: '',
      birthDate: '',
      phone: '',
      email: '',
      address: '',

      diagnosis: '',
      doctor: '',
      referralDate: '',
      originUnit: '',

      allergies: '',
      medications: '',
      observations: '',

      status: 'Ativo'
    })
  }

  return (
    <AdminLayout>

      <section className="patients-page">

        <div className="page-header">

          <h1>Prontuário do Paciente</h1>

          <p>
            Cadastre pacientes e crie seus prontuários clínicos.
          </p>

        </div>

        <div className="patient-form-card">

          <form onSubmit={handleSubmit}>

            <div className="form-section">

              <h2>Dados Pessoais</h2>

              <div className="form-grid">

                <input
                  type="text"
                  name="name"
                  placeholder="Nome Completo"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="cpf"
                  placeholder="CPF"
                  value={formData.cpf}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="susCard"
                  placeholder="Cartão SUS"
                  value={formData.susCard}
                  onChange={handleChange}
                />

                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Telefone"
                  value={formData.phone}
                  onChange={handleChange}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="E-mail"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>

              <input
                type="text"
                name="address"
                placeholder="Endereço Completo"
                value={formData.address}
                onChange={handleChange}
              />

            </div>

            <div className="form-section">

              <h2>Dados Clínicos</h2>

              <div className="form-grid">

                <input
                  type="text"
                  name="diagnosis"
                  placeholder="Diagnóstico Principal"
                  value={formData.diagnosis}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="doctor"
                  placeholder="Médico Responsável"
                  value={formData.doctor}
                  onChange={handleChange}
                />

                <input
                  type="date"
                  name="referralDate"
                  value={formData.referralDate}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="originUnit"
                  placeholder="Unidade de Origem"
                  value={formData.originUnit}
                  onChange={handleChange}
                />

              </div>

            </div>

            <div className="form-section">

              <h2>Observações Médicas</h2>

              <textarea
                name="allergies"
                placeholder="Alergias"
                value={formData.allergies}
                onChange={handleChange}
              />

              <textarea
                name="medications"
                placeholder="Medicamentos em uso"
                value={formData.medications}
                onChange={handleChange}
              />

              <textarea
                name="observations"
                placeholder="Observações Gerais"
                value={formData.observations}
                onChange={handleChange}
              />

            </div>

            <button
              type="submit"
              className="create-record-btn"
            >
              Criar Prontuário
            </button>

          </form>

        </div>

        <div className="patients-table-card">

          <h2>Prontuários Cadastrados</h2>

          <table>

            <thead>

              <tr>
                <th>Paciente</th>
                <th>Diagnóstico</th>
                <th>Médico</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {patients.map(patient => (

                <tr key={patient.id}>

                  <td>{patient.name}</td>

                  <td>{patient.diagnosis}</td>

                  <td>{patient.doctor}</td>

                  <td>
                    <span className="status-badge">
                      {patient.status}
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

    </AdminLayout>
  )
}

export default Patients