import { useRef, useEffect, useCallback } from 'react'
import { useMotionValue, useSpring, useTransform } from 'framer-motion'

// ===== MOUSE POSITION HOOK =====
export function useMousePosition() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [x, y])

  return { x, y }
}

// ===== SMOOTH MOUSE FOLLOW HOOK =====
export function useSmoothMouse(stiffness = 100, damping = 20) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness, damping })
  const springY = useSpring(mouseY, { stiffness, damping })

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return { springX, springY }
}

// ===== CARD TILT HOOK =====
export function useCardTilt(intensity = 15) {
  const ref = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 20 })

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const mouseX = e.clientX - centerX
    const mouseY = e.clientY - centerY
    const rx = -(mouseY / (rect.height / 2)) * intensity
    const ry = (mouseX / (rect.width / 2)) * intensity
    rotateX.set(rx)
    rotateY.set(ry)
  }, [intensity, rotateX, rotateY])

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0)
    rotateY.set(0)
  }, [rotateX, rotateY])

  return { ref, springRotateX, springRotateY, handleMouseMove, handleMouseLeave }
}

// ===== MAGNETIC BUTTON HOOK =====
export function useMagnetic(strength = 30) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 15 })
  const springY = useSpring(y, { stiffness: 200, damping: 15 })

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * (strength / 100))
    y.set((e.clientY - cy) * (strength / 100))
  }, [x, y, strength])

  const handleMouseLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return { ref, springX, springY, handleMouseMove, handleMouseLeave }
}

// ===== COUNT UP HOOK =====
export function useCountUp(target, duration = 2000, start = false) {
  const ref = useRef(null)

  useEffect(() => {
    if (!start || !ref.current) return
    const startTime = Date.now()
    const startVal = 0

    const update = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      const current = Math.floor(startVal + (target - startVal) * eased)
      if (ref.current) ref.current.textContent = current.toLocaleString()
      if (progress < 1) requestAnimationFrame(update)
    }
    requestAnimationFrame(update)
  }, [target, duration, start])

  return ref
}
