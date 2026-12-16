import { asset } from '../lib/env'

/**
 * Project "key art". Uses project.image when provided; otherwise renders a
 * generative poster from the project's accent colour, framed like a camera viewfinder.
 */
export default function Poster({ project, index, className = '', innerClassName = '' }) {
  const { title, accent = '#e8a33d', image, year } = project
  return (
    <div className={`viewfinder relative overflow-hidden bg-coal ${className}`}>
      <div className={`absolute inset-[-12%] ${innerClassName}`}>
        {image ? (
          <img src={asset(image)} alt="" className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div
            className="relative flex h-full w-full items-center justify-center"
            style={{
              background: `radial-gradient(60% 55% at 30% 30%, ${accent} 0%, ${accent}55 35%, transparent 70%),
                           radial-gradient(50% 60% at 80% 85%, ${accent}40 0%, transparent 70%),
                           linear-gradient(160deg, #1b1714 0%, #0a0908 100%)`,
            }}
          >
            {/* anamorphic lens streak */}
            <span
              className="absolute inset-x-0 top-[38%] h-[2px] opacity-70 blur-[1px]"
              style={{ background: `linear-gradient(90deg, transparent, ${accent}, #fff8, ${accent}, transparent)` }}
            />
            <span
              aria-hidden="true"
              className="font-display relative select-none whitespace-nowrap uppercase leading-none mix-blend-overlay"
              style={{ fontSize: 'clamp(6rem, 16vw, 18rem)', color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,0.55)' }}
            >
              {title}
            </span>
          </div>
        )}
      </div>
      {/* scanlines + bottom shade */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0 1px, transparent 1px 4px)' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" />
      <span className="pointer-events-none absolute left-1/2 top-1/2 z-[2] -translate-x-1/2 -translate-y-1/2 font-mono text-lg text-bone/50">+</span>
      <div className="absolute left-6 right-6 top-6 z-[2] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-bone/80 md:left-12 md:right-12">
        <span className="flex items-center gap-2">
          <span className="rec-dot inline-block h-1.5 w-1.5 rounded-full bg-ember" /> REC
        </span>
        {index !== undefined && <span>SC.{String(index + 1).padStart(2, '0')} — {year}</span>}
      </div>
      <div className="absolute bottom-6 left-6 z-[2] font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60 md:left-12">
        ISO 800 · 24 FPS · 2.39:1
      </div>
    </div>
  )
}
