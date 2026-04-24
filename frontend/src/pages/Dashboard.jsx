import { motion, AnimatePresence } from 'framer-motion'
import { Activity, AlertTriangle, Users, Radio } from 'lucide-react'
import { useData } from '../hooks/useData'
import Header from '../components/Header'
import StatsCard from '../components/StatsCard'
import AlertsSection from '../components/AlertsSection'
import PersonsSection from '../components/PersonsSection'
import EventsTable from '../components/EventsTable'
import LoadingScreen from '../components/LoadingScreen'
import ErrorBanner from '../components/ErrorBanner'

export default function Dashboard() {
  const { stats, events, alerts, persons, loading, error, lastRefresh, refresh } = useData(15000)

  if (loading) return <LoadingScreen />

  return (
    <div className="min-h-screen bg-void grid-bg font-body">
      {/* Scan line */}
      <div className="scan-line" />

      <Header
        lastRefresh={lastRefresh}
        onRefresh={refresh}
        isOnline={!error}
      />

      {/* Error */}
      <AnimatePresence>
        {error && <ErrorBanner message={error} />}
      </AnimatePresence>

      <main className="max-w-screen-2xl mx-auto px-6 py-8 space-y-8">

        {/* Stats row */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1 bg-gradient-to-r from-cyan/30 to-transparent" />
            <span className="text-muted text-[10px] font-display tracking-[0.3em] uppercase">
              System Overview
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-cyan/30 to-transparent" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
              icon={Activity}
              label="Total Events"
              value={stats?.total_events ?? 0}
              accent="cyan"
              index={0}
            />
            <StatsCard
              icon={AlertTriangle}
              label="Intruder Alerts"
              value={stats?.total_alerts ?? 0}
              accent="red"
              index={1}
            />
            <StatsCard
              icon={Users}
              label="Known Persons"
              value={stats?.total_persons ?? 0}
              accent="green"
              index={2}
            />
            <StatsCard
              icon={Radio}
              label="Unknown Detections"
              value={stats?.total_unknown ?? 0}
              accent="amber"
              index={3}
            />
          </div>
        </section>

        {/* Alerts + Persons row */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1 bg-gradient-to-r from-red/30 to-transparent" />
            <span className="text-muted text-[10px] font-display tracking-[0.3em] uppercase">
              Security Feed
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-red/30 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AlertsSection alerts={alerts} />
            <PersonsSection persons={persons} />
          </div>
        </section>

        {/* Events table */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1 bg-gradient-to-r from-cyan/30 to-transparent" />
            <span className="text-muted text-[10px] font-display tracking-[0.3em] uppercase">
              Detection Log
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-cyan/30 to-transparent" />
          </div>

          <EventsTable events={events} />
        </section>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-muted text-[10px] tracking-[0.2em] py-6 border-t border-border/30"
        >
          NEURALWATCH v1.0 — AI CCTV INTELLIGENCE SYSTEM — ALL RIGHTS RESERVED
        </motion.footer>
      </main>
    </div>
  )
}
