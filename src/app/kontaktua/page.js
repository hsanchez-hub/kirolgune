import KontaktuFormularioa from '@/components/KontaktuFormularioa'

export const metadata = { title: 'Kontaktua · KirolGune' }

const datuak = [
  { izenburua: 'Helbidea', testua: 'Kiroldegiko kalea 1, 20160 Lasarte-Oria' },
  { izenburua: 'Telefonoa', testua: '943 00 00 00' },
  { izenburua: 'Posta elektronikoa', testua: 'laguntza@kirolgune.eus' },
  { izenburua: 'Harreraren ordutegia', testua: 'Astelehenetik ostiralera, 07:00–22:00\nAsteburuetan, 09:00–14:00' },
]

export default function Kontaktua() {
  return (
    <>
      <section className="azala py-5">
        <div className="container">
          <h1 className="display-6 fw-bold mb-2">Kontaktua</h1>
          <p className="lead mb-0">Zalantzaren bat duzu? Idatzi iezaguzu eta laster erantzungo dizugu.</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-lg-5 order-2 order-lg-1">
              <h2 className="h4 fw-bold mb-3">Non gaude</h2>
              <ul className="list-unstyled kontaktu-datuak">
                {datuak.map(({ izenburua, testua }) => (
                  <li key={izenburua} className="mb-3">
                    <span className="d-block small text-uppercase fw-semibold text-secondary">{izenburua}</span>
                    <span className="kontaktu-balioa">{testua}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-7 order-1 order-lg-2">
              <div className="card kontaktu-txartela p-3 p-md-4">
                <div className="card-body">
                  <h2 className="h4 fw-bold mb-4">Bidali mezu bat</h2>
                  <KontaktuFormularioa />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
