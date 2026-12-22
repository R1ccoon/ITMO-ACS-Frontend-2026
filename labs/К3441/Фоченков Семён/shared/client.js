export async function request(path, data) {
  const response = await fetch('/api/' + path, data ? {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
  } : {})
  if (response.status === 204) return null
  const payload = await response.json()
  if (!response.ok) throw new Error(payload.error || 'Запрос не выполнен.')
  return payload
}
export function applyTheme(value) {
  document.documentElement.dataset.theme = value
  localStorage.setItem('theme', value)
}
export const initialTheme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
export const delta = (a,b) => (b > a ? '+' : '') + (b-a)
