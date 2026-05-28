import { motion } from 'framer-motion'
import { RiTwitterXLine, RiInstagramLine, RiLinkedinLine, RiYoutubeLine } from 'react-icons/ri'
import { staggerContainer, fadeUp, viewportOnce } from '../animations/variants'

const footerLinks = {
  Company: ['About', 'Careers', 'Press', 'Blog', 'Partners'],
  Product: ['Rewards', 'Credit Score', 'UPI Payments', 'CRED Pay', 'Cashback'],
  Support: ['Help Centre', 'Contact Us', 'Security', 'Trust & Safety', 'Status'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Licenses'],
}

const socials = [
  { icon: RiTwitterXLine, label: 'Twitter' },
  { icon: RiInstagramLine, label: 'Instagram' },
  { icon: RiLinkedinLine, label: 'LinkedIn' },
  { icon: RiYoutubeLine, label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-10 overflow-hidden border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
      {/* Background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top: Logo + Links */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16"
        >
          {/* Brand */}
          <motion.div variants={fadeUp} className="col-span-2 md:col-span-1 space-y-4">
            <div className="font-display font-bold text-3xl gradient-text" style={{ letterSpacing: '-0.04em' }}>CRED</div>
            <p className="text-sm font-body leading-relaxed" style={{ color: 'rgba(255,255,255,0.35)' }}>
              India's most premium credit card payment and rewards platform.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl glass flex items-center justify-center neon-border"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                  whileHover={{ scale: 1.12, color: '#A78BFA', borderColor: 'rgba(139,92,246,0.5)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div key={category} variants={fadeUp} className="space-y-4">
              <h4 className="text-xs font-body font-semibold tracking-widest uppercase"
                style={{ color: 'rgba(255,255,255,0.3)' }}>{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-sm font-body"
                      style={{ color: 'rgba(255,255,255,0.45)' }}
                      whileHover={{ color: 'rgba(167,139,250,0.9)', x: 2 }}
                      transition={{ duration: 0.15 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          <p className="text-xs font-body" style={{ color: 'rgba(255,255,255,0.25)' }}>
            © 2024 CRED Clone. Built for portfolio purposes. Not affiliated with CRED.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-body" style={{ color: 'rgba(255,255,255,0.25)' }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
