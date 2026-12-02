'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const estekak = [
  { bidea: '/', testua: 'Hasiera' },
  { bidea: '/instalazioak', testua: 'Instalazioak' },
  { bidea: '/jarduerak', testua: 'Jarduerak' },
  { bidea: '/erreserbak', testua: 'Erreserbak' },
  { bidea: '/kontaktua', testua: 'Kontaktua' },
]
const adminEstekak  = [
  { bidea: '/admin', testua: 'Panela' },
  { bidea: '/salmentak', testua: 'Salmentak' },
  { bidea: '/datubase', testua: 'Datu-basea' },
  { bidea: '/harpidetzak', testua: 'Harpidetzak' },
  { bidea: '/erreserbak-admin', testua: 'Erreserbak' },
]

export default function Goiburua() {
  const unekoa = usePathname()
  const [logeatuta, setLogeatuta] = useState(false)

  // Leer el estado guardado al cargar
  useEffect(() => {
    setLogeatuta(localStorage.getItem('logeatuta') === 'true')
  }, [])

  const saioaHasi = () => {
    localStorage.setItem('logeatuta', 'true')
    setLogeatuta(true)
  }

  const saioaItxi = () => {
    localStorage.removeItem('logeatuta')
    setLogeatuta(false)
  }

  // Mugikorrean, orri batera joatean menua itxi
  useEffect(() => {
    document.getElementById('menu-nagusia')?.classList.remove('show')
    const botoia = document.querySelector('.goiburua .navbar-toggler')
    botoia?.classList.add('collapsed')
    botoia?.setAttribute('aria-expanded', 'false')
  }, [unekoa])

  const adminAktibo = adminEstekak.some(({ bidea }) => bidea === unekoa)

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

              {logeatuta && (
                <li className="nav-item dropdown">
                  <button
                    className={`nav-link dropdown-toggle px-lg-2 ${adminAktibo ? 'active' : ''}`}
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Admin
                  </button>
                  <ul className="dropdown-menu">
                    {adminEstekak.map(({ bidea, testua }) => (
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

            {logeatuta ? (
              <div className="d-flex gap-2">
                <Link className="btn btn-outline-primary" href="/" onClick={saioaItxi}>
                  Saioa itxi
                </Link>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link className="btn btn-outline-primary" href="/saioa-hasi" onClick={saioaHasi}>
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
