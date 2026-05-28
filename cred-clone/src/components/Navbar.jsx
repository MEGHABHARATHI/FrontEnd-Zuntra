import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { staggerContainer, fadeUp } from '../animations/variants'

const navLinks = ['Products', 'Rewards', 'Security', 'Members', 'Blog']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-0 left-0 right-0 z-[99999] transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(3,3,3,0.8)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="font-display font-bold text-white text-2xl tracking-tight"
            style={{ letterSpacing: '-0.04em' }}
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <span className="gradient-text">CRED</span>
          </motion.a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link}
                href="#"
                className="text-sm font-body relative group"
                style={{ color: 'rgba(255,255,255,0.6)' }}
                whileHover={{ color: 'rgba(255,255,255,0.95)' }}
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                  style={{ background: 'linear-gradient(90deg, #8B5CF6, #60A5FA)' }} />
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <motion.button
              className="px-6 py-2.5 rounded-full text-sm font-body font-medium neopop-btn shine"
              style={{
                background: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)',
                color: '#fff',
                boxShadow: '0 4px 20px rgba(139,92,246,0.4), 0 4px 0px #5B21B6',
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(139,92,246,0.5), 0 4px 0px #5B21B6' }}
              whileTap={{ scale: 0.97, y: 2, boxShadow: '0 2px 10px rgba(139,92,246,0.3), 0 2px 0px #5B21B6' }}
            >
              Join CRED
            </motion.button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 z-[1001]"
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{
                  rotate: mobileOpen && i === 0 ? 45 : mobileOpen && i === 2 ? -45 : 0,
                  y: mobileOpen && i === 0 ? 8 : mobileOpen && i === 2 ? -8 : 0,
                  opacity: mobileOpen && i === 1 ? 0 : 1,
                  width: mobileOpen && i === 1 ? 0 : '100%',
                }}
                transition={{ duration: 0.3 }}
                className="block h-px rounded-full"
                style={{ width: 24, background: 'rgba(255,255,255,0.8)' }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[999] flex flex-col items-center justify-center md:hidden"
            style={{
              background: 'rgba(3,3,3,0.97)',
              backdropFilter: 'blur(40px)',
            }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center gap-8"
              onClick={(e) => e.stopPropagation()}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link}
                  href="#"
                  variants={fadeUp}
                  custom={i}
                  className="font-display text-4xl font-semibold text-white hover:gradient-text transition-all"
                  onClick={() => setMobileOpen(false)}
                  style={{ letterSpacing: '-0.03em' }}
                >
                  {link}
                </motion.a>
              ))}
              <motion.button
                variants={fadeUp}
                className="mt-4 px-8 py-3 rounded-full font-body font-medium text-white"
                style={{
                  background: 'linear-gradient(135deg, #8B5CF6, #6366F1)',
                  boxShadow: '0 4px 20px rgba(139,92,246,0.4)',
                }}
                onClick={() => setMobileOpen(false)}
              >
                Join CRED
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
