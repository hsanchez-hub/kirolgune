'use client'
import Formulario from '@/components/Formulario'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const Ikonoa = ({ d }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

const zerbitzuak = [
  {
    ikonoa: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
    izenburua: 'Pistak erreserbatu',
    testua: 'Pisten erreserbak antolatzeko gunea, telefonoz deitu beharrik gabe.',
  },
  {
    ikonoa: 'M9 7a3 3 0 1 0 0-.01M3 21v-1a6 6 0 0 1 12 0v1M17 11a3 3 0 1 0 0-.01M21 21v-1a4 4 0 0 0-4-4',
    izenburua: 'Jardueretan izena eman',
    testua: 'Kiroldegiko jarduerak eta haien ordutegiak leku bakarrean antolatzeko gunea.',
  },
  {
    ikonoa: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    izenburua: 'Kiroldegia kudeatu',
    testua: 'Langileek eta zuzendaritzak okupazioa eta erreserbak leku bakarrean ikusten dituzte.',
  },
]
const blokeak = [
  {
    izenburua: 'KONTAKTUA',
    kolorea: '#4d7c1b',
    edukia: <p>Ideiarik duzu zerbitzua hobetzeko?<br /><strong>Pistak erreserbatzeko ere, idatzi.</strong></p>,
    botoia: 'Egin klik hemen',
    esteka: '#formularioa',
  },
  {
    izenburua: 'JARDUERAK',
    kolorea: '#2f7d32',
    edukia: <p><strong>Ikastaro batean izena eman nahi?</strong><br />Aukera asko ditugu, hautatu bat!<br /><em>* Aurrez aurreko izen-emateak lehentasuna du.</em></p>,
    botoia: 'Eman izena',
    esteka: '#jarduerak',
  },
  {
    izenburua: 'ORDUTEGIA',
    kolorea: '#00602b',
    edukia: <p><strong>Astelehenetik ostiralera:</strong> 7:30-22:00<br /><strong>Larunbatak:</strong> 8:00-21:00<br /><strong>Igandeak:</strong> 8:00-20:00<br /><strong>Jaiegunak:</strong> 8:00-20:00</p>,
    botoia: 'Galdetu urteko egutegia',
    esteka: '#formularioa',
  },
]


const argazkiak = ['/campo1.jpg', '/campo2.jpg', '/campo3.jpg']

export default function Hasiera() {
  return (
    <>
      <section className="azala py-5">
        <div className="azala-fondoa" aria-hidden="true">
          {argazkiak.map((src, i) => (
            <div
              key={src}
              className="azala-argazkia"
              style={{ animationDelay: `${i * 4}s` }}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="100vw"
                priority={i === 0}
                style={{ objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>
        <div className="azala-geruza"></div>

        <div className="container py-lg-5 position-relative">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <h1 className="display-5 fw-bold mb-3">
                Zure kiroldegia, sakelako telefonoan
              </h1>
              <p className="lead mb-4 fw-bold">
                KirolGunek kiroldegiaren instalazioak, jarduerak eta erreserbak leku bakarrean biltzen ditu, mugikorretik edo ordenagailutik.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link className="btn btn-light btn-lg" href="/erregistratu">
                  Sortu kontua
                </Link>
                <Link className="btn btn-outline-light btn-lg" href="/jarduerak">
                  Jarduerak ikusi
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <h2 className="h3 fw-bold mb-4">Zer eskaintzen du KirolGunek?</h2>
          <div className="row g-4">
            {zerbitzuak.map(({ ikonoa, izenburua, testua }) => (
              <div className="col-md-4" key={izenburua}>
                <div className="card zerbitzua h-100 p-3">
                  <div className="card-body">
                    <div className="ikonoa mb-3" aria-hidden="true"><Ikonoa d={ikonoa} /></div>
                    <h3 className="h5 fw-bold">{izenburua}</h3>
                    <p className="text-secondary mb-0">{testua}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    
   <section id="zerbitzuak" style={{ scrollMarginTop: '80px' }} className="py-4">
        <div className="container">
          <div className="row g-0">
            {blokeak.map((blokea) => (
              <div className="col-lg-4 d-flex flex-column align-items-start text-white p-4"
                style={{ background: blokea.kolorea }} key={blokea.izenburua}>
                <h2 className="h4 mb-3">{blokea.izenburua}</h2>
                {blokea.edukia}
                <a href={blokea.esteka} className="btn btn-outline-light rounded-0 px-3 py-2 mt-auto">
                  {blokea.botoia} <span aria-hidden="true">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
       </section>

      <Formulario />
    </>
  )
}