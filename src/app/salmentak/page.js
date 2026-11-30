import OrriHutsa from '@/components/OrriHutsa'
import AdminGoiburua from '@/components/AdminGoiburua'

export const metadata = { title: 'Salmentak · KirolGune' }

export default function Salmentak() {
  return <div className='admin-orria'>
      <AdminGoiburua/> 
      <OrriHutsa izenburua="Salmentak" />
      </div>
}
