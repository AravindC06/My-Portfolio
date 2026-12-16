import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { useContent } from '../context/Content'

/** A real end-credits roll, built from the resume. */
export default function Credits() {
  const root = useRef(null)
  const roll = useRef(null)
  const { profile, skills, experience, projects } = useContent()

  useGSAP(
    () => {
      gsap.fromTo(
        roll.current,
        { y: () => window.innerHeight },
        {
          y: () => -roll.current.offsetHeight + window.innerHeight * 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${roll.current.offsetHeight}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      )
    },
    { scope: root },
  )

  const byGroup = Object.fromEntries(skills.map((s) => [s.group, s.items]))
  const blocks = [
    { role: 'Written & Directed by', names: [profile.name] },
    { role: 'Lead Developer', names: [profile.name] },
    { role: 'Starring', names: ['React', 'Node.js', 'Express', 'MongoDB'] },
    { role: 'Supporting Cast', names: [...(byGroup.Frontend || []), ...(byGroup.Data || [])].filter((n) => n !== 'React') },
    { role: 'Special Effects', names: ['GSAP', 'Three.js', 'WebGL', 'Lenis'] },
    { role: 'Stunt Coordination', names: byGroup.Systems || [] },
    ...experience.map((e) => ({ role: `${e.company} — ${e.period}`, names: [e.role] })),
    { role: 'Featuring', names: projects.map((p) => p.title) },
    { role: 'Education', names: [`${profile.education.degree}`, `${profile.education.school}, ${profile.education.year}`] },
    { role: 'Filmed on location in', names: [profile.location] },
  ]

  return (
    <section ref={root} data-scene="05 — Credits" className="relative h-screen overflow-hidden bg-[#070605]" aria-label="Credits">
      <div ref={roll} className="mx-auto max-w-3xl px-6 pb-[20vh] text-center">
        {blocks.map(({ role, names }) => (
          <div key={role} className="mb-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-ash">{role}</p>
            {names.map((n) => (
              <p key={n} className="mt-3 font-serif text-[clamp(1.6rem,3.4vw,2.6rem)] italic leading-tight text-bone">{n}</p>
            ))}
          </div>
        ))}
        <p className="mt-24 font-mono text-[10px] uppercase tracking-[0.3em] text-ash">
          No production servers were harmed in the making of this portfolio.
        </p>
        <p className="mt-[30vh] font-serif text-[clamp(4rem,12vw,10rem)] italic text-amber">Fin.</p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#070605] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#070605] to-transparent" />
    </section>
  )
}
