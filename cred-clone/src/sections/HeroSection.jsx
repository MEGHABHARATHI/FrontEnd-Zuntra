import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FloatingWrapper } from '../components/AnimationWrappers'
import { staggerContainer, fadeUp, viewportOnce } from '../animations/variants'
import { useCardTilt } from '../hooks'

function CreditCard({ style, gradient, delay = 0, chipColor = '#F59E0B', label = 'CRED' }) {
  const { ref, springRotateX, springRotateY, handleMouseMove, handleMouseLeave } = useCardTilt(10)

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: springRotateX, rotateY: springRotateY, perspective: 800, ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.8, y: 60 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
      className="w-52 h-32 md:w-64 md:h-40 rounded-2xl relative overflow-hidden shine"
      whileHover={{ scale: 1.06 }}
    >
      {/* Card gradient */}
      <div className="absolute inset-0" style={{ background: gradient }} />
      {/* Shine layer */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)'
      }} />
      {/* Chip */}
      <div className="absolute top-5 left-5 w-8 h-6 rounded" style={{ background: chipColor, opacity: 0.9 }}>
        <div className="w-full h-px mt-2" style={{ background: 'rgba(0,0,0,0.2)' }} />
        <div className="w-full h-px mt-1" style={{ background: 'rgba(0,0,0,0.2)' }} />
      </div>
      {/* Label */}
      <div className="absolute bottom-4 left-5 right-5 flex justify-between items-end">
        <span className="text-white/80 text-xs tracking-widest font-display">{label}</span>
        <span className="text-white/60 text-xs">•••• 4219</span>
      </div>
      {/* Contactless icon */}
      <div className="absolute top-5 right-5 opacity-60">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          {[6, 10, 14].map(r => (
            <path key={r} d={`M${12-r/2} 4 A${r} ${r} 0 0 1 ${12+r/2} ${4+r}`} stroke="white" strokeWidth="1.5" fill="none" />
          ))}
        </svg>
      </div>
    </motion.div>
  )
}

const stats = [
  { value: '12M+', label: 'Members' },
  { value: '₹500Cr', label: 'Rewards Given' },
  { value: '4.8★', label: 'App Rating' },
  { value: '99.9%', label: 'Secure' },
]

export default function HeroSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  return (
    <section
  ref={containerRef}
  className="relative isolate min-h-screen flex items-center overflow-hidden grid-texture bg-black z-10"
  id="hero"
>
      {/* Layered background blobs */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 pointer-events-none">
        <div className="blob absolute w-[600px] h-[600px] -top-20 -left-20 opacity-20"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent 70%)' }} />
        <div className="blob absolute w-[500px] h-[500px] top-1/3 right-0 opacity-15"
          style={{ background: 'radial-gradient(circle, #3B82F6, transparent 70%)' }} />
        <div className="blob absolute w-[400px] h-[400px] bottom-0 left-1/3 opacity-10"
          style={{ background: 'radial-gradient(circle, #A78BFA, transparent 70%)' }} />
      </motion.div>

      {/* Particle dots */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${10 + (i * 4.5) % 80}%`,
            top: `${10 + (i * 7) % 80}%`,
            background: i % 2 === 0 ? '#8B5CF6' : '#3B82F6',
            opacity: 0.2 + (i % 3) * 0.1,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 3 + i % 3, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}

      <motion.div
  style={{ y: yText }}
  className="relative z-20 max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-16 w-full"
>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-body tracking-widest uppercase glass neon-border"
              style={{ color: 'rgba(167,139,250,0.9)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              India's Most Premium Credit Club
            </motion.div>

            {/* Hero title */}
            <motion.h1 variants={fadeUp} className="hero-title font-display font-bold text-white">
              Where{' '}
              <span className="gradient-text">Good Credit</span>
              {' '}Gets Rewarded
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={fadeUp}
              className="text-lg md:text-xl font-body max-w-lg leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.55)' }}
            >
              Pay credit card bills. Earn exclusive rewards. Live the CRED life — only for those with a credit score above 750.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <motion.button
                className="px-8 py-4 rounded-full font-body font-semibold text-white relative overflow-hidden shine neopop-btn"
                style={{
                  background: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)',
                  boxShadow: '0 6px 0px #4C1D95, 0 8px 30px rgba(139,92,246,0.45)',
                  fontSize: '1rem'
                }}
                whileHover={{ scale: 1.04, y: -2, boxShadow: '0 10px 0px #4C1D95, 0 14px 40px rgba(139,92,246,0.5)' }}
                whileTap={{ scale: 0.97, y: 3, boxShadow: '0 3px 0px #4C1D95, 0 4px 15px rgba(139,92,246,0.3)' }}
              >
                Get Started Free
              </motion.button>
              <motion.button
                className="px-8 py-4 rounded-full font-body font-medium glass neon-border"
                style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem' }}
                whileHover={{ scale: 1.03, color: '#fff' }}
                whileTap={{ scale: 0.97 }}
              >
                Watch Demo →
              </motion.button>
            </motion.div>

            {/* Stats row */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
              {stats.map(({ value, label }) => (
                <div key={label} className="space-y-1">
                  <div className="text-2xl font-display font-bold gradient-text">{value}</div>
                  <div className="text-xs font-body" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Cards */}
          <div className="relative h-[420px] hidden lg:block">
            <FloatingWrapper y={14} duration={8} delay={0} className="absolute top-0 right-0">
              <CreditCard
                gradient="linear-gradient(135deg, #1a0a2e 0%, #4C1D95 50%, #5B21B6 100%)"
                delay={0.5}
                chipColor="#F59E0B"
                label="CRED BLACK"
              />
            </FloatingWrapper>
            <FloatingWrapper y={10} duration={10} delay={1} className="absolute bottom-8 right-28">
              <CreditCard
                gradient="linear-gradient(135deg, #0c1445 0%, #1d3a8f 50%, #1e40af 100%)"
                delay={0.7}
                chipColor="#A78BFA"
                label="CRED GOLD"
              />
            </FloatingWrapper>
            <FloatingWrapper y={18} duration={6} delay={0.5} className="absolute top-20 left-0">
              <CreditCard
                gradient="linear-gradient(135deg, #0d1f12 0%, #065f46 50%, #064e3b 100%)"
                delay={0.9}
                chipColor="#34D399"
                label="CRED PAY"
              />
            </FloatingWrapper>

            {/* Glow behind cards */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139,92,246,0.15) 0%, transparent 70%)' }} />
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: 'rgba(255,255,255,0.3)' }}
      >
        <span className="text-xs tracking-widest uppercase font-body">Scroll</span>
        <div className="w-px h-10 relative overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
          <motion.div
            animate={{ y: [-40, 40] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-full h-1/2"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(139,92,246,0.8), transparent)' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
