import { useState, useEffect, useCallback } from 'react'
import { fetchStats, fetchEvents, fetchAlerts, fetchPersons } from '../api'

export function useData(interval = 15000) {
  const [stats,   setStats]   = useState(null)
  const [events,  setEvents]  = useState([])
  const [alerts,  setAlerts]  = useState([])
  const [persons, setPersons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [lastRefresh, setLastRefresh] = useState(null)

  const load = useCallback(async () => {
    try {
      const [s, e, a, p] = await Promise.all([
        fetchStats(),
        fetchEvents(),
        fetchAlerts(),
        fetchPersons(),
      ])
      setStats(s)
      setEvents(e)
      setAlerts(a)
      setPersons(p)
      setError(null)
      setLastRefresh(new Date())
    } catch (err) {
      setError(err.message || 'Failed to connect to API')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
    const timer = setInterval(load, interval)
    return () => clearInterval(timer)
  }, [load, interval])

  return { stats, events, alerts, persons, loading, error, lastRefresh, refresh: load }
}
