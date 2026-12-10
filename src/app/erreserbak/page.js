'use client'

import { useState } from 'react'
const orduak = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']
const okupatuak = ['11:00', '12:00', '14:00', '19:00'] // de prueba

export default function Erreserbak() {
   const [kirola, setKirola] = useState('')
  const [data, setData] = useState('')
  const [ordua, setOrdua] = useState('')
  return (
  <div>
    <section className="py-4">
        <div className="container">
          <h1 className="display-6 fw-bold">Erreserbak</h1>
        </div>
      </section>

      <section className="py-3">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-5 order-2 order-lg-1">
              <label className="form-label">Kirola</label>
              <select className="form-select mb-3" value={kirola} onChange={(e) => setKirola(e.target.value)}>
                <option value="">Aukeratu kirol bat</option>
                <option value="tennis">Tennis</option>
              </select>

              <label className="form-label">Data</label>
              <input type="date" className="form-control" value={data} onChange={(e) => setData(e.target.value)} />
            </div>

            <div className="col-lg-7 order-1 order-lg-2">
              <div className="card kontaktu-txartela p-3 p-md-4">
                <div className="card-body">
                  <h2 className="h4 fw-bold mb-4">Orduak</h2>

                  {kirola && data ? (
                    <div className="d-flex flex-wrap gap-2">
                      {orduak.map((h) => {
                        const okupatuta = okupatuak.includes(h)
                        return (
                          <button
                            key={h}
                            disabled={okupatuta}
                            onClick={() => setOrdua(h)}
                            className={
                              okupatuta
                                ? 'btn btn-secondary text-decoration-line-through'
                                : ordua === h
                                ? 'btn btn-primary'
                                : 'btn btn-outline-primary'
                            }
                          >
                            {h}
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-secondary mb-0">Aukeratu kirola eta data.</p>
                  )}

                  {ordua && <p className="mt-4 mb-0">Aukeratua: {kirola}, {data}, {ordua}</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  </div>
  
)
}
