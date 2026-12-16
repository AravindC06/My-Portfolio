import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { useContent } from '../context/Content'
import SectionLabel from '../components/SectionLabel'

export default function Skills() {
  const root = useRef(null)
  const { skills } = useContent()

  useGSAP(
    () => {
      gsap.utils.toArray('.skill-track').forEach((track, i) => {
        const dir = i % 2 === 0 ? -1 : 1
        gsap.fromTo(
          track,
          { xPercent: dir === -1 ? 0 : -25 },
          {
            xPercent: dir === -1 ? -25 : 0,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          },
        )
      })
      gsap.from('.skill-row', {
        clipPath: 'inset(0 0 100% 0)',
        y: 30,
        duration: 1.2,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.skill-rows', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} data-scene="02 — Toolkit" className="relative overflow-hidden border-y border-line py-28 md:py-40" aria-labelledby="skills-title">
      <div className="mb-14 flex items-end justify-between px-6 md:mb-20 md:px-10">
        <SectionLabel index="02">Toolkit</SectionLabel>
        <h2 id="skills-title" className="font-serif text-3xl italic text-bone/80 md:text-5xl">
          Tools of the trade
        </h2>
      </div>

      <div className="skill-rows vel-skew space-y-2 md:space-y-4">
        {skills.map((group, i) => (
          <div key={group.group} className="skill-row relative">
            <span className="absolute left-6 top-1/2 z-10 -translate-y-1/2 border border-line bg-ink px-2 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-amber md:left-10">
              {group.group}
            </span>
            <div className="skill-track flex w-max whitespace-nowrap">
              {[0, 1, 2].map((rep) => (
                <ul key={rep} aria-hidden={rep > 0} className="flex">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={`font-display px-[0.25em] text-[clamp(3rem,9vw,9rem)] uppercase leading-[1.05] transition-colors duration-300 hover:text-amber ${
                        i % 2 ? 'text-outline hover:[-webkit-text-stroke-color:var(--color-amber)]' : 'rgb-split text-bone'
                      }`}
                    >
                      {item}
                      <span className="mx-[0.25em] align-middle text-[0.35em] text-amber">✦</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
