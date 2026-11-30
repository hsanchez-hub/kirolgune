import OrriHutsa from '@/components/OrriHutsa'
import AdminGoiburua from '@/components/AdminGoiburua'

export const metadata = { title: 'Harpidetzak · KirolGune' }

export default function Harpidetz() {
  return <div className='admin-orria'>
        <AdminGoiburua/> 
        <OrriHutsa izenburua="Harpidetzak" />
        </div>
}
