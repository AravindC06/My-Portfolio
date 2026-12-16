export default function SectionLabel({ index, children, className = '' }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ash ${className}`}>
      <span className="text-amber">({index})</span>
      <span className="h-px w-8 bg-line" />
      {children}
    </p>
  )
}
