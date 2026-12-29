export function BagMark({ className, onDark }: { className?: string; onDark?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <path d="M40 36V28a20 20 0 0 1 40 0v8" fill="none" stroke={onDark ? '#F5B301' : '#0B5D3B'} strokeWidth="7" strokeLinecap="round" />
      <rect x="12" y="34" width="96" height="78" rx="16" fill="#F5B301" />
      <g fill="none" stroke="#0B5D3B" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
        <path d="M27 99 37 65l10 34M49 99l11-44 11 44M73 99l10-34 10 34" />
        <path strokeWidth="6" d="M31 87h12M53 84h14M77 87h12" />
      </g>
    </svg>
  )
}

export function Logo({ onDark }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <BagMark className="size-11" onDark={onDark} />
      <span className="flex flex-col font-display font-extrabold">
        <span className={`text-3xl leading-[0.8] tracking-tight ${onDark ? 'text-white' : 'text-leaf'}`}>AAA</span>
        <span className={`text-sm leading-none tracking-[0.24em] ${onDark ? 'text-marigold' : 'text-spice'}`}>MART</span>
      </span>
    </span>
  )
}
