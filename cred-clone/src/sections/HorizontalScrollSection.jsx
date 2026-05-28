import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FadeUp } from '../components/AnimationWrappers'

const slides = [
  {
    title: 'Premium Rewards',
    desc: 'Unlock experiences money can\'t ordinarily buy. Luxury hotels, gourmet dining, exclusive concerts.',
    emoji: '🏆',
    gradient: 'linear-gradient(135deg, #1a0a2e 0%, #4C1D95 100%)',
    accent: '#8B5CF6',
    stat: '₹500Cr+',
    statLabel: 'Rewards Distributed'
  },
  {
    title: 'Fort Knox Security',
    desc: 'Military-grade 256-bit encryption. Every transaction monitored. Zero fraud, guaranteed.',
    emoji: '🛡️',
    gradient: 'linear-gradient(135deg, #0c1445 0%, #1e3a8a 100%)',
    accent: '#3B82F6',
    stat: '0',
    statLabel: 'Fraud Incidents'
  },
  {
    title: 'Real Cashback',
    desc: 'Not points. Not vouchers. Actual money back in your bank. Every single time you pay.',
    emoji: '💸',
    gradient: 'linear-gradient(135deg, #042f2e 0%, #065f46 100%)',
    accent: '#10B981',
    stat: '5%',
    statLabel: 'Average Cashback'
  },
  {
    title: 'Instant UPI',
    desc: 'The fastest UPI in India. Pay anyone, anywhere, in milliseconds with premium reliability.',
    emoji: '⚡',
    gradient: 'linear-gradient(135deg, #1c1917 0%, #92400e 100%)',
    accent: '#F59E0B',
    stat: '0.2s',
    statLabel: 'Transfer Speed'
  },
  {
    title: 'CRED Coins',
    desc: 'A premium currency ecosystem. Earn coins, spend them on luxury, and flex your elite status.',
    emoji: '🪙',
    gradient: 'linear-gradient(135deg, #2d1b69 0%, #7c3aed 100%)',
    accent: '#A78BFA',
    stat: '10M+',
    statLabel: 'Coins Distributed Daily'
  },
  {
    title: 'Black Cards',
    desc: 'Exclusive credit card benefits, travel perks, and concierge service — reserved for CRED members.',
    emoji: '💳',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
    accent: '#94A3B8',
    stat: 'Black',
    statLabel: 'Member Tier'
  },
]

export default function HorizontalScrollSection() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    let gsap, ScrollTrigger
    const setup = async () => {
      try {
        const gsapModule = await import('gsap')
        const stModule = await import('gsap/ScrollTrigger')
        gsap = gsapModule.gsap || gsapModule.default
        ScrollTrigger = stModule.ScrollTrigger
        gsap.registerPlugin(ScrollTrigger)

        if (!sectionRef.current || !trackRef.current) return

        const cards = trackRef.current.children
        const totalWidth = trackRef.current.scrollWidth - window.innerWidth + 80

        gsap.to(trackRef.current, {
          x: -totalWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${totalWidth * 1.2}`,
            scrub: 1.2,
            pin: true,
            anticipatePin: 1,
          }
        })
      } catch (e) {
        console.log('GSAP not loaded yet:', e.message)
      }
    }
    setup()
    return () => {
      try {
        if (window.ScrollTrigger) window.ScrollTrigger.getAll().forEach(t => t.kill())
      } catch (e) {}
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden" id="showcase">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Header */}
        <div className="px-6 md:px-10 mb-10 flex-shrink-0">
          <div className="max-w-7xl mx-auto">
            <FadeUp>
              <div className="flex items-end justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border text-xs font-body tracking-widest uppercase mb-4"
                    style={{ color: 'rgba(167,139,250,0.8)' }}>
                    ✦ Feature Showcase
                  </div>
                  <h2 className="section-title font-display font-bold text-white">
                    Everything, <span className="gradient-text">Elevated</span>
                  </h2>
                </div>
                <p className="hidden md:block text-sm font-body pb-2" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  Scroll to explore →
                </p>
              </div>
            </FadeUp>
          </div>
        </div>

        {/* Cards track */}
        <div ref={trackRef} className="flex gap-6 px-6 md:px-10" style={{ willChange: 'transform' }}>
          {slides.map(({ title, desc, emoji, gradient, accent, stat, statLabel }) => (
            <motion.div
              key={title}
              className="flex-shrink-0 w-80 md:w-96 h-72 md:h-80 rounded-3xl relative overflow-hidden shine glass-strong"
              style={{ border: `1px solid ${accent}25` }}
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="absolute inset-0" style={{ background: gradient }} />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 60%)' }} />

              <div className="relative z-10 p-7 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                    style={{ background: `${accent}20` }}>
                    {emoji}
                  </div>
                  <div className="text-right">
                    <div className="font-display font-bold text-2xl" style={{ color: accent }}>{stat}</div>
                    <div className="text-xs font-body mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{statLabel}</div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-bold text-white text-2xl mb-2">{title}</h3>
                  <p className="text-sm font-body leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{desc}</p>
                </div>

                <div className="flex items-center gap-2 text-xs font-body font-medium" style={{ color: accent }}>
                  <span>Explore feature</span>
                  <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
