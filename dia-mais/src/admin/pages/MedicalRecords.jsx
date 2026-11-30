import { useState } from 'react'
import './MedicalRecords.css'

import AdminLayout from '../layouts/AdminLayout'

function MedicalRecords() {

  const [selectedPatient, setSelectedPatient] = useState(null)

  const patients = [
    {
      id: 1,
      name: 'Maria Silva',
      cpf: '000.000.000-00',
      susCard: '123456789',
      phone: '(53) 99999-9999',
      diagnosis: 'Monitoramento HIV',
      doctor: 'Dr. João Silva',
      allergies: 'Nenhuma',
      medications: 'TARV',
      observations: 'Paciente em acompanhamento.',
      status: 'Ativo'
    },

    {
      id: 2,
      name: 'Carlos Souza',
      cpf: '111.111.111-11',
      susCard: '987654321',
      phone: '(53) 98888-8888',
      diagnosis: 'Tuberculose',
      doctor: 'Dra. Ana',
      allergies: 'Penicilina',
      medications: 'Isoniazida',
      observations: 'Boa evolução clínica.',
      status: 'Ativo'
    }
  ]

  return (
    <AdminLayout>

      <section className="records-page">

        <div className="page-header">

          <h1>Prontuários</h1>

          <p>
            Consulte os prontuários dos pacientes.
          </p>

        </div>

        <input
          className="search-input"
          placeholder="Pesquisar paciente..."
        />

        <div className="records-grid">

          {patients.map(patient => (

            <div
              className="record-card"
              key={patient.id}
            >

              <h3>{patient.name}</h3>

              <p>{patient.diagnosis}</p>

              <span className="record-status">
                {patient.status}
              </span>

              <button
                onClick={() => setSelectedPatient(patient)}
              >
                Visualizar Prontuário
              </button>

            </div>

          ))}

        </div>

        {selectedPatient && (

          <div
            className="modal-overlay"
            onClick={() => setSelectedPatient(null)}
          >

            <div
              className="medical-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="modal-header">

                <h2>Prontuário do Paciente</h2>

                <button
                  onClick={() => setSelectedPatient(null)}
                >
                  ✕
                </button>

              </div>

              <div className="record-info">

                <div>
                  <strong>Nome</strong>
                  <p>{selectedPatient.name}</p>
                </div>

                <div>
                  <strong>CPF</strong>
                  <p>{selectedPatient.cpf}</p>
                </div>

                <div>
                  <strong>Cartão SUS</strong>
                  <p>{selectedPatient.susCard}</p>
                </div>

                <div>
                  <strong>Telefone</strong>
                  <p>{selectedPatient.phone}</p>
                </div>

                <div>
                  <strong>Diagnóstico</strong>
                  <p>{selectedPatient.diagnosis}</p>
                </div>

                <div>
                  <strong>Médico Responsável</strong>
                  <p>{selectedPatient.doctor}</p>
                </div>

                <div>
                  <strong>Alergias</strong>
                  <p>{selectedPatient.allergies}</p>
                </div>

                <div>
                  <strong>Medicamentos</strong>
                  <p>{selectedPatient.medications}</p>
                </div>

                <div>
                  <strong>Observações</strong>
                  <p>{selectedPatient.observations}</p>
                </div>

                <div>
                  <strong>Status</strong>
                  <p>{selectedPatient.status}</p>
                </div>

              </div>

            </div>

          </div>

        )}

      </section>

    </AdminLayout>
  )
}

export default MedicalRecords