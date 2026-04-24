import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  timeout: 8000,
})

export const fetchStats   = () => api.get('/stats').then(r => r.data)
export const fetchEvents  = (limit = 50) => api.get(`/events?limit=${limit}`).then(r => r.data)
export const fetchAlerts  = (limit = 20) => api.get(`/alerts?limit=${limit}`).then(r => r.data)
export const fetchPersons = () => api.get('/persons').then(r => r.data)

export const snapshotUrl = (path) => {
  if (!path) return null
  const filename = path.replace(/\\/g, '/').split('/').pop()
  return `http://127.0.0.1:8000/intruders/${filename}`
}
