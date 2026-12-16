import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { useLenis } from '../context/SmoothScroll'

/** Film-leader countdown → shutter opens. Waits for fonts + content before exiting. */
export default function Preloader({ ready, onDone }) {
  const root = useRef(null)
  const count = useRef(null)
  const lenis = useLenis()
  const [minDone, setMinDone] = useState(false)
  const [fontsReady, setFontsReady] = useState(false)

  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true))
  }, [])

  useEffect(() => {
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      lenis?.start()
    }
  }, [lenis])

  useGSAP(
    () => {
      const counter = { v: 0 }
      gsap.to(counter, {
        v: 96,
        duration: 2,
        ease: 'power2.inOut',
        onUpdate: () => { count.current.textContent = String(Math.round(counter.v)).padStart(3, '0') },
        onComplete: () => setMinDone(true),
      })
      gsap.to('.pl-sweep', { rotate: 360, duration: 1, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
      gsap.from('.pl-fade', { opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out' })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (!(minDone && fontsReady && ready)) return
      const counter = { v: 96 }
      gsap
        .timeline({ onComplete: onDone })
        .to(counter, {
          v: 100,
          duration: 0.35,
          onUpdate: () => { count.current.textContent = String(Math.round(counter.v)).padStart(3, '0') },
        })
        .to('.pl-center', { opacity: 0, scale: 0.92, duration: 0.45, ease: 'power2.in' }, '+=0.15')
        .to('.pl-top', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '-=0.05')
        .to('.pl-bottom', { yPercent: 100, duration: 1.1, ease: 'expo.inOut' }, '<')
    },
    { scope: root, dependencies: [minDone, fontsReady, ready] },
  )

  return (
    <div ref={root} className="fixed inset-0 z-[100]" role="status" aria-label="Loading">
      <div className="pl-top absolute inset-x-0 top-0 h-1/2 border-b border-line bg-ink" />
      <div className="pl-bottom absolute inset-x-0 bottom-0 h-1/2 bg-ink" />

      <div className="pl-center absolute inset-0 flex items-center justify-center">
        <div className="relative flex h-[min(60vw,340px)] w-[min(60vw,340px)] items-center justify-center">
          <svg className="pl-fade absolute inset-0 h-full w-full text-line" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.4" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.4" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.3" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.3" />
            <g className="pl-sweep">
              <path d="M50 50 L50 2 A48 48 0 0 1 98 50 Z" fill="#e8a33d" opacity="0.12" />
            </g>
          </svg>
          <span ref={count} className="font-display relative text-[clamp(4rem,14vw,8rem)] leading-none text-bone">
            000
          </span>
        </div>
      </div>

      <div className="pl-center pl-fade absolute inset-x-6 bottom-8 flex justify-between text-[10px] uppercase tracking-[0.3em] text-ash md:inset-x-10">
        <span>Aravind C</span>
        <span>Reel 01 — Portfolio</span>
        <span>MMXXVI</span>
      </div>
    </div>
  )
}
