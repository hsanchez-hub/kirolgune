import OrriHutsa from '@/components/OrriHutsa'
import AdminGoiburua from '@/components/AdminGoiburua'

export const metadata = { title: 'Datu-basea · KirolGune' }

export default function DatuBase() {
  return<div className='admin-orria'>
      <AdminGoiburua/> 
      <OrriHutsa izenburua="Datu-basea" />
      </div>
}
