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
      <section className="py-5" style={{ background: 'var(--kg-berde-argia)' }}>
        <div className="container">
          <h2 className="h3 fw-bold mb-4">Nola hasi?</h2>
          <div className="row g-3">
            {[
              ['1', 'Sortu kontua', 'Bete erregistro formularioa zure datuekin.'],
              ['2', 'Berretsi posta', 'Ireki jasotako mezua eta berretsi zure kontua.'],
              ['3', 'Sartu zure panelera', 'Hasi saioa eta ikusi zure aginte-koadroa.']
            ].map(([zenbakia, izenburua, testua]) => (
              <div className="col-md-4" key={zenbakia}>
                <div className="card zerbitzua h-100 p-4">
                  <div className="ikonoa mb-3 fw-bold">{zenbakia}</div>
                  <h3 className="h5">{izenburua}</h3>
                  <p className="text-secondary mb-0">{testua}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container text-center py-5">
        <h2 className="h3 fw-bold">Zure kirol-jarduera, leku bakarrean</h2>
        <p className="text-secondary">Ezagutu KirolGune eta sartu zure aginte-koadrora.</p>
        <div className="d-flex justify-content-center flex-wrap gap-2">
          <Link className="btn btn-primary" href="/erregistratu">Erregistratu</Link>
          <Link className="btn btn-outline-primary" href="/saioa-hasi">Saioa hasi</Link>
        </div>
      </section>
    </>
  )
}