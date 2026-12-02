import OrriHutsa from '@/components/OrriHutsa'

export const metadata = { title: 'Erreserbak · KirolGune' }

export default function Erreserbak() {
  return (
  <div>
    <section className="py-4">
        <div className="container">
          <h1 className="display-6 fw-bold">Erreserbak</h1>
        </div>
      </section>
      
      <section className="py-3">
              <div className="container">
                <div className="row g-4 g-lg-5">
                  <div className="col-lg-5 order-2 order-lg-1">
                    option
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
  </div>
  
)
}
