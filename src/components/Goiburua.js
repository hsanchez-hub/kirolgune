'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { api, tokena, saioaGarbitu } from '@/lib/api'

const estekak = [
  { bidea: '/', testua: 'Hasiera' },
  { bidea: '/instalazioak', testua: 'Instalazioak' },
  { bidea: '/jarduerak', testua: 'Jarduerak' },
  { bidea: '/erreserbak', testua: 'Erreserbak' },
  { bidea: '/kontaktua', testua: 'Kontaktua' },
]

// Menús desplegables según el rol elegido
const rolMenua = {
  arrunta: { izenburua: 'Erabiltzailea', estekak: [{ bidea: '/arrunta', testua: 'Panela' }] },
  admin: {
    izenburua: 'Admin',
    estekak: [
      { bidea: '/admin', testua: 'Panela' },
      { bidea: '/salmentak', testua: 'Salmentak' },
      { bidea: '/datubase', testua: 'Datu-basea' },
      { bidea: '/harpidetzak', testua: 'Harpidetzak' },
      { bidea: '/erreserbak-admin', testua: 'Erreserbak' },
    ],
  },
  harrera: {
    izenburua: 'Harrera',
    estekak: [
      { bidea: '/harrera', testua: 'Panela' },
      { bidea: '/erregistratu', testua: 'Erregistratu' },
      { bidea: '/erreserbak', testua: 'Erreserbak' },
    ],
  },
  begirale: {
    izenburua: 'Begirale',
    estekak: [
      { bidea: '/begirale', testua: 'Panela' },
      { bidea: '/jarduerak', testua: 'Jarduerak' },
      { bidea: '/instalazioak', testua: 'Instalazioak' },
    ],
  },
  bazkide: {
    izenburua: 'Bazkide',
    estekak: [
      { bidea: '/bazkide', testua: 'Panela' },
      { bidea: '/harpidetzak', testua: 'Harpidetzak' },
      { bidea: '/erreserbak', testua: 'Erreserbak' },
    ],
  },
}

export default function Goiburua() {
  const unekoa = usePathname()
  const [rola, setRola] = useState(null)

  // Leer el rol guardado al cargar y escuchar cambios desde SaioaHasiBotoiak
  useEffect(() => {
    const eguneratuRola = async () => {
      if (!tokena()) { setRola(null); return }
      try { const user = await api('/user'); setRola(user.rola) }
      catch { setRola(null) }
    }

    eguneratuRola()
    window.addEventListener('rolaAldatu', eguneratuRola)
    return () => window.removeEventListener('rolaAldatu', eguneratuRola)
  }, [])

  const saioaItxi = async (e) => {
    e.preventDefault()
    try { await api('/saioa-itxi', { method: 'POST' }) }
    catch (e) { if (e.status !== 401) { alert('Ezin izan da saioa itxi. Saiatu berriro.'); return } }
    saioaGarbitu()
    setRola(null)
    window.location.assign('/')
  }

  // Mugikorrean, orri batera joatean menua itxi
  useEffect(() => {
    document.getElementById('menu-nagusia')?.classList.remove('show')
    const botoia = document.querySelector('.goiburua .navbar-toggler')
    botoia?.classList.add('collapsed')
    botoia?.setAttribute('aria-expanded', 'false')
  }, [unekoa])

  const unekoMenua = rola ? rolMenua[rola] : null
  const rolAktibo = unekoMenua
    ? unekoMenua.estekak.some(({ bidea }) => bidea === unekoa)
    : false

  return (
    <header className="goiburua sticky-top">
      <nav className="navbar navbar-expand-lg py-2">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center gap-2" href="/">
            <Image src="/kirolgune-logoa.png" alt="" width={28} height={38} priority />
            KirolGune
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu-nagusia"
            aria-controls="menu-nagusia"
            aria-expanded="false"
            aria-label="Menua ireki"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menu-nagusia">
            <ul className="navbar-nav mx-auto mb-3 mb-lg-0 gap-lg-2">
              {estekak.map(({ bidea, testua }) => (
                <li className="nav-item" key={bidea}>
                  <Link
                    className={`nav-link px-lg-2 ${unekoa === bidea ? 'active' : ''}`}
                    href={bidea}
                  >
                    {testua}
                  </Link>
                </li>
              ))}

              {/* Desplegable dinámico según el rol que haya iniciado sesión */}
              {unekoMenua && (
                <li className="nav-item dropdown">
                  <button
                    className={`nav-link dropdown-toggle px-lg-2 ${rolAktibo ? 'active' : ''}`}
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    {unekoMenua.izenburua}
                  </button>
                  <ul className="dropdown-menu">
                    {unekoMenua.estekak.map(({ bidea, testua }) => (
                      <li key={bidea}>
                        <Link
                          className={`dropdown-item ${unekoa === bidea ? 'active' : ''}`}
                          href={bidea}
                        >
                          {testua}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              )}
            </ul>

            {rola ? (
              <div className="d-flex gap-2">
                <Link className="btn btn-outline-primary" href="/" onClick={saioaItxi}>
                  Saioa itxi
                </Link>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link className="btn btn-outline-primary" href="/saioa-hasi">
                  Saioa hasi
                </Link>
                <Link className="btn btn-primary" href="/erregistratu">
                  Erregistratu
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}