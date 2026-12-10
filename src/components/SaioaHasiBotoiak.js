'use client'

import { useRouter } from 'next/navigation'

export default function SaioaHasiBotoiak() {
  const router = useRouter()

  const aukeratuRola = (rola) => {
    localStorage.setItem('rola', rola)
    window.dispatchEvent(new Event('rolaAldatu'))
    router.push(`/${rola}`)
  }

  const rolak = [
    { id: 'admin', izena: 'Admin' },
    { id: 'harrera', izena: 'Harrera' },
    { id: 'begirale', izena: 'Begirale' },
    { id: 'bazkide', izena: 'Bazkide' },
  ]

  return (
    <div className="container py-5">
      <h1 className="mb-2">Saioa hasi</h1>
      <p className="text-muted mb-4">
        Aukeratu zein erabiltzaile motarekin sartu nahi duzun:
      </p>

      <div className="row g-3">
        {rolak.map((rol) => (
          <div className="col-12 col-sm-6 col-md-3" key={rol.id}>
            <button
              type="button"
              onClick={() => aukeratuRola(rol.id)}
              className="btn btn-outline-primary w-100 py-4 fs-5 fw-semibold"
            >
              {rol.izena}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}