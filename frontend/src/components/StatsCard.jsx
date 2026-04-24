import { motion } from 'framer-motion'

export default function StatsCard({ icon: Icon, label, value, accent = 'cyan', index = 0 }) {
  const accents = {
    cyan:  { border: 'border-cyan/30',  text: 'text-cyan',  glow: 'shadow-cyan-glow',  bg: 'bg-cyan/5'  },
    red:   { border: 'border-red/30',   text: 'text-red',   glow: 'shadow-red-glow',   bg: 'bg-red/5'   },
    green: { border: 'border-green/30', text: 'text-green', glow: 'shadow-green-glow', bg: 'bg-green/5' },
    amber: { border: 'border-amber/30', text: 'text-amber', glow: '',                  bg: 'bg-amber/5' },
  }
  const a = accents[accent]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
      className={`relative corner-tl border ${a.border} ${a.bg} ${a.glow} rounded-sm p-5 overflow-hidden`}
    >
      {/* Background decoration */}
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full ${a.bg} blur-2xl`} />

      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p className="text-muted text-xs uppercase tracking-[0.2em] mb-2 font-body">{label}</p>
          <motion.p
            key={value}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`font-display text-3xl font-bold ${a.text}`}
          >
            {value ?? '—'}
          </motion.p>
        </div>
        <div className={`${a.text} ${a.bg} border ${a.border} p-2.5 rounded-sm`}>
          <Icon size={20} />
        </div>
      </div>

      {/* Bottom bar */}
      <div className={`absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-transparent via-current to-transparent ${a.text} opacity-30`} />
    </motion.div>
  )
}
