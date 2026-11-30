'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const estekak = [
  { bidea: '/admin', testua: 'Panela' },
  { bidea: '/salmentak', testua: 'Salmentak' },
  { bidea: '/datubase', testua: 'Datu-basea' },
  { bidea: '/harpidetzak', testua: 'Harpidetzak' },
  { bidea: '/erreserbak-admin', testua: 'Erreserbak' },
]

export default function AdminGoiburua() {
  const unekoa = usePathname()

  return (
    <aside className="alboa p-2 p-lg-3" aria-label="Administrazio menua">
      <ul className="nav nav-pills alboa-menua gap-1">
        {estekak.map(({ bidea, testua }) => (
          <li className="nav-item" key={bidea}>
            <Link
              className={`nav-link ${unekoa === bidea ? 'active' : ''}`}
              aria-current={unekoa === bidea ? 'page' : undefined}
              href={bidea}
            >
              {testua}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}
