'use client'

import { useState } from 'react'
import { api } from '@/lib/api'

const hasierakoak = {
  izena: '',
  abizena: '',
  jaiotzeData: '',
  emaila: '',
  emailaKonfirmatu: '',
  pasahitza: '',
}

const EMAIL_EREDUA = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function balidatu(datuak) {
  const erroreak = {}
  const izena = datuak.izena.trim()
  const abizena = datuak.abizena.trim()
  const emaila = datuak.emaila.trim()
  const emailaKonfirmatu = datuak.emailaKonfirmatu.trim()
  const pasahitza = datuak.pasahitza

  if (!izena) erroreak.izena = 'Idatzi zure izena.'
  else if (izena.length < 2) erroreak.izena = 'Izenak gutxienez 2 karaktere izan behar ditu.'

  if (!abizena) erroreak.abizena = 'Idatzi zure abizena.'
  else if (abizena.length < 2) erroreak.abizena = 'Abizenak gutxienez 2 karaktere izan behar ditu.'

  if (!datuak.jaiotzeData) {
    erroreak.jaiotzeData = 'Aukeratu zure jaiotze-data.'
  } else if (new Date(datuak.jaiotzeData) > new Date()) {
    erroreak.jaiotzeData = 'Jaiotze-data ezin da gaurkoa baino beranduagokoa izan.'
  }

  if (!emaila) {
    erroreak.emaila = 'Idatzi zure posta elektronikoa.'
  } else if (!EMAIL_EREDUA.test(emaila)) {
    erroreak.emaila = 'Posta elektronikoak ez du formatu egokia (adibidez: izena@adibidea.eus).'
  }

  if (!emailaKonfirmatu) {
    erroreak.emailaKonfirmatu = 'Berretsi zure posta elektronikoa.'
  } else if (!EMAIL_EREDUA.test(emailaKonfirmatu)) {
    erroreak.emailaKonfirmatu = 'Posta elektronikoak ez du formatu egokia.'
  } else if (emaila.toLowerCase() !== emailaKonfirmatu.toLowerCase()) {
    erroreak.emailaKonfirmatu = 'Posta elektronikoak ez datoz bat.'
  }

  if (!pasahitza) {
    erroreak.pasahitza = 'Idatzi pasahitza.'
  } else {
    const faltaDirenak = []
    if (pasahitza.length < 8) faltaDirenak.push('8 karaktere')
    if (!/[A-Z]/.test(pasahitza)) faltaDirenak.push('maiuskula bat')
    if (!/[a-z]/.test(pasahitza)) faltaDirenak.push('minuskula bat')
    if (!/[0-9]/.test(pasahitza)) faltaDirenak.push('zenbaki bat')
    if (!/[^A-Za-z0-9]/.test(pasahitza)) faltaDirenak.push('karaktere berezi bat')

    if (faltaDirenak.length > 0) {
      erroreak.pasahitza = `Pasahitzak gutxienez ${faltaDirenak.join(', ')} izan behar ditu.`
    }
  }

  return erroreak
}

export default function ErregistratuFormularioa() {
  const [datuak, setDatuak] = useState(hasierakoak)
  const [erroreak, setErroreak] = useState({})
  const [ukituak, setUkituak] = useState({})
  const [bidalita, setBidalita] = useState(false)
  const [bidaltzen, setBidaltzen] = useState(false)
  const [mezua, setMezua] = useState('')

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

  const bidali = async (e) => {
    e.preventDefault()
    const errore = balidatu(datuak)
    setErroreak(errore)
    setUkituak({
      izena: true,
      abizena: true,
      jaiotzeData: true,
      emaila: true,
      emailaKonfirmatu: true,
      pasahitza: true,
    })

    if (Object.keys(errore).length > 0) {
      document.getElementById(Object.keys(errore)[0])?.focus()
      return
    }

    setBidaltzen(true)
    setMezua('')
    try {
      await api('/erregistratu', { method: 'POST', body: JSON.stringify(datuak) })
      setBidalita(true)
      setDatuak(hasierakoak)
      setUkituak({})
    } catch (e) {
      setErroreak(Object.fromEntries(Object.entries(e.errors || {}).map(([k,v]) => [k, v[0]])))
      setMezua(e.message)
    } finally { setBidaltzen(false) }
  }

  const klasea = (eremua) =>
    `form-control ${ukituak[eremua] && erroreak[eremua] ? 'is-invalid' : ''} ${
      ukituak[eremua] && !erroreak[eremua] && datuak[eremua] ? 'is-valid' : ''
    }`

  return (
    <form onSubmit={bidali} noValidate aria-label="Erregistro formularioa">
      {mezua && <div className="alert alert-danger" role="alert">{mezua}</div>}
      {bidalita && (
        <div className="alert alert-success" role="status">
          Begiratu zure posta elektronikoa kontua berresteko.
        </div>
      )}

      <div className="mb-3">
        <label htmlFor="izena" className="form-label">
          Izena <span className="text-danger">*</span>
        </label>
        <input
          id="izena"
          name="izena"
          type="text"
          className={klasea('izena')}
          value={datuak.izena}
          onChange={aldatu}
          onBlur={irten}
          autoComplete="given-name"
          maxLength={100}
          aria-invalid={!!(ukituak.izena && erroreak.izena)}
          aria-describedby="izena-errorea"
        />
        <div id="izena-errorea" className="invalid-feedback">
          {erroreak.izena}
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="abizena" className="form-label">
          Abizena <span className="text-danger">*</span>
        </label>
        <input
          id="abizena"
          name="abizena"
          type="text"
          className={klasea('abizena')}
          value={datuak.abizena}
          onChange={aldatu}
          onBlur={irten}
          autoComplete="family-name"
          maxLength={100}
          aria-invalid={!!(ukituak.abizena && erroreak.abizena)}
          aria-describedby="abizena-errorea"
        />
        <div id="abizena-errorea" className="invalid-feedback">
          {erroreak.abizena}
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="jaiotzeData" className="form-label">
          Jaiotze-data <span className="text-danger">*</span>
        </label>
        <input
          id="jaiotzeData"
          name="jaiotzeData"
          type="date"
          className={klasea('jaiotzeData')}
          value={datuak.jaiotzeData}
          onChange={aldatu}
          onBlur={irten}
          autoComplete="bday"
          aria-invalid={!!(ukituak.jaiotzeData && erroreak.jaiotzeData)}
          aria-describedby="jaiotzeData-errorea"
        />
        <div id="jaiotzeData-errorea" className="invalid-feedback">
          {erroreak.jaiotzeData}
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="emaila" className="form-label">
          Posta elektronikoa <span className="text-danger">*</span>
        </label>
        <input
          id="emaila"
          name="emaila"
          type="email"
          className={klasea('emaila')}
          value={datuak.emaila}
          onChange={aldatu}
          onBlur={irten}
          autoComplete="email"
          maxLength={150}
          aria-invalid={!!(ukituak.emaila && erroreak.emaila)}
          aria-describedby="emaila-errorea"
        />
        <div id="emaila-errorea" className="invalid-feedback">
          {erroreak.emaila}
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="emailaKonfirmatu" className="form-label">
          Posta elektronikoa berretsi <span className="text-danger">*</span>
        </label>
        <input
          id="emailaKonfirmatu"
          name="emailaKonfirmatu"
          type="email"
          className={klasea('emailaKonfirmatu')}
          value={datuak.emailaKonfirmatu}
          onChange={aldatu}
          onBlur={irten}
          autoComplete="email"
          maxLength={150}
          aria-invalid={!!(ukituak.emailaKonfirmatu && erroreak.emailaKonfirmatu)}
          aria-describedby="emailaKonfirmatu-errorea"
        />
        <div id="emailaKonfirmatu-errorea" className="invalid-feedback">
          {erroreak.emailaKonfirmatu}
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="pasahitza" className="form-label">
          Pasahitza <span className="text-danger">*</span>
        </label>
        <input
          id="pasahitza"
          name="pasahitza"
          type="password"
          className={klasea('pasahitza')}
          value={datuak.pasahitza}
          onChange={aldatu}
          onBlur={irten}
          autoComplete="new-password"
          aria-invalid={!!(ukituak.pasahitza && erroreak.pasahitza)}
          aria-describedby="pasahitza-errorea pasahitza-laguntza"
        />
        <div id="pasahitza-errorea" className="invalid-feedback">
          {erroreak.pasahitza}
        </div>
        <div id="pasahitza-laguntza" className="form-text">
          Gutxienez 8 karaktere, maiuskula bat, minuskula bat, zenbaki bat eta karaktere berezi bat.
        </div>
      </div>

      <p className="small text-secondary mb-3">
        <span className="text-danger">*</span> Derrigorrezko eremuak
      </p>

      <button type="submit" disabled={bidaltzen} className="btn btn-primary btn-lg w-100">
        Erregistratu
      </button>
    </form>
  )
}