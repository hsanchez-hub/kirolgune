'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { api, saioaGorde } from '@/lib/api'

export default function SaioaHasiBotoiak() {
  const router = useRouter()
  const [emaila, setEmaila] = useState('')
  const [pasahitza, setPasahitza] = useState('')
  const [errorea, setErrorea] = useState('')
  const [bidaltzen, setBidaltzen] = useState(false)
  async function bidali(e) {
    e.preventDefault()
    setErrorea('')
    setBidaltzen(true)
    try {
      const data = await api('/saioa-hasi', { method: 'POST', body: JSON.stringify({ emaila, pasahitza }) })
      saioaGorde(data.token)
      const rolak = ['admin', 'harrera', 'begirale', 'bazkide', 'arrunta']
      router.push('/' + (rolak.includes(data.user.rola) ? data.user.rola : 'arrunta'))
    } catch (e) { setErrorea(e.message) }
    finally { setBidaltzen(false) }
  }
  return (
    <div className="container py-5" style={{ maxWidth: 520 }}>
      <h1 className="mb-4">Saioa hasi</h1>
      {errorea && <div className="alert alert-danger" role="alert">{errorea}</div>}
      <form onSubmit={bidali}>
        <label htmlFor="login-email" className="form-label">Posta elektronikoa</label>
        <input id="login-email" type="email" className="form-control mb-3" required autoComplete="email" value={emaila} onChange={e => setEmaila(e.target.value)} />
        <label htmlFor="login-password" className="form-label">Pasahitza</label>
        <input id="login-password" type="password" className="form-control mb-3" required autoComplete="current-password" value={pasahitza} onChange={e => setPasahitza(e.target.value)} />
        <button className="btn btn-primary w-100" disabled={bidaltzen}>Saioa hasi</button>
      </form>
    </div>
  )
}
