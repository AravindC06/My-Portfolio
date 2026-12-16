import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { sound } from '../lib/sound'

/** Dot + lagging ring. Ring grows and shows a label over [data-cursor] targets. */
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.documentElement.classList.add('has-cursor')
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, opacity: 0 })

    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.1, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.1, ease: 'power3' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3' })

    let shown = false
    let lastTarget = null
    const move = (e) => {
      if (!shown) {
        shown = true
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY })
        gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 })
      }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
    }

    const over = (e) => {
      const target = e.target.closest('[data-cursor], a, button, input, textarea')
      if (target && target !== lastTarget) sound.tick()
      lastTarget = target
      const text = target?.dataset.cursor || ''
      label.current.textContent = text
      const size = text ? 96 : target ? 56 : 36
      gsap.to(ring.current, {
        width: size,
        height: size,
        backgroundColor: text ? '#e8a33d' : 'rgba(232,163,61,0)',
        borderColor: text ? '#e8a33d' : 'rgba(237,230,219,0.5)',
        duration: 0.4,
      })
      gsap.to(dot.current, { scale: target ? 0 : 1, duration: 0.25 })
      gsap.to(label.current, { opacity: text ? 1 : 0, duration: 0.2 })
    }

    const leave = () => { shown = false; gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 }) }

    window.addEventListener('pointermove', move)
    document.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110] hidden [@media(pointer:fine)]:block">
      <div ref={dot} className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-amber" />
      <div
        ref={ring}
        className="fixed left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-bone/50"
      >
        <span ref={label} className="text-[11px] font-medium uppercase tracking-[0.15em] text-ink opacity-0" />
      </div>
    </div>
  )
}
