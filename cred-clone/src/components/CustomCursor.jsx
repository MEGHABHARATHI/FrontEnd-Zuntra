import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const dotX = useMotionValue(0)
  const dotY = useMotionValue(0)
  const ringX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 })
  const ringY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 })
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const ringXRaw = useRef(useMotionValue(0))
  const ringYRaw = useRef(useMotionValue(0))
  const rX = useSpring(ringXRaw.current, { stiffness: 120, damping: 18 })
  const rY = useSpring(ringYRaw.current, { stiffness: 120, damping: 18 })

  useEffect(() => {
    if (window.innerWidth < 768) return

    const onMove = (e) => {
      dotX.set(e.clientX)
      dotY.set(e.clientY)
      ringXRaw.current.set(e.clientX)
      ringYRaw.current.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const onOver = (e) => {
      const el = e.target.closest('a, button, [data-cursor-hover]')
      setHovered(!!el)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [dotX, dotY, visible])

  if (typeof window !== 'undefined' && window.innerWidth < 768) return null

  return (
    <>
      {/* Dot */}
      <motion.div
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovered ? 0 : 1, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
        className="cursor-dot fixed top-0 left-0 z-[99999] pointer-events-none"
      />
      {/* Ring */}
      <motion.div
        style={{ x: rX, y: rY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovered ? 56 : 36,
          height: hovered ? 56 : 36,
          opacity: visible ? 1 : 0,
          background: hovered ? 'rgba(139,92,246,0.08)' : 'transparent',
          borderColor: hovered ? 'rgba(139,92,246,0.6)' : 'rgba(167,139,250,0.4)',
        }}
        transition={{ duration: 0.2 }}
        className="cursor-ring fixed top-0 left-0 z-[99998] pointer-events-none rounded-full border"
      />
    </>
  )
}
