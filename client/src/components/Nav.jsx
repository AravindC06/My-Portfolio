import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { useLenis, scrollToTarget } from '../context/SmoothScroll'
import { useIntroDone } from '../context/Intro'
import TransitionLink from './TransitionLink'
import { sound } from '../lib/sound'
import { useSoundOn } from '../lib/useSound'

function SoundToggle() {
  const on = useSoundOn()
  return (
    <button
      onClick={() => sound.toggle()}
      aria-pressed={on}
      aria-label={on ? 'Mute sound' : 'Play sound'}
      className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]"
    >
      <span className={`eq flex h-3 items-end gap-[2px] ${on ? 'on' : ''}`}>
        <span /><span /><span /><span />
      </span>
      <span className="hidden sm:inline">{on ? 'On' : 'Off'}</span>
    </button>
  )
}

const links = [
  { label: 'About', hash: '#about' },
  { label: 'Work', hash: '#work' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Contact', hash: '#contact' },
]

function useLocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function Nav() {
  const bar = useRef(null)
  const lenis = useLenis()
  const intro = useIntroDone()
  const { pathname } = useLocation()
  const time = useLocalTime()
  const onHome = pathname === '/'

  useGSAP(() => {
    if (!intro) {
      gsap.set(bar.current, { yPercent: -100, opacity: 0 })
      return
    }
    gsap.to(bar.current, { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out', delay: 0.6 })
    const st = ScrollTrigger.create({
      start: 120,
      end: 'max',
      onUpdate: (self) => {
        gsap.to(bar.current, { yPercent: self.direction === 1 ? -110 : 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
      },
      onLeaveBack: () => gsap.to(bar.current, { yPercent: 0, duration: 0.5, overwrite: 'auto' }),
    })
    return () => st.kill()
  }, { dependencies: [intro] })

  const jump = (e, hash) => {
    if (!onHome) return
    e.preventDefault()
    scrollToTarget(lenis, hash)
  }

  return (
    <header ref={bar} className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <nav className="flex items-center justify-between px-6 py-5 text-sm text-bone md:px-10" aria-label="Main">
        {onHome ? (
          <a href="#top" onClick={(e) => jump(e, 0)} className="font-display text-xl tracking-wide">
            AC<sup className="text-[10px]">©</sup>
          </a>
        ) : (
          <TransitionLink to="/" title="Home" className="font-display text-xl tracking-wide">
            AC<sup className="text-[10px]">©</sup>
          </TransitionLink>
        )}

        <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-bone/70 md:block">
          Coimbatore · {time} IST
        </span>

        <div className="flex items-center gap-6 md:gap-10">
        <ul className="flex gap-5 md:gap-8">
          {links.map(({ label, hash }) => (
            <li key={hash} className={hash === '#contact' ? '' : 'hidden sm:block'}>
              {onHome ? (
                <a href={hash} onClick={(e) => jump(e, hash)} className="group relative inline-block overflow-hidden">
                  <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">{label}</span>
                  <span className="absolute left-0 top-full block text-amber transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">{label}</span>
                </a>
              ) : (
                <TransitionLink to="/" hash={hash} title={label}>{label}</TransitionLink>
              )}
            </li>
          ))}
        </ul>
        <SoundToggle />
        </div>
      </nav>
    </header>
  )
}
