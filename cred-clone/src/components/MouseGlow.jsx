import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function MouseGlow() {
  const rawX = useMotionValue(-300)
  const rawY = useMotionValue(-300)
  const x = useSpring(rawX, { stiffness: 60, damping: 20 })
  const y = useSpring(rawY, { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (window.innerWidth < 768) return
    const onMove = (e) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [rawX, rawY])

  return (
    <motion.div
      style={{
        x, y,
        translateX: '-50%',
        translateY: '-50%',
        position: 'fixed',
        top: 0, left: 0,
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(59,130,246,0.06) 40%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 1,
        filter: 'blur(20px)',
      }}
    />
  )
}
