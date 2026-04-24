import { motion } from 'framer-motion'
import { Users, Eye, Clock, Calendar } from 'lucide-react'

function PersonRow({ person, index }) {
  const initials = person.name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  // Hash name to a consistent hue
  const hue = person.name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="flex items-center gap-4 p-3 border border-border/50 rounded-sm bg-void/50 hover:border-cyan/30 hover:bg-cyan/5 transition-all duration-300 group"
    >
      {/* Avatar */}
      <div
        className="w-10 h-10 rounded-sm flex-shrink-0 flex items-center justify-center font-display text-sm font-bold border"
        style={{
          background: `hsla(${hue}, 70%, 20%, 0.4)`,
          borderColor: `hsla(${hue}, 70%, 40%, 0.4)`,
          color: `hsl(${hue}, 80%, 70%)`,
        }}
      >
        {initials}
      </div>

      {/* Name + stats */}
      <div className="flex-1 min-w-0">
        <p className="font-display text-sm font-semibold text-cyan group-hover:text-white transition-colors truncate">
          {person.name}
        </p>
        <div className="flex items-center gap-3 mt-1">
          <div className="flex items-center gap-1">
            <Clock size={10} className="text-muted" />
            <span className="text-muted text-[10px]">{person.last_seen}</span>
          </div>
        </div>
      </div>

      {/* Visit count */}
      <div className="text-right flex-shrink-0">
        <div className="flex items-center gap-1.5 justify-end">
          <Eye size={11} className="text-green" />
          <span className="font-display text-lg font-bold text-green">{person.total_seen}</span>
        </div>
        <p className="text-muted text-[9px] uppercase tracking-widest">visits</p>
      </div>
    </motion.div>
  )
}

export default function PersonsSection({ persons }) {
  return (
    <div className="border border-border rounded-sm bg-card shadow-card-glow overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-panel">
        <div className="flex items-center gap-3">
          <Users size={16} className="text-green" />
          <span className="font-display text-sm font-semibold tracking-widest text-green uppercase">
            Known Persons
          </span>
        </div>
        <span className="text-muted text-[10px] font-body border border-border px-2 py-0.5 rounded-sm">
          {persons.length} registered
        </span>
      </div>

      {/* Content */}
      <div className="p-4 max-h-[520px] overflow-y-auto">
        {persons.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-muted"
          >
            <Users size={32} className="mx-auto mb-3 opacity-20" />
            <p className="text-xs font-body tracking-wider">NO PERSONS REGISTERED</p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-2">
            {persons.map((p, i) => (
              <PersonRow key={p.id} person={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
