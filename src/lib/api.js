export function tokena() {
  return typeof window === 'undefined' ? null : sessionStorage.getItem('kirolgune_token')
}
export function saioaGorde(token) {
  sessionStorage.setItem('kirolgune_token', token)
  window.dispatchEvent(new Event('rolaAldatu'))
}
export function saioaGarbitu() {
  sessionStorage.removeItem('kirolgune_token')
  localStorage.removeItem('rola')
  window.dispatchEvent(new Event('rolaAldatu'))
}
export async function api(bidea, options = {}) {
  const token = tokena()
  const response = await fetch('/laravel-api' + bidea, {
    ...options,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...options.headers },
    cache: 'no-store'
  })
  const data = response.status === 204 ? null : await response.json().catch(() => null)
  if (!response.ok) {
    const error = new Error(data?.message || 'Zerbitzariarekin konektatzeko errorea.')
    error.errors = data?.errors
    error.status = response.status
    throw error
  }
  return data
}
