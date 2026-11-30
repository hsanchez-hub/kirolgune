'use client'

import { useState } from 'react'

const hasierakoak = { izena: '', emaila: '', gaia: '', mezua: '' }
const EMAIL_EREDUA = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MEZU_MAX = 1000

function balidatu(datuak) {
  const erroreak = {}
  const izena = datuak.izena.trim()
  const emaila = datuak.emaila.trim()
  const mezua = datuak.mezua.trim()

  if (!izena) erroreak.izena = 'Idatzi zure izena.'
  else if (izena.length < 2) erroreak.izena = 'Izenak gutxienez 2 karaktere izan behar ditu.'

  if (!emaila) erroreak.emaila = 'Idatzi zure posta elektronikoa.'
  else if (!EMAIL_EREDUA.test(emaila)) erroreak.emaila = 'Posta elektronikoak ez du formatu egokia (adibidez: izena@adibidea.eus).'

  if (!mezua) erroreak.mezua = 'Idatzi zure mezua.'
  else if (mezua.length < 10) erroreak.mezua = 'Mezuak gutxienez 10 karaktere izan behar ditu.'
  else if (mezua.length > MEZU_MAX) erroreak.mezua = `Mezuak gehienez ${MEZU_MAX} karaktere izan ditzake.`

  return erroreak
}

export default function KontaktuFormularioa() {
  const [datuak, setDatuak] = useState(hasierakoak)
  const [erroreak, setErroreak] = useState({})
  const [ukituak, setUkituak] = useState({})
  const [bidalita, setBidalita] = useState(false)

  const aldatu = (e) => {
    const { name, value } = e.target
    const berriak = { ...datuak, [name]: value }
    setDatuak(berriak)
    setBidalita(false)
    if (ukituak[name]) setErroreak(balidatu(berriak))
  }

  const irten = (e) => {
    setUkituak({ ...ukituak, [e.target.name]: true })
    setErroreak(balidatu(datuak))
  }

  const bidali = (e) => {
    e.preventDefault()
    const errore = balidatu(datuak)
    setErroreak(errore)
    setUkituak({ izena: true, emaila: true, mezua: true })
    if (Object.keys(errore).length > 0) {
      document.getElementById(Object.keys(errore)[0])?.focus()
      return
    }
    // Hurrengo sprintetan Laravel-en APIra bidaliko da (POST /api/kontaktua)
    setBidalita(true)
    setDatuak(hasierakoak)
    setUkituak({})
  }

  const klasea = (eremua) =>
    `form-control ${ukituak[eremua] && erroreak[eremua] ? 'is-invalid' : ''} ${ukituak[eremua] && !erroreak[eremua] && datuak[eremua] ? 'is-valid' : ''}`

  return (
    <form onSubmit={bidali} noValidate aria-label="Kontaktu formularioa">
      {bidalita && (
        <div className="alert alert-success" role="status">
          Eskerrik asko! Zure mezua jaso dugu eta laster erantzungo dizugu.
        </div>
      )}

      <div className="mb-3">
        <label htmlFor="izena" className="form-label">Izena <span className="text-danger">*</span></label>
        <input id="izena" name="izena" type="text" className={klasea('izena')} value={datuak.izena}
          onChange={aldatu} onBlur={irten} autoComplete="name" maxLength={100}
          aria-invalid={!!(ukituak.izena && erroreak.izena)} aria-describedby="izena-errorea" />
        <div id="izena-errorea" className="invalid-feedback">{erroreak.izena}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="emaila" className="form-label">Posta elektronikoa <span className="text-danger">*</span></label>
        <input id="emaila" name="emaila" type="email" className={klasea('emaila')} value={datuak.emaila}
          onChange={aldatu} onBlur={irten} autoComplete="email" maxLength={150}
          aria-invalid={!!(ukituak.emaila && erroreak.emaila)} aria-describedby="emaila-errorea" />
        <div id="emaila-errorea" className="invalid-feedback">{erroreak.emaila}</div>
      </div>

      <div className="mb-3">
        <label htmlFor="gaia" className="form-label">Gaia</label>
        <select id="gaia" name="gaia" className="form-select" value={datuak.gaia} onChange={aldatu}>
          <option value="">Aukeratu gai bat (aukerakoa)</option>
          <option value="erreserbak">Erreserbak</option>
          <option value="jarduerak">Jarduerak</option>
          <option value="bazkidetza">Bazkidetza</option>
          <option value="beste">Beste bat</option>
        </select>
      </div>

      <div className="mb-3">
        <label htmlFor="mezua" className="form-label">Mezua <span className="text-danger">*</span></label>
        <textarea id="mezua" name="mezua" rows={5} className={klasea('mezua')} value={datuak.mezua}
          onChange={aldatu} onBlur={irten} maxLength={MEZU_MAX}
          aria-invalid={!!(ukituak.mezua && erroreak.mezua)} aria-describedby="mezua-errorea mezua-kontagailua" />
        <div id="mezua-errorea" className="invalid-feedback">{erroreak.mezua}</div>
        <div id="mezua-kontagailua" className="form-text text-end">{datuak.mezua.length} / {MEZU_MAX}</div>
      </div>

      <p className="small text-secondary mb-3"><span className="text-danger">*</span> Derrigorrezko eremuak</p>

      <button type="submit" className="btn btn-primary btn-lg w-100">Mezua bidali</button>
    </form>
  )
}
