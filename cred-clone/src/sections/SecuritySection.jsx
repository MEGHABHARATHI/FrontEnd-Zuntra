import { motion } from 'framer-motion'
import { RevealOnScroll, FadeUp, FloatingWrapper } from '../components/AnimationWrappers'
import { staggerContainer, fadeUp, viewportOnce } from '../animations/variants'

const securityFeatures = [
  { icon: '🔐', title: '256-bit Encryption', desc: 'Military-grade TLS encryption on every transaction' },
  { icon: '👁️', title: 'Fraud Detection', desc: 'AI-powered real-time anomaly detection' },
  { icon: '🛡️', title: 'Zero Liability', desc: 'Full protection against unauthorized transactions' },
  { icon: '🔑', title: 'Biometric Auth', desc: 'Face ID and fingerprint for every payment' },
]

export default function SecuritySection() {
  return (
    <section className="relative py-28 md:py-40 overflow-hidden" id="security">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob absolute w-[700px] h-[700px] -bottom-40 left-1/2 -translate-x-1/2 opacity-08"
          style={{ background: 'radial-gradient(circle, #3B82F6, transparent 60%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: Text */}
          <RevealOnScroll direction="left">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border text-xs font-body tracking-widest uppercase"
                style={{ color: 'rgba(96,165,250,0.8)' }}>🛡️ Security First</div>
              <h2 className="section-title font-display font-bold text-white">
                Fort Knox Level{' '}
                <span style={{
                  background: 'linear-gradient(135deg, #60A5FA, #3B82F6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>Protection</span>
              </h2>
              <p className="text-lg font-body leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Your financial data is our highest priority. We use the same encryption protocols as top-tier banks, with additional AI-powered fraud detection running 24/7.
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {securityFeatures.map(({ icon, title, desc }) => (
                  <motion.div
                    key={title}
                    variants={fadeUp}
                    className="glass rounded-2xl p-4 neon-border group"
                    style={{ borderColor: 'rgba(59,130,246,0.2)' }}
                    whileHover={{ borderColor: 'rgba(59,130,246,0.5)', y: -2 }}
                  >
                    <div className="text-2xl mb-2">{icon}</div>
                    <p className="font-body font-semibold text-white text-sm mb-1">{title}</p>
                    <p className="text-xs font-body" style={{ color: 'rgba(255,255,255,0.4)' }}>{desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </RevealOnScroll>

          {/* Right: Shield visual */}
          <RevealOnScroll direction="right">
            <div className="relative flex items-center justify-center h-[400px]">
              {/* Pulsing rings */}
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full border"
                  style={{
                    width: 120 + i * 90,
                    height: 120 + i * 90,
                    borderColor: `rgba(59,130,246,${0.15 - i * 0.03})`,
                  }}
                  animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                />
              ))}

              {/* Shield center */}
              <FloatingWrapper y={8} duration={5}>
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)',
                      filter: 'blur(20px)'
                    }} />
                  <motion.div
                    className="relative w-24 h-24 rounded-full flex items-center justify-center glass-strong"
                    style={{ border: '2px solid rgba(59,130,246,0.5)' }}
                    animate={{ boxShadow: ['0 0 20px rgba(59,130,246,0.2)', '0 0 60px rgba(59,130,246,0.4)', '0 0 20px rgba(59,130,246,0.2)'] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  >
                    <span className="text-5xl">🛡️</span>
                  </motion.div>
                </div>
              </FloatingWrapper>

              {/* Floating security labels */}
              {[
                { label: 'Encrypted', top: '10%', right: '5%', color: '#60A5FA' },
                { label: 'Verified', bottom: '20%', left: '5%', color: '#34D399' },
                { label: '2FA Active', top: '50%', right: '0%', color: '#A78BFA' },
              ].map(({ label, top, bottom, left, right, color }) => (
                <motion.div
                  key={label}
                  className="absolute glass rounded-xl px-3 py-2 text-xs font-body font-medium flex items-center gap-2"
                  style={{ top, bottom, left, right, color, border: `1px solid ${color}25` }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, delay: Math.random() }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: color }} />
                  {label}
                </motion.div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  )
}
