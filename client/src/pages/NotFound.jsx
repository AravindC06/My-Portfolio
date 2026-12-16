import TransitionLink from '../components/TransitionLink'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber">Error 404</p>
      <h1 className="font-display mt-4 text-[clamp(4rem,14vw,12rem)] uppercase leading-[0.9]">Scene missing</h1>
      <p className="mt-4 font-serif text-2xl italic text-ash">This reel was left on the cutting-room floor.</p>
      <TransitionLink to="/" title="Home" className="mt-10 rounded-full border border-bone/30 px-8 py-4 text-sm uppercase tracking-[0.2em] hover:border-amber hover:text-amber">
        Back to the start
      </TransitionLink>
    </main>
  )
}
