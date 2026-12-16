import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { useContent } from '../context/Content'
import SectionLabel from '../components/SectionLabel'

export default function Experience() {
  const root = useRef(null)
  const { experience, profile } = useContent()

  useGSAP(
    () => {
      gsap.fromTo('.timeline-fill', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.timeline', start: 'top 60%', end: 'bottom 60%', scrub: true },
      })

      gsap.utils.toArray('.job').forEach((job) => {
        gsap.from(job.querySelector('.job-node'), {
          scale: 0,
          duration: 0.6,
          ease: 'back.out(3)',
          scrollTrigger: { trigger: job, start: 'top 75%' },
        })
        // Focus pull: each role racks from soft to sharp as it enters the frame.
        gsap.fromTo(
          job.querySelectorAll('.job-reveal'),
          { opacity: 0.12, filter: 'blur(12px)', y: 30 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            stagger: 0.06,
            ease: 'none',
            scrollTrigger: { trigger: job, start: 'top 90%', end: 'top 45%', scrub: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section id="experience" data-scene="04 — Experience" ref={root} className="relative px-6 py-32 md:px-10 md:py-48">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <SectionLabel index="04">Experience</SectionLabel>
            <h2 className="font-display mt-6 text-[clamp(3.5rem,8vw,8rem)] uppercase leading-[0.85]">
              The <br /> <span className="font-serif normal-case italic text-amber">story</span> <br /> so far
            </h2>
            <div className="mt-10 space-y-2 text-sm text-ash">
              <p><span className="text-bone">{profile.education.degree}</span></p>
              <p>{profile.education.school} — {profile.education.year}</p>
              <p className="pt-3"><span className="text-bone">Certified</span> · {profile.certification}</p>
            </div>
          </div>
        </div>

        <ol className="timeline relative md:col-span-8">
          <span className="absolute bottom-0 left-[7px] top-2 w-px bg-line" aria-hidden="true" />
          <span className="timeline-fill absolute bottom-0 left-[7px] top-2 w-px origin-top bg-amber" aria-hidden="true" />
          {experience.map((job) => (
            <li key={job.role + job.period} className="job relative pb-20 pl-12 last:pb-0 md:pl-16">
              <span className="job-node absolute left-0 top-2 h-[15px] w-[15px] rounded-full border border-amber bg-ink" />
              <p className="job-reveal font-mono text-[11px] uppercase tracking-[0.25em] text-amber">{job.period}</p>
              <h3 className="job-reveal rgb-split font-display mt-3 text-[clamp(2rem,4.4vw,4.25rem)] uppercase leading-[0.95]">{job.role}</h3>
              <p className="job-reveal mt-2 font-serif text-2xl italic text-ash">
                {job.company} · {job.location}
              </p>
              <ul className="mt-6 space-y-3">
                {job.highlights.map((h) => (
                  <li key={h} className="job-reveal flex gap-4 text-bone/80">
                    <span className="mt-[0.7em] h-px w-4 shrink-0 bg-amber" />
                    {h}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
