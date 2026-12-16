import { lazy, Suspense, useEffect, useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/gsap'
import { useContent } from '../context/Content'
import { useIntroDone } from '../context/Intro'
const HeroCanvas = lazy(() => import('../three/HeroCanvas'))

export default function Hero() {
  const root = useRef(null)
  const intro = useRef(null)
  const scrollProgress = useRef(0)
  const introDone = useIntroDone()
  const { profile } = useContent()

  useGSAP(
    () => {
      const title = SplitText.create('.hero-title', { type: 'chars', mask: 'chars' })
      const sub = SplitText.create('.hero-sub', { type: 'words', mask: 'words' })

      intro.current = gsap
        .timeline({ paused: true })
        .from(title.chars, { yPercent: 115, filter: 'blur(14px)', duration: 1.8, stagger: 0.07, ease: 'expo.out' })
        .from(sub.words, { yPercent: 110, duration: 1.2, stagger: 0.05, ease: 'expo.out' }, 0.35)
        .from('.hero-fade', { opacity: 0, y: 16, duration: 1, stagger: 0.08 }, 0.6)
        .from('.hero-rule', { scaleX: 0, transformOrigin: '0% 50%', duration: 1.4, ease: 'expo.inOut' }, 0.4)

      // Scroll-out: letterbox closes, title pushes in, backdrop dims.
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => { scrollProgress.current = self.progress },
          },
        })
        .to('.hero-title', { scale: 1.18, yPercent: -18, ease: 'none' }, 0)
        .to('.hero-content', { opacity: 0, ease: 'power1.in' }, 0)
        .fromTo('.letterbox', { scaleY: 0 }, { scaleY: 1, ease: 'none' }, 0)
    },
    { scope: root },
  )

  useEffect(() => {
    if (introDone) intro.current?.play()
  }, [introDone])

  return (
    <section id="top" ref={root} className="relative h-[100svh] min-h-[560px] overflow-hidden">
      <Suspense fallback={null}>
        <HeroCanvas revealed={introDone} scrollRef={scrollProgress} />
      </Suspense>

      <div className="hero-content relative z-10 flex h-full flex-col justify-between px-6 pb-8 pt-24 md:px-10 md:pt-28">
        <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-bone/60 md:text-[11px]">
          <span className="hero-fade">Portfolio ©2026</span>
          <span className="hero-fade hidden sm:block">{profile.location}</span>
          <span className="hero-fade flex items-center gap-2">
            <span className="rec-dot inline-block h-1.5 w-1.5 rounded-full bg-amber" /> Open to work
          </span>
        </div>

        <div>
          <p className="hero-sub mb-2 font-serif text-[clamp(1.6rem,4.2vw,3.75rem)] italic leading-none text-bone/90 md:mb-0">
            {profile.role} <span className="text-amber">&amp;</span> {profile.title}
          </p>
          <h1 className="hero-title rgb-split font-display origin-bottom uppercase leading-[0.82] tracking-[-0.01em] text-bone text-[clamp(5.5rem,26.5vw,30rem)]">
            {profile.firstName}
          </h1>
          <div className="hero-rule mt-4 h-px w-full bg-bone/25" />
        </div>

        <div className="flex items-end justify-between gap-6">
          <p className="hero-fade max-w-md text-sm leading-relaxed text-bone/70 md:text-base">{profile.intro}</p>
          <span className="hero-fade flex shrink-0 flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-bone/60">
            Scroll
            <span className="relative block h-12 w-px overflow-hidden bg-bone/20">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-amber" />
            </span>
          </span>
        </div>
      </div>

      <div className="letterbox pointer-events-none absolute inset-x-0 top-0 z-20 h-[14vh] origin-top bg-ink" />
      <div className="letterbox pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[14vh] origin-bottom bg-ink" />
    </section>
  )
}
