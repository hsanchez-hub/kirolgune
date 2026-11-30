import OrriHutsa from '@/components/OrriHutsa'
import AdminGoiburua from '@/components/AdminGoiburua'

export const metadata = { title: 'Erreserbak (admin) · KirolGune' }

export default function ErreserbakAdmin() {
  return <div className='admin-orria'>
      <AdminGoiburua/> 
      <OrriHutsa izenburua="Erreserbak" />
      </div>
}
