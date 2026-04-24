import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Clock, Hash, Eye } from 'lucide-react'
import { snapshotUrl } from '../api'

function AlertCard({ alert, index }) {
  const imgUrl = snapshotUrl(alert.snapshot)
  const confidence = (alert.confidence * 100).toFixed(1)

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="relative border border-red/30 bg-red/5 rounded-sm overflow-hidden group hover:border-red/60 hover:shadow-red-glow transition-all duration-300"
    >
      {/* Red pulse indicator */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
        <div className="status-dot bg-red text-red" style={{ color: '#ff2244' }} />
        <span className="text-red text-[10px] font-display tracking-widest">ALERT</span>
      </div>

      <div className="flex gap-0">
        {/* Snapshot */}
        <div className="w-28 h-24 flex-shrink-0 bg-void border-r border-red/20 overflow-hidden">
          {imgUrl ? (
            <img
              src={imgUrl}
              alt="intruder"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              onError={e => { e.target.style.display = 'none' }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Eye size={24} className="text-red/40" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3 flex flex-col justify-between flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Hash size={12} className="text-muted flex-shrink-0" />
            <span className="text-muted text-[11px]">Track</span>
            <span className="text-red font-display text-sm font-bold">{alert.track_id}</span>
          </div>

          <div className="mb-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-muted text-[10px] uppercase tracking-wider">Confidence</span>
              <span className="text-red font-display text-xs">{confidence}%</span>
            </div>
            <div className="h-1 bg-red/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${confidence}%` }}
                transition={{ delay: index * 0.06 + 0.3, duration: 0.6 }}
                className="h-full bg-gradient-to-r from-red/60 to-red rounded-full"
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Clock size={10} className="text-muted flex-shrink-0" />
            <span className="text-muted text-[10px] truncate">{alert.timestamp}</span>
          </div>
        </div>
      </div>

      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-red/60" />
    </motion.div>
  )
}

export default function AlertsSection({ alerts }) {
  return (
    <div className="border border-border rounded-sm bg-card shadow-card-glow overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-panel">
        <div className="flex items-center gap-3">
          <AlertTriangle size={16} className="text-red" />
          <span className="font-display text-sm font-semibold tracking-widest text-red uppercase">
            Intruder Alerts
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="status-dot bg-red" style={{ color: '#ff2244' }} />
          <span className="text-muted text-[10px] font-body">{alerts.length} detected</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 max-h-[520px] overflow-y-auto">
        <AnimatePresence>
          {alerts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-muted"
            >
              <AlertTriangle size={32} className="mx-auto mb-3 opacity-20" />
              <p className="text-xs font-body tracking-wider">NO ALERTS RECORDED</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {alerts.map((alert, i) => (
                <AlertCard key={alert.id} alert={alert} index={i} />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
