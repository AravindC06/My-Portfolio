import { createContext, useContext, useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'
import { motion } from '../lib/motion'

const LenisContext = createContext(null)

export function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 })
    const root = document.documentElement
    const smoothed = { v: 0 }
    const setVel = gsap.quickTo(smoothed, 'v', {
      duration: 0.5,
      ease: 'power3',
      onUpdate: () => {
        motion.vel = smoothed.v
        root.style.setProperty('--vel', gsap.utils.clamp(-5, 5, smoothed.v * 0.12).toFixed(3))
      },
    })
    instance.on('scroll', (e) => {
      ScrollTrigger.update()
      setVel(e.velocity)
    })
    const tick = (time) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    setLenis(instance)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export const useLenis = () => useContext(LenisContext)

/** Scroll to a selector / element / number, with or without Lenis. */
export function scrollToTarget(lenis, target, opts = {}) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), ...opts })
    return
  }
  if (typeof target === 'number') window.scrollTo({ top: target })
  else document.querySelector(target)?.scrollIntoView()
}
