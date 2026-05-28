import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const letters = ['C', 'R', 'E', 'D']

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState('letters') // letters | glow | exit

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('glow'), 900)
    const t2 = setTimeout(() => setPhase('exit'), 1700)
    const t3 = setTimeout(() => {
  setPhase('done')
  onComplete?.()
}, 2400)
    return () => [t1, t2, t3].forEach(clearTimeout)
  }, [onComplete])

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(20px)', scale: 1.05 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#030303' }}
        >
          {/* Background glow */}
          <motion.div
            animate={phase === 'glow' ? { opacity: [0, 0.6, 0.3] } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(139,92,246,0.3) 0%, transparent 70%)'
            }}
          />

          {/* Letters */}
          <div className="flex gap-3 md:gap-5">
            {letters.map((letter, i) => (
              <motion.span
                key={letter}
                initial={{ opacity: 0, y: 50, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.6,
                  ease: [0.34, 1.56, 0.64, 1]
                }}
                className="font-display font-bold text-white select-none"
                style={{
                  fontSize: 'clamp(5rem, 15vw, 10rem)',
                  letterSpacing: '-0.05em',
                  lineHeight: 1,
                  textShadow: phase === 'glow'
                    ? '0 0 60px rgba(139,92,246,0.8), 0 0 120px rgba(139,92,246,0.4)'
                    : '0 0 0px transparent',
                  transition: 'text-shadow 0.5s ease'
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: phase !== 'letters' ? 1 : 0, y: phase !== 'letters' ? 0 : 20 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mt-6 text-sm tracking-[0.3em] uppercase font-body"
            style={{ color: 'rgba(167,139,250,0.7)' }}
          >
            Premium Finance Club
          </motion.p>

          {/* Loading bar */}
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-32 h-px" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1] }}
              className="h-full origin-left"
              style={{ background: 'linear-gradient(90deg, #8B5CF6, #60A5FA)' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
