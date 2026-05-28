import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { staggerContainer, fadeUp, viewportOnce } from '../animations/variants'
import { FadeUp } from '../components/AnimationWrappers'

function CountUp({ target, suffix = '', prefix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}

const stats = [
  { value: 12, suffix: 'M+', prefix: '', label: 'Members', desc: 'and growing every day' },
  { value: 500, suffix: 'Cr+', prefix: '₹', label: 'Rewards', desc: 'distributed to members' },
  { value: 48, suffix: '/5', prefix: '', label: 'Rating', desc: 'on App Store & Play Store', display: '4.8' },
  { value: 9999, suffix: '%', prefix: '', label: 'Secure', desc: 'payment success rate', display: '99.99' },
]

const testimonials = [
  {
    name: 'Rohan Mehta',
    handle: '@rohanm_blr',
    city: 'Bangalore',
    avatar: 'RM',
    avatarColor: '#8B5CF6',
    text: 'CRED changed how I handle my finances. The rewards are insane — I got a ₹10,000 Taj voucher just from paying my bills!',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    handle: '@priya_delhi',
    city: 'Delhi',
    avatar: 'PS',
    avatarColor: '#3B82F6',
    text: 'The UI is just *chef\'s kiss*. No other fintech app comes close. Plus the cashback hits directly in my account.',
    rating: 5,
  },
  {
    name: 'Arjun Nair',
    handle: '@arjun.nair',
    city: 'Mumbai',
    avatar: 'AN',
    avatarColor: '#10B981',
    text: 'Been using CRED for 3 years. My credit score went from 710 to 820. The tracking and reminders are genuinely helpful.',
    rating: 5,
  },
  {
    name: 'Kavitha Rao',
    handle: '@kavitha.tech',
    city: 'Hyderabad',
    avatar: 'KR',
    avatarColor: '#F59E0B',
    text: 'If you have a good credit score and aren\'t on CRED, you\'re literally leaving money on the table. Premium experience all the way.',
    rating: 5,
  },
]

export default function StatsTestimonialsSection() {
  return (
    <section className="relative py-28 md:py-40 overflow-hidden" id="members">
      <div className="absolute inset-0 pointer-events-none">
        <div className="blob absolute w-[600px] h-[300px] top-0 left-1/2 -translate-x-1/2 opacity-10"
          style={{ background: 'radial-gradient(ellipse, #8B5CF6, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 space-y-24">
        {/* Stats */}
        <div>
          <FadeUp className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border text-xs font-body tracking-widest uppercase mb-4"
              style={{ color: 'rgba(167,139,250,0.8)' }}>✦ By The Numbers</div>
            <h2 className="section-title font-display font-bold text-white">
              The <span className="gradient-text">CRED Effect</span>
            </h2>
          </FadeUp>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map(({ value, suffix, prefix, label, desc, display }) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="glass rounded-3xl p-6 text-center neon-border group"
                whileHover={{ y: -4, scale: 1.02 }}
              >
                <div className="text-4xl md:text-5xl font-display font-bold mb-2 gradient-text">
                  {display ? display : <CountUp target={value} suffix={suffix} prefix={prefix} />}
                  {display && suffix}
                </div>
                <div className="font-body font-semibold text-white mb-1">{label}</div>
                <div className="text-xs font-body" style={{ color: 'rgba(255,255,255,0.35)' }}>{desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Testimonials */}
        <div>
          <FadeUp className="text-center mb-16">
            <h2 className="section-title font-display font-bold text-white">
              Loved by <span className="gradient-text">Millions</span>
            </h2>
          </FadeUp>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
            className="pb-12"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <motion.div
                  className="glass rounded-3xl p-6 neon-border h-full"
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-sm font-body leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-display font-bold"
                      style={{ background: `${t.avatarColor}20`, border: `1px solid ${t.avatarColor}30`, color: t.avatarColor }}>
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-body font-semibold text-white">{t.name}</p>
                      <p className="text-xs font-body" style={{ color: 'rgba(255,255,255,0.35)' }}>
                        {t.handle} · {t.city}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
