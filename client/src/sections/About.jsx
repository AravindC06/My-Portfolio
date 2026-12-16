import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/gsap'
import { useContent } from '../context/Content'
import SectionLabel from '../components/SectionLabel'

export default function About() {
  const root = useRef(null)
  const { profile } = useContent()

  useGSAP(
    () => {
      const split = SplitText.create('.about-story', { type: 'words' })
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.about-story', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )

      gsap.utils.toArray('.stat-value').forEach((el) => {
        const raw = el.dataset.value
        const num = parseFloat(raw)
        const suffix = raw.replace(String(num), '')
        const obj = { v: 0 }
        gsap.to(obj, {
          v: num,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => { el.textContent = Math.round(obj.v) + suffix },
        })
      })

      gsap.from('.stat', {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.stats', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  return (
    <section id="about" ref={root} className="relative px-6 py-32 md:px-10 md:py-48">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel index="01">About</SectionLabel>
        </div>
        <div className="md:col-span-9">
          <p className="about-story text-[clamp(1.65rem,3.6vw,3.6rem)] font-medium leading-[1.12] tracking-[-0.02em]">
            {profile.story.map((line, i) => (
              <span key={i}>
                {i === profile.story.length - 1 ? (
                  <em className="font-serif font-normal italic text-amber">{line}</em>
                ) : (
                  line
                )}{' '}
              </span>
            ))}
          </p>

          <dl className="stats mt-20 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3 md:mt-28">
            {profile.stats.map((s) => (
              <div key={s.label} className="stat bg-ink p-6 md:p-8">
                <dd className="stat-value font-display text-6xl text-bone md:text-7xl" data-value={s.value}>
                  {s.value}
                </dd>
                <dt className="mt-3 text-sm text-ash">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
