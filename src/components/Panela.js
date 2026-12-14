'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { api } from '@/lib/api'

export function Txartela({ izenburua, balioa, testua }) {
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className="card h-100 shadow-sm border-0">
        <div className="card-body p-4">
          <h2 className="h6 text-secondary">{izenburua}</h2>
          <p className="h3 fw-bold text-success">{balioa}</p>
          {testua && <p className="small text-secondary mb-0">{testua}</p>}
        </div>
      </div>
    </div>
  )
}

const estekak = {
  arrunta: [['/instalazioak', 'Instalazioak'], ['/jarduerak', 'Jarduerak'], ['/erreserbak', 'Erreserbak']],
  bazkide: [['/harpidetzak', 'Harpidetzak'], ['/erreserbak', 'Erreserbak']],
  begirale: [['/jarduerak', 'Jarduerak'], ['/instalazioak', 'Instalazioak']],
  harrera: [['/erregistratu', 'Erregistratu'], ['/erreserbak', 'Erreserbak']],
  admin: [['/salmentak', 'Salmentak'], ['/datubase', 'Datu-basea'], ['/erreserbak-admin', 'Erreserbak']]
}

export default function Panela({ rola, izenburua = 'Aginte-koadroa', children }) {
  const [datuak, setDatuak] = useState(null)
  const [errorea, setErrorea] = useState(null)
  useEffect(() => {
    let aktibo = true
    api('/panela/' + rola).then(data => { if (aktibo) setDatuak(data) })
      .catch(e => { if (aktibo) setErrorea(e.status || 500) })
    return () => { aktibo = false }
  }, [rola])

  if (errorea) return <section className="container py-5"><div className="alert alert-warning" role="alert">
    {errorea === 401 ? 'Saioa hasi behar duzu.' : errorea === 403 ? 'Ez duzu orri honetara sartzeko baimenik.' : 'Ezin izan dira datuak kargatu.'}
    {' '}<Link href="/saioa-hasi">Saioa hasi</Link>
  </div></section>
  if (!datuak) return <section className="container py-5" role="status">Datuak kargatzen...</section>

  return (
    <section className="container py-5">
      <div className="mb-4">
        <h1 className="fw-bold">{izenburua}</h1>
        <p className="lead">Ongi etorri, {datuak.izena}!</p>
      </div>
      {children || <>
        <div className="row g-3 mb-5">
          <Txartela izenburua="Erabiltzaile mota" balioa={datuak.rola} />
          <Txartela izenburua="Posta elektronikoa" balioa={datuak.posta_berretsita ? 'Berretsita' : 'Berretsi gabe'} />
          {rola === 'admin' && <>
            <Txartela izenburua="Erabiltzaileak" balioa={datuak.erabiltzaileak} />
            <Txartela izenburua="Kontu berretsiak" balioa={datuak.berretsitakoak} />
          </>}
          <Txartela izenburua="Erreserbak" balioa={datuak.erreserbak} testua={["admin", "harrera"].includes(rola) ? "Berretsitako erreserbak guztira" : "Nire erreserba berretsiak"} />
          <Txartela izenburua="Instalazioak" balioa={datuak.instalazioak} testua="Instalazio aktiboak" />
          <Txartela izenburua="Jarduerak" balioa={datuak.jarduerak} testua="Datozen jarduerak" />
          <Txartela izenburua="Okupazioa" balioa={datuak.okupazioa == null ? "—" : datuak.okupazioa + "%"} testua="Une honetan erreserbatuta dauden instalazio aktiboen ehunekoa" />
        </div>
        <h2 className="h4 mb-3">Sarbide azkarrak</h2>
        <div className="d-flex flex-wrap gap-3">
          {estekak[rola]?.map(([bidea, testua]) => <Link key={bidea} className="btn btn-outline-primary" href={bidea}>{testua}</Link>)}
        </div>
      </>}
    </section>
  )
}
