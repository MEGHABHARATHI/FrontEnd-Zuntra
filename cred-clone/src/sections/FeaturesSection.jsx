import { motion } from 'framer-motion'
import { staggerContainer, fadeUp, viewportOnce } from '../animations/variants'
import { FadeUp } from '../components/AnimationWrappers'

const features = [
  {
    icon: '💳',
    title: 'Bill Payments',
    desc: 'Pay all your credit card bills in one tap. Zero fees, instant confirmation, and smart reminders.',
    tag: 'Core',
    color: '#8B5CF6',
    bg: 'rgba(139,92,246,0.08)',
  },
  {
    icon: '🏆',
    title: 'CRED Rewards',
    desc: 'Earn exclusive CRED coins with every payment. Redeem them for luxury brands and premium experiences.',
    tag: 'Popular',
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
  },
  {
    icon: '💸',
    title: 'Instant Cashback',
    desc: 'Real cashback directly to your bank account — not points, not vouchers. Actual money.',
    tag: 'New',
    color: '#10B981',
    bg: 'rgba(16,185,129,0.08)',
  },
  {
    icon: '⚡',
    title: 'CRED UPI',
    desc: 'Fastest UPI payments with a premium experience. Tap, scan, done. No friction, no hassle.',
    tag: 'Fast',
    color: '#3B82F6',
    bg: 'rgba(59,130,246,0.08)',
  },
  {
    icon: '📊',
    title: 'Credit Score',
    desc: 'Track your CIBIL score in real-time. Get personalised tips to improve it every month.',
    tag: 'Smart',
    color: '#EC4899',
    bg: 'rgba(236,72,153,0.08)',
  },
  {
    icon: '🪙',
    title: 'CRED Coins',
    desc: 'A premium loyalty currency. Earn, collect, and spend your coins across 1,000+ partners.',
    tag: 'Exclusive',
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
  },
]

function FeatureCard({ icon, title, desc, tag, color, bg, index }) {
  return (
    <motion.div
      variants={fadeUp}
      className="relative glass rounded-3xl p-6 neon-border group overflow-hidden shine"
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ '--card-color': color }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
        style={{ background: `radial-gradient(ellipse 60% 50% at 50% 0%, ${color}15 0%, transparent 70%)` }} />

      {/* Tag */}
      <div className="flex justify-between items-start mb-5">
        <motion.div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
          style={{ background: bg }}
          whileHover={{ scale: 1.15, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          {icon}
        </motion.div>
        <span className="text-xs font-body font-medium px-3 py-1 rounded-full"
          style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
          {tag}
        </span>
      </div>

      <h3 className="font-display font-bold text-white text-xl mb-2">{title}</h3>
      <p className="text-sm font-body leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{desc}</p>

      {/* Arrow */}
      <motion.div
        className="mt-4 flex items-center gap-2 text-xs font-body font-medium"
        style={{ color }}
        initial={{ x: 0 }}
        whileHover={{ x: 4 }}
      >
        Learn more <span>→</span>
      </motion.div>
    </motion.div>
  )
}

export default function FeaturesSection() {
  return (
    <section className="relative py-28 md:py-40 overflow-hidden" id="features">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob absolute w-[500px] h-[500px] bottom-0 left-0 opacity-08"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section header */}
        <FadeUp className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border text-xs font-body tracking-widest uppercase mb-6"
            style={{ color: 'rgba(167,139,250,0.8)' }}>
            ✦ Everything You Need
          </div>
          <h2 className="section-title font-display font-bold text-white mb-4">
            Built for the{' '}
            <span className="gradient-text">Financially Elite</span>
          </h2>
          <p className="text-base font-body" style={{ color: 'rgba(255,255,255,0.45)' }}>
            A complete financial ecosystem, designed for people who take their money seriously.
          </p>
        </FadeUp>

        {/* Features grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
