import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'

export default function LoadingScreen() {
  return (
    <div className="min-h-screen bg-void grid-bg flex flex-col items-center justify-center gap-8">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="relative">
          <div className="w-20 h-20 border border-cyan/40 bg-cyan/5 rounded-sm flex items-center justify-center shadow-cyan-glow">
            <Shield size={36} className="text-cyan" />
          </div>
          {/* Rotating border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 border-t-2 border-cyan/60 rounded-sm"
          />
        </div>

        <div className="text-center">
          <h2 className="font-display text-xl font-bold text-cyan tracking-[0.3em] mb-2">
            NEURALWATCH
          </h2>
          <p className="text-muted text-xs tracking-[0.2em] uppercase">
            Initializing Security Systems...
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-48 h-0.5 bg-border rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-cyan to-transparent"
          />
        </div>
      </motion.div>
    </div>
  )
}
