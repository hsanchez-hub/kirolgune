import 'bootstrap/dist/css/bootstrap.min.css'
import './globals.css'
import Goiburua from '@/components/Goiburua'
import Footer from '@/components/Footerra'
import BootstrapJS from '@/components/BootstrapJS'

export const metadata = {
  title: 'KirolGune',
  description: 'KirolGune: kiroldegiko pistak eta jarduerak sarean erreserbatu.',
}

export default function RootLayout({ children }) {
  
  return (
    <html lang="eu">
      <body className="d-flex flex-column min-vh-100">
        <Goiburua/>
        <main className="flex-grow-1">{children}</main>
        <BootstrapJS />
         <Footer />
      </body>
    </html>
  )
}
