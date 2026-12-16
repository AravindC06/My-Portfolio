import { createContext, useCallback, useContext, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'
import { useLenis, scrollToTarget } from './SmoothScroll'
import { sound } from '../lib/sound'

const TransitionContext = createContext(() => {})

/** Film-wipe page transitions: a panel covers the screen, the route changes, the panel leaves. */
export function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const lenis = useLenis()
  const overlay = useRef(null)
  const label = useRef(null)
  const busy = useRef(false)

  const go = useCallback(
    (to, { hash, title } = {}) => {
      if (busy.current) return
      const arrive = () => {
        navigate(to)
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            ScrollTrigger.refresh()
            if (hash) scrollToTarget(lenis, hash, { immediate: true })
            else scrollToTarget(lenis, 0, { immediate: true })
          })
        })
      }
      if (prefersReducedMotion()) return arrive()

      busy.current = true
      sound.whoosh(1.5)
      label.current.textContent = title || ''
      gsap
        .timeline({ onComplete: () => { busy.current = false } })
        .set(overlay.current, { display: 'flex', transformOrigin: '50% 100%' })
        .fromTo(overlay.current, { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'expo.inOut' })
        .fromTo(label.current, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5 }, '-=0.25')
        .add(arrive, '+=0.15')
        .set(overlay.current, { transformOrigin: '50% 0%' }, '+=0.2')
        .to(label.current, { yPercent: -100, opacity: 0, duration: 0.4, ease: 'power2.in' })
        .to(overlay.current, { scaleY: 0, duration: 0.8, ease: 'expo.inOut' }, '-=0.1')
        .set(overlay.current, { display: 'none' })
    },
    [navigate, lenis],
  )

  return (
    <TransitionContext.Provider value={go}>
      {children}
      <div
        ref={overlay}
        aria-hidden="true"
        className="fixed inset-0 z-[90] hidden items-center justify-center overflow-hidden bg-amber"
      >
        <span ref={label} className="font-display text-[12vw] uppercase leading-none text-ink" />
      </div>
    </TransitionContext.Provider>
  )
}

export const useTransitionNav = () => useContext(TransitionContext)
