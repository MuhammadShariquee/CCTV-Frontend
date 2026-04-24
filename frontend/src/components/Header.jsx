import { motion } from 'framer-motion'
import { Shield, RefreshCw, Wifi, WifiOff } from 'lucide-react'

export default function Header({ lastRefresh, onRefresh, isOnline }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="border-b border-border bg-panel/80 backdrop-blur-sm sticky top-0 z-50"
    >
      <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-10 h-10 border border-cyan/50 bg-cyan/10 rounded-sm flex items-center justify-center shadow-cyan-glow">
              <Shield size={20} className="text-cyan" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green rounded-full border border-void" />
          </div>
          <div>
            <h1
              className="font-display text-lg font-bold text-white tracking-widest glitch"
              data-text="NEURALWATCH"
            >
              NEURALWATCH
            </h1>
            <p className="text-muted text-[10px] tracking-[0.3em] uppercase">
              AI Security Intelligence System
            </p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-6">
          {/* Connection status */}
          <div className="flex items-center gap-2">
            {isOnline ? (
              <>
                <Wifi size={14} className="text-green" />
                <span className="text-green text-[11px] font-display tracking-wider">CONNECTED</span>
                <div className="status-dot bg-green" style={{ color: '#00ff88' }} />
              </>
            ) : (
              <>
                <WifiOff size={14} className="text-red" />
                <span className="text-red text-[11px] font-display tracking-wider">OFFLINE</span>
                <div className="status-dot bg-red" style={{ color: '#ff2244' }} />
              </>
            )}
          </div>

          {/* Last refresh */}
          {lastRefresh && (
            <div className="hidden md:block text-muted text-[10px] font-body">
              Updated: {lastRefresh.toLocaleTimeString()}
            </div>
          )}

          {/* Refresh button */}
          <motion.button
            onClick={onRefresh}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 border border-cyan/30 bg-cyan/5 hover:bg-cyan/15 hover:border-cyan/60 text-cyan px-4 py-2 rounded-sm text-[11px] font-display tracking-widest transition-all duration-200"
          >
            <RefreshCw size={13} />
            REFRESH
          </motion.button>
        </div>
      </div>

      {/* Subtle bottom glow */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
    </motion.header>
  )
}
