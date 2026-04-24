import { motion } from 'framer-motion'
import { AlertOctagon, X } from 'lucide-react'

export default function ErrorBanner({ message, onDismiss }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="mx-6 mt-4 flex items-center gap-3 border border-red/40 bg-red/10 rounded-sm px-4 py-3"
    >
      <AlertOctagon size={16} className="text-red flex-shrink-0" />
      <p className="text-red text-xs font-body flex-1">
        API ERROR — {message}. Make sure FastAPI is running on port 8000.
      </p>
      {onDismiss && (
        <button onClick={onDismiss} className="text-muted hover:text-red transition-colors">
          <X size={14} />
        </button>
      )}
    </motion.div>
  )
}
