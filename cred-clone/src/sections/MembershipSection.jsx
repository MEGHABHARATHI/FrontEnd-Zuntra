import { motion } from 'framer-motion'
import { RevealOnScroll, FadeUp } from '../components/AnimationWrappers'
import { staggerContainer, fadeUp, viewportOnce } from '../animations/variants'

const perks = [
  { icon: '🏆', title: 'Exclusive Rewards', desc: 'Access to luxury brand offers, travel deals, and premium experiences' },
  { icon: '💳', title: 'Zero Fees', desc: 'Pay all your credit card bills without any platform charges' },
  { icon: '🔒', title: 'Bank-Grade Security', desc: '256-bit encryption with zero fraud liability guarantee' },
  { icon: '📈', title: 'Credit Score Boost', desc: 'Improve your CIBIL score with timely payment tracking' },
]

export default function MembershipSection() {
  return (
    <section className="relative py-28 md:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob absolute w-[700px] h-[400px] top-0 right-0 opacity-10"
          style={{ background: 'radial-gradient(ellipse, #8B5CF6, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: Visual */}
          <RevealOnScroll direction="left">
            <div className="relative">
              {/* Membership card mockup */}
              <div className="relative glass-strong rounded-3xl p-8 neon-border overflow-hidden shine">
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.06) 0%, rgba(59,130,246,0.03) 100%)' }} />
                
                <div className="relative z-10 space-y-6">
                  {/* Card header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase font-body" style={{ color: 'rgba(167,139,250,0.7)' }}>
                        Member Since
                      </p>
                      <p className="text-white font-display font-semibold mt-1">2024</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-display font-bold gradient-text">CRED</div>
                      <div className="text-xs tracking-widest" style={{ color: 'rgba(255,255,255,0.3)' }}>BLACK</div>
                    </div>
                  </div>

                  {/* Score circle */}
                  <div className="flex items-center gap-6">
                    <div className="relative w-20 h-20">
                      <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                        <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                        <motion.circle
                          cx="40" cy="40" r="34" fill="none"
                          stroke="url(#scoreGrad)" strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={`${2 * Math.PI * 34 * 0.82} ${2 * Math.PI * 34}`}
                          initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                          whileInView={{ strokeDashoffset: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                        />
                        <defs>
                          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#8B5CF6" />
                            <stop offset="100%" stopColor="#60A5FA" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-display font-bold text-white text-xl">820</span>
                      </div>
                    </div>
                    <div>
                      <p className="font-display font-semibold text-white text-2xl">Excellent</p>
                      <p className="text-sm font-body mt-1" style={{ color: 'rgba(255,255,255,0.45)' }}>CIBIL Credit Score</p>
                    </div>
                  </div>

                  {/* Perks row */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {['₹24,500', '6.2k', 'Gold'].map((val, i) => (
                      <div key={i} className="glass rounded-xl p-3 text-center">
                        <p className="font-display font-bold text-white text-lg">{val}</p>
                        <p className="text-xs font-body mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                          {['Cashback', 'Coins', 'Tier'][i]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 glass-strong rounded-2xl p-4 flex items-center gap-3 neon-border"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: 'rgba(139,92,246,0.15)' }}>🎁</div>
                <div>
                  <p className="text-white font-body font-medium text-sm">New Reward!</p>
                  <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>₹500 Amazon voucher</p>
                </div>
              </motion.div>
            </div>
          </RevealOnScroll>

          {/* Right: Text */}
          <RevealOnScroll direction="right">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border text-xs font-body tracking-widest uppercase"
                  style={{ color: 'rgba(167,139,250,0.8)' }}>
                  ✦ Members Only
                </div>
                <h2 className="section-title font-display font-bold text-white">
                  A Club Worth{' '}
                  <span className="gradient-text">Belonging To</span>
                </h2>
                <p className="text-lg font-body leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  CRED is not for everyone. Entry requires a credit score above 750 — ensuring you're surrounded by financially responsible, high-trust individuals.
                </p>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="space-y-4"
              >
                {perks.map(({ icon, title, desc }) => (
                  <motion.div
                    key={title}
                    variants={fadeUp}
                    className="flex items-start gap-4 glass rounded-2xl p-4 neon-border group"
                    whileHover={{ x: 4, borderColor: 'rgba(139,92,246,0.4)' }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: 'rgba(139,92,246,0.1)' }}>{icon}</div>
                    <div>
                      <p className="font-body font-semibold text-white text-sm">{title}</p>
                      <p className="text-xs mt-1 leading-relaxed font-body" style={{ color: 'rgba(255,255,255,0.45)' }}>{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  )
}
