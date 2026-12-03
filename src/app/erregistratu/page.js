import ErregistratuFormularioa from '@/components/ErregistratuFormularioa'

export const metadata = { title: 'Erregistratu · KirolGune' }

export default function Erregistratu() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <h1 className="mb-2">Erregistratu</h1>
          <p className="text-secondary mb-4">
            Sortu zure kontua KirolGunen instalazioak eta jarduerak erreserbatzeko.
          </p>
          <ErregistratuFormularioa />
        </div>
      </div>
    </div>
  )
}