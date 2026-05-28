import { useState } from 'react'
import { motion } from 'framer-motion'
import { FadeUp } from '../components/AnimationWrappers'
import { useCardTilt } from '../hooks'

const gradients = [
  { name: 'Midnight', value: 'linear-gradient(135deg, #0a0015 0%, #1a0a2e 40%, #3b0764 100%)' },
  { name: 'Ocean', value: 'linear-gradient(135deg, #0c1a3a 0%, #1e3a8a 50%, #1d4ed8 100%)' },
  { name: 'Forest', value: 'linear-gradient(135deg, #071e13 0%, #065f46 50%, #047857 100%)' },
  { name: 'Crimson', value: 'linear-gradient(135deg, #1c0a0a 0%, #7f1d1d 50%, #b91c1c 100%)' },
  { name: 'Gold', value: 'linear-gradient(135deg, #1c1400 0%, #78350f 50%, #92400e 100%)' },
  { name: 'Obsidian', value: 'linear-gradient(135deg, #030303 0%, #18181b 50%, #27272a 100%)' },
]

const tiers = ['BLACK', 'GOLD', 'PLATINUM', 'PRIME']

export default function CardBuilderSection() {
  const [name, setName] = useState('YOUR NAME')
  const [selectedGradient, setSelectedGradient] = useState(gradients[0])
  const [selectedTier, setSelectedTier] = useState('BLACK')
  const { ref, springRotateX, springRotateY, handleMouseMove, handleMouseLeave } = useCardTilt(12)

  return (
    <section className="relative py-28 md:py-40 overflow-hidden" id="card-builder">
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob absolute w-[600px] h-[600px] top-1/2 right-0 -translate-y-1/2 opacity-08"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <FadeUp className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border text-xs font-body tracking-widest uppercase mb-6"
            style={{ color: 'rgba(167,139,250,0.8)' }}>✦ Personalize Your Card</div>
          <h2 className="section-title font-display font-bold text-white">
            Build Your{' '}
            <span className="gradient-text">Dream Card</span>
          </h2>
          <p className="text-base font-body mt-4" style={{ color: 'rgba(255,255,255,0.45)' }}>
            Customize your CRED card and see it come to life in real time.
          </p>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Controls */}
          <div className="space-y-8">
            {/* Name input */}
            <div>
              <label className="block text-sm font-body font-medium mb-3" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Cardholder Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value.toUpperCase() || 'YOUR NAME')}
                placeholder="YOUR NAME"
                maxLength={22}
                className="w-full glass rounded-2xl px-5 py-4 text-white font-display text-sm outline-none neon-border transition-all"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  caretColor: '#8B5CF6',
                  letterSpacing: '0.05em'
                }}
                onFocus={(e) => e.target.style.borderColor = 'rgba(139,92,246,0.6)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
            </div>

            {/* Gradient picker */}
            <div>
              <label className="block text-sm font-body font-medium mb-3" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Card Color
              </label>
              <div className="grid grid-cols-3 gap-3">
                {gradients.map((g) => (
                  <motion.button
                    key={g.name}
                    onClick={() => setSelectedGradient(g)}
                    className="h-14 rounded-xl relative overflow-hidden shine"
                    style={{
                      background: g.value,
                      border: selectedGradient.name === g.name
                        ? '2px solid rgba(139,92,246,0.8)'
                        : '2px solid rgba(255,255,255,0.06)',
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span className="absolute bottom-1.5 left-0 right-0 text-center text-xs text-white/70 font-body">
                      {g.name}
                    </span>
                    {selectedGradient.name === g.name && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-1.5 right-1.5 w-3 h-3 rounded-full bg-purple-400 flex items-center justify-center text-[8px]"
                      >✓</motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Tier selector */}
            <div>
              <label className="block text-sm font-body font-medium mb-3" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Member Tier
              </label>
              <div className="flex flex-wrap gap-3">
                {tiers.map((tier) => (
                  <motion.button
                    key={tier}
                    onClick={() => setSelectedTier(tier)}
                    className="px-5 py-2.5 rounded-full text-sm font-body font-medium"
                    style={{
                      background: selectedTier === tier ? 'linear-gradient(135deg, #8B5CF6, #6366F1)' : 'rgba(255,255,255,0.05)',
                      color: selectedTier === tier ? '#fff' : 'rgba(255,255,255,0.5)',
                      border: selectedTier === tier ? 'none' : '1px solid rgba(255,255,255,0.08)',
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {tier}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Card preview */}
          <div className="flex items-center justify-center">
            <motion.div
              ref={ref}
              style={{
                rotateX: springRotateX,
                rotateY: springRotateY,
                perspective: 1000,
              }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="w-full max-w-sm"
            >
              <motion.div
                layout
                animate={{ background: selectedGradient.value }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="w-full aspect-[1.586/1] rounded-3xl relative overflow-hidden shine"
                style={{
                  boxShadow: '0 30px 60px rgba(0,0,0,0.7), 0 10px 20px rgba(139,92,246,0.2)',
                }}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)' }} />

                {/* Card content */}
                <div className="absolute inset-0 p-7 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    {/* Chip */}
                    <div className="w-12 h-9 rounded-lg bg-yellow-400/80 flex flex-col justify-center px-1.5 gap-0.5">
                      <div className="h-px bg-black/20" />
                      <div className="h-px bg-black/20" />
                      <div className="h-px bg-black/20" />
                    </div>
                    {/* Brand */}
                    <div className="text-right">
                      <div className="font-display font-bold text-white text-2xl" style={{ letterSpacing: '-0.04em' }}>
                        CRED
                      </div>
                      <div className="text-xs tracking-[0.2em] font-body" style={{ color: 'rgba(255,255,255,0.5)' }}>
                        {selectedTier}
                      </div>
                    </div>
                  </div>

                  <div>
                    {/* Card number */}
                    <div className="text-sm font-body mb-4" style={{ color: 'rgba(255,255,255,0.4)', letterSpacing: '0.15em' }}>
                      •••• •••• •••• 4219
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs font-body mb-1" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>
                          CARDHOLDER
                        </p>
                        <motion.p
                          key={name}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="font-display font-semibold text-white text-sm tracking-wider"
                        >
                          {name.substring(0, 22)}
                        </motion.p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-body mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>VALID THRU</p>
                        <p className="font-display font-semibold text-white text-sm">12/28</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Glow spot */}
                <div className="absolute top-0 left-1/4 w-40 h-40 rounded-full opacity-20 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.8), transparent 70%)', filter: 'blur(20px)' }} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
