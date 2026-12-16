import { useRef, useState } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/gsap'
import { useContent } from '../context/Content'
import { api } from '../lib/api'
import { IS_STATIC } from '../lib/env'
import { useLenis, scrollToTarget } from '../context/SmoothScroll'
import SectionLabel from '../components/SectionLabel'
import Magnetic from '../components/Magnetic'

function validate({ name, email, message }) {
  if (!name?.trim()) return 'Please add your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email?.trim() || '')) return 'Enter a valid email.'
  if ((message?.trim() || '').length < 10) return 'Message is a bit short.'
  return null
}

function ContactForm({ to }) {
  const [status, setStatus] = useState({ state: 'idle', msg: '' })

  const submit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const values = Object.fromEntries(form)

    // Static hosting (GitHub Pages): hand the message to the visitor's email app.
    if (IS_STATIC) {
      const problem = validate(values)
      if (problem) return setStatus({ state: 'error', msg: problem })
      const subject = `Portfolio enquiry from ${values.name.trim()}`
      const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return setStatus({ state: 'sent', msg: 'Opening your email app — just hit send.' })
    }

    setStatus({ state: 'sending', msg: '' })
    try {
      await api.post('/contact', Object.fromEntries(form))
      e.target.reset()
      setStatus({ state: 'sent', msg: 'Message received — I’ll get back to you soon.' })
    } catch (err) {
      const msg = err.response?.data?.error || 'Couldn’t send right now — please email me directly.'
      setStatus({ state: 'error', msg })
    }
  }

  const field =
    'peer w-full border-b border-line bg-transparent pb-3 pt-6 text-lg text-bone outline-none transition-colors placeholder:text-transparent focus:border-amber'
  const label =
    'pointer-events-none absolute left-0 top-6 text-lg text-ash transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-amber peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs'

  return (
    <form onSubmit={submit} className="space-y-8" noValidate>
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="relative">
          <input id="c-name" name="name" required maxLength={100} placeholder="Name" className={field} autoComplete="name" />
          <label htmlFor="c-name" className={label}>Your name</label>
        </div>
        <div className="relative">
          <input id="c-email" name="email" type="email" required maxLength={200} placeholder="Email" className={field} autoComplete="email" />
          <label htmlFor="c-email" className={label}>Email</label>
        </div>
      </div>
      <div className="relative">
        <textarea id="c-msg" name="message" required rows={4} maxLength={5000} placeholder="Message" className={`${field} resize-none`} />
        <label htmlFor="c-msg" className={label}>Tell me about your project</label>
      </div>
      {/* Honeypot — hidden from people, tempting to bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="absolute -left-[9999px]" aria-hidden="true" />

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status.state === 'sending'}
          className="group relative overflow-hidden rounded-full border border-bone/30 px-8 py-4 text-sm uppercase tracking-[0.2em] transition-colors hover:border-amber disabled:opacity-50"
        >
          <span className="absolute inset-0 origin-bottom scale-y-0 bg-amber transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-y-100" />
          <span className="relative transition-colors duration-300 group-hover:text-ink">
            {status.state === 'sending' ? 'Sending…' : IS_STATIC ? 'Write the email' : 'Send message'}
          </span>
        </button>
        <p role="status" className={`text-sm ${status.state === 'error' ? 'text-ember' : 'text-amber'}`}>{status.msg}</p>
      </div>
    </form>
  )
}

const YEAR = new Date().getFullYear()

export default function Contact() {
  const root = useRef(null)
  const lenis = useLenis()
  const { profile } = useContent()

  useGSAP(
    () => {
      gsap.utils.toArray('.cta-line').forEach((line) => {
        const split = SplitText.create(line, { type: 'chars', mask: 'chars' })
        gsap.from(split.chars, {
          yPercent: 110,
          stagger: 0.03,
          duration: 1.3,
          ease: 'expo.out',
          scrollTrigger: { trigger: line, start: 'top 88%' },
        })
      })
    },
    { scope: root },
  )


  return (
    <section id="contact" data-scene="06 — Contact" ref={root} className="relative overflow-hidden border-t border-line">
      <div className="px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-48">
        <SectionLabel index="06">Contact</SectionLabel>
        <h2 className="mt-8 uppercase leading-[0.86]">
          <span className="cta-line rgb-split font-display block text-[clamp(3.5rem,13vw,14rem)]">Let&rsquo;s make</span>
          <span className="cta-line block font-serif text-[clamp(3.5rem,13vw,14rem)] normal-case italic text-amber">something</span>
          <span className="cta-line rgb-split font-display block text-[clamp(3.5rem,13vw,14rem)]">unforgettable</span>
        </h2>

        <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12">
          <div className="md:col-span-4">
            <Magnetic strength={0.4}>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="Write"
                className="flex h-44 w-44 items-center justify-center rounded-full bg-amber text-center text-sm font-medium uppercase tracking-[0.2em] text-ink transition-transform duration-500 hover:scale-105 md:h-56 md:w-56"
              >
                Say <br /> hello
              </a>
            </Magnetic>
            <a href={`mailto:${profile.email}`} className="mt-8 block break-all font-serif text-2xl italic text-bone/80 hover:text-amber">
              {profile.email}
            </a>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <ContactForm to={profile.email} />
          </div>
        </div>
      </div>


      <footer className="flex flex-col gap-6 border-t border-line px-6 py-8 text-sm text-ash md:flex-row md:items-center md:justify-between md:px-10">
        <p>© {YEAR} {profile.name}. All rights reserved.</p>
        <ul className="flex gap-6">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer" className="hover:text-amber">{s.label} ↗</a>
            </li>
          ))}
        </ul>
        <button onClick={() => scrollToTarget(lenis, 0, { duration: 2.4 })} className="text-left uppercase tracking-[0.2em] hover:text-amber md:text-right">
          Back to top ↑
        </button>
      </footer>
    </section>
  )
}
