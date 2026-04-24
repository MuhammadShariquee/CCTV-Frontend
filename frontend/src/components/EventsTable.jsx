import { motion, AnimatePresence } from 'framer-motion'
import { List, CheckCircle, XCircle, ChevronRight } from 'lucide-react'

function Badge({ is_known }) {
  return is_known ? (
    <span className="flex items-center gap-1 text-green text-[10px] border border-green/30 bg-green/10 px-2 py-0.5 rounded-sm font-display tracking-wider">
      <CheckCircle size={10} />
      KNOWN
    </span>
  ) : (
    <span className="flex items-center gap-1 text-red text-[10px] border border-red/30 bg-red/10 px-2 py-0.5 rounded-sm font-display tracking-wider">
      <XCircle size={10} />
      UNKNOWN
    </span>
  )
}

export default function EventsTable({ events }) {
  return (
    <div className="border border-border rounded-sm bg-card shadow-card-glow overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-panel">
        <div className="flex items-center gap-3">
          <List size={16} className="text-cyan" />
          <span className="font-display text-sm font-semibold tracking-widest text-cyan uppercase">
            Event Log
          </span>
        </div>
        <span className="text-muted text-[10px] font-body">
          Last {events.length} entries
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-body">
          <thead>
            <tr className="border-b border-border/50 bg-void/50">
              {['ID', 'Track', 'Name', 'Status', 'Confidence', 'Timestamp'].map(h => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-muted uppercase tracking-[0.15em] text-[10px] font-normal"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {events.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-muted text-[11px] tracking-wider">
                    NO EVENTS RECORDED
                  </td>
                </tr>
              ) : (
                events.map((ev, i) => (
                  <motion.tr
                    key={ev.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className="border-b border-border/30 hover:bg-cyan/5 transition-colors group"
                  >
                    <td className="px-4 py-3 text-muted">{ev.id}</td>
                    <td className="px-4 py-3">
                      <span className="text-cyan font-display font-semibold">{ev.track_id}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={ev.is_known ? 'text-white' : 'text-red/80'}>
                        {ev.name || '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge is_known={ev.is_known} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 max-w-[60px] h-1 bg-border rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${ev.is_known ? 'bg-green' : 'bg-red'}`}
                            style={{ width: `${Math.min((ev.confidence || 0) * 100, 100)}%` }}
                          />
                        </div>
                        <span className={ev.is_known ? 'text-green' : 'text-red'}>
                          {((ev.confidence || 0) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted">{ev.timestamp}</td>
                  </motion.tr>
                ))
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  )
}
