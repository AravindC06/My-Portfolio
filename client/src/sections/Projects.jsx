import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { useContent } from '../context/Content'
import SectionLabel from '../components/SectionLabel'
import Poster from '../components/Poster'
import TransitionLink from '../components/TransitionLink'

function ProjectCard({ project, index, total }) {
  return (
    <article className="project-card group relative w-full shrink-0 md:w-[min(72vw,1100px)]">
      <TransitionLink to={`/work/${project.slug}`} title={project.title} data-cursor="View" className="vel-skew block">
        <Poster
          project={project}
          index={index}
          className="aspect-[4/5] w-full sm:aspect-[16/10] md:h-[62vh] md:aspect-auto"
          innerClassName="poster-inner transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
        />
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="rgb-split font-display text-[clamp(2.5rem,5vw,5rem)] uppercase leading-none">{project.title}</h3>
            <p className="mt-2 font-serif text-xl italic text-ash md:text-2xl">{project.tagline}</p>
          </div>
          <div className="shrink-0 text-right font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
            <p className="text-bone">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</p>
            <p className="mt-2 hidden max-w-[16rem] leading-relaxed sm:block">{project.stack.join(' · ')}</p>
          </div>
        </div>
      </TransitionLink>
    </article>
  )
}

export default function Projects() {
  const root = useRef(null)
  const track = useRef(null)
  const { projects } = useContent()
  const featured = projects.filter((p) => p.featured)
  const more = projects.filter((p) => !p.featured)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 768px)', () => {
        const distance = () => track.current.scrollWidth - window.innerWidth
        const scroll = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.work-pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })

        gsap.to('.sprockets', {
          backgroundPositionX: () => -distance() * 0.6,
          ease: 'none',
          scrollTrigger: { trigger: '.work-pin', start: 'top top', end: () => `+=${distance()}`, scrub: 1, invalidateOnRefresh: true },
        })

        gsap.fromTo('.work-progress', { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.work-pin', start: 'top top', end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true },
        })

        // Parallax inside each poster, driven by the horizontal scroll.
        gsap.utils.toArray('.project-card').forEach((card) => {
          gsap.fromTo(card.querySelector('.poster-inner'), { xPercent: -8 }, {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: card, containerAnimation: scroll, start: 'left right', end: 'right left', scrub: true },
          })
        })
      })

      mm.add('(max-width: 767px)', () => {
        gsap.utils.toArray('.project-card').forEach((card) => {
          gsap.from(card, { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 88%' } })
        })
      })

      gsap.from('.more-row', {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        scrollTrigger: { trigger: '.more-list', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  return (
    <section id="work" data-scene="03 — Selected Work" ref={root} className="relative">
      <div className="work-pin relative overflow-hidden md:flex md:h-screen md:flex-col md:justify-center">
        <div
          ref={track}
          className="flex flex-col gap-20 px-6 py-24 md:flex-row md:items-center md:gap-[6vw] md:px-10 md:py-0"
        >
          <header className="shrink-0 md:w-[34vw]">
            <SectionLabel index="03">Selected work</SectionLabel>
            <h2 className="rgb-split font-display mt-6 text-[clamp(4.5rem,12vw,12rem)] uppercase leading-[0.85]">
              Now <br />
              <span className="font-serif normal-case italic text-amber">showing</span>
            </h2>
            <p className="mt-6 max-w-sm text-ash">
              A reel of products and sites I&rsquo;ve designed, built and shipped — from MERN commerce to brand sites for
              real businesses.
            </p>
          </header>

          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} total={featured.length} />
          ))}

          <div className="hidden shrink-0 md:block md:w-[10vw]" />
        </div>

        <div className="sprockets absolute inset-x-0 top-0 hidden md:block" aria-hidden="true" />
        <div className="sprockets absolute inset-x-0 bottom-0 hidden md:block" aria-hidden="true" />

        <div className="absolute inset-x-10 bottom-12 hidden h-px bg-line md:block">
          <div className="work-progress h-full origin-left bg-amber" />
        </div>
      </div>

      {more.length > 0 && (
        <div className="px-6 pb-24 pt-8 md:px-10 md:pb-40 md:pt-32">
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.25em] text-ash">Also in the archive</p>
          <ul className="more-list border-t border-line">
            {more.map((p) => (
              <li key={p.slug} className="more-row border-b border-line">
                <TransitionLink
                  to={`/work/${p.slug}`}
                  title={p.title}
                  data-cursor="Open"
                  className="group relative grid grid-cols-[1fr_auto] items-center gap-4 overflow-hidden py-6 md:grid-cols-[1fr_1fr_auto] md:py-8"
                >
                  <span
                    className="absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-y-100"
                    style={{ background: p.accent }}
                  />
                  <span className="font-display relative text-4xl uppercase transition-colors duration-300 group-hover:text-ink md:text-6xl">
                    {p.title}
                  </span>
                  <span className="relative hidden font-serif text-xl italic text-ash transition-colors duration-300 group-hover:text-ink md:block">
                    {p.tagline}
                  </span>
                  <span className="relative font-mono text-xs text-ash transition-colors duration-300 group-hover:text-ink">{p.year}</span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
