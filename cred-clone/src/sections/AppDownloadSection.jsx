import { motion } from 'framer-motion'
import { FadeUp, FloatingWrapper } from '../components/AnimationWrappers'
import { RiAppleLine, RiGooglePlayLine, RiQrCodeLine } from 'react-icons/ri'

export default function AppDownloadSection() {
  return (
    <section className="relative py-28 md:py-40 overflow-hidden" id="download">
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob absolute w-full h-full opacity-05"
          style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 50%, #8B5CF6, transparent 60%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="glass-strong rounded-3xl p-8 md:p-16 neon-border relative overflow-hidden">
          {/* Inner glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(139,92,246,0.08), transparent 60%)' }} />

          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <FadeUp className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border text-xs font-body tracking-widest uppercase"
                style={{ color: 'rgba(167,139,250,0.8)' }}>📱 Download Now</div>
              <h2 className="section-title font-display font-bold text-white">
                The App That{' '}
                <span className="gradient-text">Pays You Back</span>
              </h2>
              <p className="text-lg font-body leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                Join 12 million members already earning rewards. Available on iOS and Android — completely free.
              </p>

              <div className="flex flex-wrap gap-4">
                {[
                  { icon: RiAppleLine, label: 'Download on', sublabel: 'App Store', color: '#fff' },
                  { icon: RiGooglePlayLine, label: 'Get it on', sublabel: 'Google Play', color: '#34D399' },
                ].map(({ icon: Icon, label, sublabel, color }) => (
                  <motion.button
                    key={sublabel}
                    className="flex items-center gap-3 px-6 py-4 rounded-2xl glass neon-border"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Icon size={22} style={{ color }} />
                    <div className="text-left">
                      <p className="text-xs font-body" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</p>
                      <p className="text-sm font-body font-semibold text-white">{sublabel}</p>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* QR Code placeholder */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl glass flex items-center justify-center neon-border">
                  <RiQrCodeLine size={36} style={{ color: 'rgba(167,139,250,0.7)' }} />
                </div>
                <div>
                  <p className="text-sm font-body font-medium text-white">Scan to Download</p>
                  <p className="text-xs font-body mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                    Point your camera at the QR code
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Right: Phone mockups */}
            <div className="relative flex items-center justify-center h-[400px]">
              {/* Main phone */}
              <FloatingWrapper y={12} duration={7} className="relative z-10">
                <div className="w-44 h-80 rounded-3xl glass-strong relative overflow-hidden shine"
                  style={{ border: '2px solid rgba(255,255,255,0.1)', boxShadow: '0 30px 60px rgba(0,0,0,0.6)' }}>
                  {/* Screen */}
                  <div className="absolute inset-2 rounded-2xl overflow-hidden"
                    style={{ background: 'linear-gradient(180deg, #0a0015 0%, #1a0a2e 100%)' }}>
                    {/* Notch */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-black rounded-full" />
                    {/* App UI mockup */}
                    <div className="pt-8 px-3 space-y-2">
                      <div className="text-center mb-4">
                        <div className="font-display font-bold text-white text-lg gradient-text">CRED</div>
                      </div>
                      {/* Balance card */}
                      <div className="rounded-xl p-3" style={{ background: 'rgba(139,92,246,0.15)' }}>
                        <p className="text-xs text-white/50 font-body">Total Rewards</p>
                        <p className="font-display font-bold text-white text-xl">₹4,200</p>
                      </div>
                      {[1,2,3].map(i => (
                        <div key={i} className="flex items-center gap-2 rounded-lg p-2"
                          style={{ background: 'rgba(255,255,255,0.04)' }}>
                          <div className="w-6 h-6 rounded-lg" style={{ background: 'rgba(139,92,246,0.2)' }} />
                          <div className="flex-1">
                            <div className="h-1.5 rounded-full bg-white/20 mb-1" style={{ width: `${60 + i * 15}%` }} />
                            <div className="h-1 rounded-full bg-white/10" style={{ width: `${40 + i * 10}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </FloatingWrapper>

              {/* Background phone */}
              <FloatingWrapper y={8} duration={9} delay={1} className="absolute -right-4 top-8 opacity-60">
                <div className="w-36 h-64 rounded-3xl glass relative overflow-hidden"
                  style={{ border: '1.5px solid rgba(255,255,255,0.07)', transform: 'rotate(8deg)' }}>
                  <div className="absolute inset-1.5 rounded-2xl"
                    style={{ background: 'linear-gradient(180deg, #0c1445 0%, #1e3a8a 100%)' }} />
                </div>
              </FloatingWrapper>

              {/* Glow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-20 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.3), transparent 70%)', filter: 'blur(20px)' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
