import { motion } from 'framer-motion'

const updates = [
  { icon: '👥', text: '2,541 users joined today' },
  { icon: '💰', text: '₹4.2Cr cashback distributed this week' },
  { icon: '🔐', text: '1,200 secure payments processed' },
  { icon: '⭐', text: 'Rated 4.8/5 by 9.2 lakh users' },
  { icon: '🎁', text: '32,000 CRED coins earned in last hour' },
  { icon: '🏆', text: 'Top reward: ₹5,000 Amazon voucher claimed' },
  { icon: '📱', text: '#1 Finance app on App Store India' },
  { icon: '🛡️', text: 'Zero fraud incidents — 99.9% secure' },
]

const doubled = [...updates, ...updates]

export default function LiveTicker() {
  return (
    <div className="relative py-4 overflow-hidden border-y" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #030303, transparent)' }} />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #030303, transparent)' }} />

      {/* Live indicator */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex items-center gap-2 glass px-3 py-1.5 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
        <span className="text-xs font-body font-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>LIVE</span>
      </div>

      <div className="ticker-track pl-28">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 mx-8 text-sm font-body whitespace-nowrap"
            style={{ color: 'rgba(255,255,255,0.5)' }}>
            <span className="text-base">{item.icon}</span>
            <span>{item.text}</span>
            <span className="w-px h-3 mx-4 opacity-20" style={{ background: 'rgba(255,255,255,0.3)' }} />
          </span>
        ))}
      </div>
    </div>
  )
}
