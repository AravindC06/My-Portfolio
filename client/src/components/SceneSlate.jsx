import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { sound } from '../lib/sound'

/**
 * Pinned interstitial: a clapperboard rises into frame, the clapstick snaps shut
 * (flash + clap), then the slate is pulled out of shot.
 */
export default function SceneSlate({ scene, title, take = '01', roll = 'A' }) {
  const root = useRef(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=140%', pin: true, scrub: 0.6 },
      })
      tl.fromTo('.slate', { yPercent: 70, rotate: -8, opacity: 0 }, { yPercent: 0, rotate: -2, opacity: 1, duration: 1, ease: 'power3.out' })
        .fromTo('.stick', { rotate: -28 }, { rotate: 0, duration: 0.35, ease: 'power4.in' }, '+=0.15')
        .to('.slate', { y: 6, rotate: 0, duration: 0.08, ease: 'power1.out' })
        .to({}, { duration: 0.5 })
        .to('.slate', { yPercent: -120, rotate: 6, opacity: 0, duration: 0.9, ease: 'power3.in' })
        .fromTo('.slate-next', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6 }, '<0.3')

      // The clap: fire once per pass, forward only.
      const clapAt = 1.5 // slate in (1) + beat (0.15) + stick closes (0.35)
      ScrollTrigger.create({
        trigger: root.current,
        start: () => {
          const st = tl.scrollTrigger
          return st.start + (st.end - st.start) * (clapAt / tl.duration())
        },
        onEnter: () => {
          sound.clap()
          gsap.fromTo('.slate-flash', { opacity: 0.85 }, { opacity: 0, duration: 0.5, ease: 'power2.out' })
        },
      })
    },
    { scope: root },
  )

  const cells = [
    ['Prod.', 'Portfolio'],
    ['Scene', scene],
    ['Take', take],
    ['Roll', roll],
    ['Director', 'Aravind C'],
    ['Camera', 'GSAP · WebGL'],
  ]

  return (
    <section
      ref={root}
      data-scene={`${scene} — ${title}`}
      className="relative flex h-screen items-center justify-center overflow-hidden bg-ink"
      aria-label={`Scene ${scene}: ${title}`}
    >
      <div className="slate-next absolute inset-0 flex items-center justify-center">
        <p className="font-mono text-xs uppercase tracking-[0.5em] text-ash">Action</p>
      </div>

      <div className="slate relative w-[min(86vw,620px)] origin-bottom-left">
        <div className="stick clap-stripes relative h-12 origin-[0%_100%] rounded-t-sm border border-ink md:h-16" />
        <div className="clap-stripes h-8 border-x border-ink opacity-90 md:h-10" />
        <div className="grid grid-cols-2 border border-bone/80 bg-[#0d0c0b] text-bone">
          <div className="col-span-2 border-b border-bone/40 px-5 py-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ash">Title</p>
            <p className="font-display mt-1 text-4xl uppercase md:text-6xl">{title}</p>
          </div>
          {cells.map(([k, v], i) => (
            <div key={k} className={`border-bone/40 px-5 py-3 ${i % 2 === 0 ? 'border-r' : ''} ${i < cells.length - 2 ? 'border-b' : ''}`}>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ash">{k}</p>
              <p className="mt-1 font-serif text-2xl italic md:text-3xl">{v}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="slate-flash pointer-events-none absolute inset-0 bg-bone opacity-0" />
    </section>
  )
}
