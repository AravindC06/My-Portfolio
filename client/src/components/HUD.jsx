import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'

gsap.registerPlugin(ScrambleTextPlugin)

const FPS = 24
const PX_PER_FRAME = 3

const pad = (n) => String(n).padStart(2, '0')
function timecode(px) {
  const total = Math.floor(px / PX_PER_FRAME)
  const f = total % FPS
  const s = Math.floor(total / FPS)
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f)}`
}

/**
 * Camera overlay: running timecode driven by scroll, current scene name, frame corners.
 * Mount it AFTER the page's sections so its triggers account for pin spacing.
 */
export default function HUD() {
  const root = useRef(null)
  const tc = useRef(null)
  const scene = useRef(null)

  useGSAP(
    () => {
      const hero = document.querySelector('#top')
      gsap.set(root.current, { autoAlpha: 0 })

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => { tc.current.textContent = timecode(self.scroll()) },
      })

      if (hero) {
        ScrollTrigger.create({
          trigger: hero,
          start: 'bottom 70%',
          onEnter: () => gsap.to(root.current, { autoAlpha: 1, duration: 0.6 }),
          onLeaveBack: () => gsap.to(root.current, { autoAlpha: 0, duration: 0.4 }),
        })
      }

      document.querySelectorAll('[data-scene]').forEach((el) => {
        const name = el.dataset.scene
        const show = () =>
          gsap.to(scene.current, { duration: 0.8, scrambleText: { text: name, chars: 'upperCase', speed: 0.6 }, overwrite: true })
        ScrollTrigger.create({ trigger: el, start: 'top 50%', end: 'bottom 50%', onEnter: show, onEnterBack: show })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 mix-blend-difference">
      {/* frame corners */}
      <span className="absolute left-4 top-4 h-5 w-5 border-l border-t border-bone/40 md:left-6 md:top-6" />
      <span className="absolute right-4 top-4 h-5 w-5 border-r border-t border-bone/40 md:right-6 md:top-6" />
      <span className="absolute bottom-4 left-4 h-5 w-5 border-b border-l border-bone/40 md:bottom-6 md:left-6" />
      <span className="absolute bottom-4 right-4 h-5 w-5 border-b border-r border-bone/40 md:bottom-6 md:right-6" />

      <div className="absolute inset-x-10 bottom-7 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-bone/80 md:inset-x-14 md:bottom-9">
        <span className="flex items-center gap-2">
          <span className="rec-dot inline-block h-1.5 w-1.5 rounded-full bg-ember" />
          <span className="hidden sm:inline">TC</span>
          <span ref={tc} className="tabular-nums">00:00:00:00</span>
        </span>
        <span ref={scene}>&nbsp;</span>
      </div>
    </div>
  )
}
