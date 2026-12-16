import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'
import { useLenis } from '../context/SmoothScroll'
import { sound } from '../lib/sound'

const LEADER = [8, 7, 6, 5, 4, 3]

/**
 * Opening sequence:
 * 1. Academy-leader countdown loops (with gate weave, flicker and scratches) while assets load.
 * 2. Visitor chooses to enter with sound or in silence (the gesture unlocks audio).
 * 3. 3 → 2 (pop) → black → "A film by / Aravind C" → shutter opens.
 */
export default function Preloader({ ready, onDone }) {
  const root = useRef(null)
  const stage = useRef(null)
  const num = useRef(null)
  const wipe = useRef(null)
  const loop = useRef(null)
  const [minDone, setMinDone] = useState(false)
  const [fontsReady, setFontsReady] = useState(false)
  const [entering, setEntering] = useState(false)
  const lenis = useLenis()
  const canEnter = minDone && fontsReady && ready

  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true))
    const t = setTimeout(() => setMinDone(true), 2600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      lenis?.start()
    }
  }, [lenis])

  // Gate weave, exposure flicker and scratches at 24fps.
  useEffect(() => {
    if (prefersReducedMotion()) return
    const scratches = root.current.querySelectorAll('.scratch')
    const id = setInterval(() => {
      gsap.set(stage.current, {
        x: gsap.utils.random(-1.6, 1.6),
        y: gsap.utils.random(-1.2, 1.2),
        opacity: gsap.utils.random(0.82, 1),
      })
      scratches.forEach((s) => {
        if (Math.random() < 0.3) gsap.set(s, { left: `${gsap.utils.random(5, 95)}%`, opacity: gsap.utils.random(0, 0.8) })
      })
    }, 1000 / 24)
    return () => clearInterval(id)
  }, [])

  useGSAP(
    () => {
      const tl = gsap.timeline({ repeat: -1 })
      LEADER.forEach((n) => {
        tl.call(() => { num.current.textContent = n })
          .fromTo(wipe.current, { '--a': '0deg' }, { '--a': '360deg', duration: 0.62, ease: 'none' })
      })
      loop.current = tl
      gsap.from('.pl-meta', { opacity: 0, duration: 1, delay: 0.3 })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (!canEnter) return
      gsap.fromTo('.pl-choice', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out' })
      root.current.querySelector('.pl-choice button')?.focus({ preventScroll: true })
    },
    { scope: root, dependencies: [canEnter] },
  )

  const enter = (withSound) => {
    if (entering) return
    setEntering(true)
    if (withSound) sound.enable()
    loop.current?.kill()

    const q = gsap.utils.selector(root)
    const tl = gsap.timeline({ onComplete: onDone })
    tl.to(q('.pl-choice'), { autoAlpha: 0, duration: 0.3 })

    if (prefersReducedMotion()) {
      tl.to(root.current, { autoAlpha: 0, duration: 0.4 })
      return
    }

    // 3 … 2 (pop) … cut to black
    ;[3, 2].forEach((n) => {
      tl.call(() => {
        num.current.textContent = n
        if (n === 2) sound.pop()
      }).fromTo(wipe.current, { '--a': '0deg' }, { '--a': '360deg', duration: 0.55, ease: 'none' })
    })
    tl.set(stage.current, { autoAlpha: 0 })
      .call(() => sound.projector(true), null, '+=0.25')
      // Title cards
      .fromTo(q('.card-1'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: 'none' })
      .to(q('.card-1'), { autoAlpha: 0, duration: 0.4, ease: 'none' }, '+=0.6')
      .fromTo(q('.card-2'), { autoAlpha: 0, scale: 1.06, filter: 'blur(10px)' },
        { autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'power2.out' })
      .to(q('.card-2'), { autoAlpha: 0, duration: 0.5, ease: 'none' }, '+=0.7')
      .call(() => { sound.projector(false); sound.whoosh(1.4) })
      .to(q('.pl-top'), { yPercent: -100, duration: 1.2, ease: 'expo.inOut' }, '+=0.1')
      .to(q('.pl-bottom'), { yPercent: 100, duration: 1.2, ease: 'expo.inOut' }, '<')
      .to(q('.pl-meta'), { autoAlpha: 0, duration: 0.3 }, '<')
  }

  return (
    <div ref={root} className="fixed inset-0 z-[100]" aria-label="Intro">
      <div className="pl-top absolute inset-x-0 top-0 h-1/2 bg-[#070605]" />
      <div className="pl-bottom absolute inset-x-0 bottom-0 h-1/2 bg-[#070605]" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="scratch" style={{ left: '22%', opacity: 0.4 }} />
        <span className="scratch" style={{ left: '61%', opacity: 0.2 }} />
        <span className="scratch" style={{ left: '84%', opacity: 0.5 }} />
      </div>

      {/* Film leader */}
      <div ref={stage} className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <div className="relative flex h-[min(70vw,420px)] w-[min(70vw,420px)] items-center justify-center">
          <div
            ref={wipe}
            className="absolute inset-0 rounded-full"
            style={{ '--a': '0deg', background: 'conic-gradient(rgba(237,230,219,0.16) var(--a), transparent 0)' }}
          />
          <svg className="absolute inset-[-30%] h-[160%] w-[160%] text-bone/40" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="31" fill="none" stroke="currentColor" strokeWidth="0.35" />
            <circle cx="50" cy="50" r="26" fill="none" stroke="currentColor" strokeWidth="0.35" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.25" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.25" />
          </svg>
          <span ref={num} className="font-display relative text-[clamp(7rem,22vw,13rem)] leading-none text-bone">
            8
          </span>
        </div>
      </div>

      {/* Title cards */}
      <div className="card-1 invisible absolute inset-0 flex items-center justify-center">
        <p className="font-mono text-xs uppercase tracking-[0.6em] text-bone/70">A film by</p>
      </div>
      <div className="card-2 invisible absolute inset-0 flex items-center justify-center">
        <p className="font-serif text-[clamp(3rem,9vw,8rem)] italic text-bone">Aravind C</p>
      </div>

      {/* Enter choice */}
      <div className="pl-choice invisible absolute inset-x-0 bottom-[14vh] flex flex-col items-center gap-5 px-6">
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => enter(true)}
            className="group relative overflow-hidden rounded-full border border-amber px-7 py-3.5 text-xs uppercase tracking-[0.3em] text-amber"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-amber transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
            <span className="relative transition-colors group-hover:text-ink group-focus-visible:text-ink">Enter with sound</span>
          </button>
          <button
            onClick={() => enter(false)}
            className="rounded-full border border-bone/25 px-7 py-3.5 text-xs uppercase tracking-[0.3em] text-bone/70 transition-colors hover:border-bone hover:text-bone"
          >
            Enter in silence
          </button>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ash">Headphones recommended</p>
      </div>

      <div className="pl-meta absolute inset-x-6 bottom-6 flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-ash md:inset-x-10">
        <span>Reel 01</span>
        <span>{canEnter ? 'Ready' : 'Loading'}</span>
        <span>35mm · 2.39:1</span>
      </div>
    </div>
  )
}
