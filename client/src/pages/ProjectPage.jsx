import { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { gsap, SplitText, useGSAP } from '../lib/gsap'
import { useContent } from '../context/Content'
import { useIntroDone } from '../context/Intro'
import Poster from '../components/Poster'
import TransitionLink from '../components/TransitionLink'
import Magnetic from '../components/Magnetic'
import NotFound from './NotFound'

export default function ProjectPage() {
  const { slug } = useParams()
  const { projects } = useContent()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  useEffect(() => {
    if (project) document.title = `${project.title} — Aravind C`
    return () => { document.title = 'Aravind C — Full-Stack Developer' }
  }, [project])

  if (!project) return <NotFound />
  // key forces a fresh mount (and fresh animations) when moving project → project
  return <ProjectView key={project.slug} project={project} index={index} next={next} />
}

function ProjectView({ project, index, next }) {
  const root = useRef(null)
  const intro = useRef(null)
  const introDone = useIntroDone()

  useGSAP(
    () => {
      const title = SplitText.create('.pj-title', { type: 'chars', mask: 'chars' })
      intro.current = gsap
        .timeline({ paused: true, delay: 0.5 })
        .from(title.chars, { yPercent: 110, stagger: 0.04, duration: 1.4, ease: 'expo.out' })
        .from('.pj-fade', { y: 24, opacity: 0, stagger: 0.08, duration: 1 }, 0.3)
        .from('.pj-poster', { clipPath: 'inset(100% 0 0 0)', duration: 1.6, ease: 'expo.inOut' }, 0.2)

      gsap.fromTo('.pj-poster .poster-inner', { yPercent: -6 }, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: '.pj-poster', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.from('.pj-next', {
        yPercent: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.pj-next', start: 'top 90%' },
      })
    },
    { scope: root },
  )

  useEffect(() => {
    if (introDone) intro.current?.play()
  }, [introDone])

  const meta = [
    ['Role', project.role],
    ['Year', project.year],
    ['Stack', project.stack.join(', ')],
  ]

  return (
    <main ref={root} className="px-6 pt-32 md:px-10 md:pt-40">
      <p className="pj-fade font-mono text-[11px] uppercase tracking-[0.25em] text-ash">
        <span className="text-amber">Case file {String(index + 1).padStart(2, '0')}</span> — {project.tagline}
      </p>
      <h1 className="pj-title font-display mt-4 text-[clamp(4rem,15vw,16rem)] uppercase leading-[0.85]" style={{ color: project.accent }}>
        {project.title}
      </h1>

      <Poster project={project} index={index} className="pj-poster mt-10 h-[60vh] w-full md:h-[80vh]" innerClassName="poster-inner" />

      <div className="grid gap-12 py-20 md:grid-cols-12 md:py-32">
        <dl className="space-y-6 md:col-span-4">
          {meta.map(([k, v]) => (
            <div key={k} className="pj-fade border-t border-line pt-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.25em] text-ash">{k}</dt>
              <dd className="mt-2 text-lg">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="md:col-span-7 md:col-start-6">
          <p className="pj-fade text-[clamp(1.4rem,2.6vw,2.4rem)] leading-[1.25]">
            {project.description || 'Full case study coming soon.'}
          </p>
          {project.url && (
            <Magnetic className="pj-fade mt-12">
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                data-cursor="Visit"
                className="inline-flex items-center gap-3 rounded-full border border-bone/30 px-8 py-4 text-sm uppercase tracking-[0.2em] transition-colors hover:border-amber hover:bg-amber hover:text-ink"
              >
                Visit live site ↗
              </a>
            </Magnetic>
          )}
        </div>
      </div>

      {next && next.slug !== project.slug && (
        <TransitionLink
          to={`/work/${next.slug}`}
          title={next.title}
          data-cursor="Next"
          className="pj-next group -mx-6 block border-t border-line px-6 py-20 md:-mx-10 md:px-10 md:py-32"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ash">Next feature</p>
          <p className="font-display mt-4 text-[clamp(3.5rem,12vw,13rem)] uppercase leading-[0.85] transition-colors duration-500 group-hover:text-amber">
            {next.title} →
          </p>
        </TransitionLink>
      )}
    </main>
  )
}
