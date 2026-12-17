'use client'
import { useState } from 'react'

const gaiak = ['Iradokizuna', 'Erreserba', 'Jarduera', 'Beste bat']

export default function Formulario() {
  const [bidalita, setBidalita] = useState(false)
  const [gaia, setGaia] = useState(gaiak[0])

  const bidali = (e) => {
    e.preventDefault()
    const datuak = Object.fromEntries(new FormData(e.target))
    if (datuak.gaia === 'Beste bat') {
      datuak.gaia = datuak.besteGaia
    }
    delete datuak.besteGaia
    console.log(datuak) // aquí iría el fetch a tu API
    setBidalita(true)
  }

  const berriaIdatzi = () => {
    setGaia(gaiak[0])
    setBidalita(false)
  }

  return (
    <section
      id="formularioa"
      style={{ scrollMarginTop: '80px' }}
      className="py-5 formulario-berdea"
    >
      <div className="container">
        <div className="row g-0 shadow-lg rounded-0 overflow-hidden">
          <div className="col-lg-5 text-white p-4 p-lg-5 d-flex flex-column justify-content-center panel-berdea">
            <h2 className="display-6 fw-bold mb-3">Idatzi iezaguzu</h2>
            <p className="mb-4">
              Galdera bat, iradokizun bat edo erreserba bat? Erantzungo dizugu ahal bezain azkar.
            </p>
            <p className="mb-1 fw-bold">Ordutegia</p>
            <p className="mb-0">Astelehenetik ostiralera: 7:30-22:00</p>
          </div>

          <div className="col-lg-7 bg-white p-4 p-lg-5">
            {bidalita ? (
              <div className="text-center py-5">
                <div
                  className="rounded-0 text-white d-flex align-items-center justify-content-center mx-auto mb-3 fs-2 ikono-berdea"
                  style={{ width: 64, height: 64 }}
                >
                  ✓
                </div>
                <h3 className="h4 fw-bold">Mezua bidali da!</h3>
                <p className="text-secondary">
                  Eskerrik asko, laster jarriko gara zurekin harremanetan.
                </p>
                <button
                  className="btn btn-berdea rounded-0 px-4"
                  onClick={berriaIdatzi}
                >
                  Beste mezu bat
                </button>
              </div>
            ) : (
              <form onSubmit={bidali}>
                <p className="text-uppercase small text-secondary fw-semibold mb-2">
                  Zertarako idazten duzu?
                </p>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {gaiak.map((g, i) => (
                    <div key={g}>
                      <input
                        type="radio"
                        className="btn-check"
                        name="gaia"
                        id={`gaia-${i}`}
                        value={g}
                        checked={gaia === g}
                        onChange={() => setGaia(g)}
                      />
                      <label
                        className="btn btn-outline-berdea rounded-0 px-3"
                        htmlFor={`gaia-${i}`}
                      >
                        {g}
                      </label>
                    </div>
                  ))}
                </div>

                {gaia === 'Beste bat' && (
                  <div className="form-floating mb-3">
                    <input
                      className="form-control rounded-0"
                      id="besteGaia"
                      name="besteGaia"
                      placeholder="Idatzi gaia"
                      required
                      autoFocus
                    />
                    <label htmlFor="besteGaia">Idatzi gaia</label>
                  </div>
                )}

                <div className="row g-3 mt-1">
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        className="form-control rounded-0"
                        id="izena"
                        name="izena"
                        placeholder="Izena"
                        required
                      />
                      <label htmlFor="izena">Izena</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating">
                      <input
                        className="form-control rounded-0"
                        type="email"
                        id="emaila"
                        name="emaila"
                        placeholder="Emaila"
                        required
                      />
                      <label htmlFor="emaila">Emaila</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating">
                      <textarea
                        className="form-control rounded-0"
                        id="mezua"
                        name="mezua"
                        placeholder="Zure mezua"
                        style={{ height: 120 }}
                        required
                      />
                      <label htmlFor="mezua">Zure mezua</label>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-berdea btn-lg rounded-0 px-5 mt-4"
                >
                  Bidali <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}