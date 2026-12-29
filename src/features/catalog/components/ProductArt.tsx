import type { ReactNode } from 'react'

/* Stand-in drawings in brand colours, shown until a real product photo is added. */
const G = '#0B5D3B'
const L = '#8CC7A8'
const Y = '#F5B301'
const A = '#B45309'
const K = '#1F2937'
const W = '#FFFFFF'
const P = '#F29BB2'
const B = '#9CCBE0'

const line = (color: string, width = 4) =>
  ({ fill: 'none', stroke: color, strokeWidth: width, strokeLinecap: 'round', strokeLinejoin: 'round' }) as const

const brush = (x: number, color: string) => (
  <g key={x} transform={`translate(${x} 0)`}>
    <path d="M50 58V38a10 10 0 0 1 20 0v20" {...line(color, 9)} />
    <path d="M44 40h-6M44 48h-6M44 56h-6M76 40h6M76 48h6M76 56h6M56 44h8M56 52h8" {...line(Y, 3)} />
    <rect x="55" y="60" width="10" height="40" rx="5" fill={color} />
  </g>
)
const tapeRoll = (color: string, inner: ReactNode = null) => (
  <>
    <path d="M56 88h48v12H56z" fill={color} />
    <circle cx="56" cy="64" r="36" fill={color} />
    {inner}
    <circle cx="56" cy="64" r="18" fill={W} />
    <circle cx="56" cy="64" r="18" {...line(K, 2)} opacity=".25" />
  </>
)
const chopper = (color: string, dark: string, big = false) => (
  <g transform={big ? 'translate(-9 -11) scale(1.15)' : ''}>
    <rect x="42" y="20" width="36" height="26" rx="9" fill={color} />
    <circle cx="60" cy="31" r="5" fill={W} />
    <rect x="34" y="44" width="52" height="8" rx="4" fill={dark} />
    <path d="M36 54h48l-4 40a8 8 0 0 1-8 7H48a8 8 0 0 1-8-7z" fill={W} stroke={dark} strokeWidth="3" />
    <path d="M60 54v36M46 74l14 5 14-5M46 88l14 4 14-4" {...line(K, 3)} />
  </g>
)
const wafflePlate = (
  <>
    <path d="M24 60a36 36 0 0 1 72 0z" fill={K} transform="rotate(-24 24 60)" />
    <rect x="20" y="66" width="80" height="24" rx="12" fill={K} />
    <rect x="28" y="60" width="64" height="12" rx="5" fill={Y} />
    <path d="M38 60v12M49 60v12M60 60v12M71 60v12M82 60v12" {...line(A, 2.5)} />
    <circle cx="60" cy="80" r="3" fill={Y} />
  </>
)

const art: Record<string, ReactNode> = {
  'AM-001': <><path d="M36 56h48v38a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8z" fill={G} /><rect x="50" y="44" width="20" height="12" rx="3" fill={Y} /><path d="M60 44V30M42 30h26" {...line(K, 7)} /><path d="M42 30v7" {...line(K, 5)} /><rect x="44" y="68" width="32" height="18" rx="4" fill={W} /><path d="M54 77h12" {...line(L)} /></>,
  'AM-002': <><rect x="18" y="38" width="84" height="54" rx="20" fill={G} />{[38, 60, 82].map((x, i) => <g key={x}><circle cx={x} cy="65" r="12" fill={[P, Y, A][i]} /><circle cx={x} cy="65" r="4" fill={G} /></g>)}<rect x="48" y="28" width="24" height="12" rx="5" fill={K} /></>,
  'AM-003': <><path d="M20 62 32 30h58l10 32z" fill={G} /><path d="M28 58h64l-6 12H34z" fill={Y} /><path d="M32 64q7 7 14 0t14 0 14 0 14 0" {...line(L, 4)} /><rect x="18" y="70" width="84" height="22" rx="9" fill={K} /><circle cx="60" cy="81" r="4" fill={Y} /></>,
  'AM-004': <><circle cx="60" cy="58" r="40" fill={P} /><path d="M60 82C30 62 36 38 50 38c6 0 10 6 10 9 0-3 4-9 10-9 14 0 20 24-10 44z" fill={Y} /><path d="M49 40v32M60 48v32M71 40v32M40 52h40M44 64h32" {...line(A, 2.5)} /><rect x="50" y="94" width="20" height="14" rx="5" fill={K} /></>,
  'AM-005': wafflePlate,
  'AM-006': brush(0, G),
  'AM-006-3': <>{brush(-34, L)}{brush(34, A)}{brush(0, G)}</>,
  'AM-007': <><path d="M30 24h52l10 18H20z" fill={K} /><path d="M46 24l-5 18M66 24l4 18M25 33h62" {...line(B, 2)} /><path d="M56 42v12" {...line(K, 6)} /><rect x="26" y="52" width="60" height="28" rx="13" fill={G} /><circle cx="42" cy="66" r="9" fill={W} /><circle cx="42" cy="66" r="4" fill={K} /><path d="M58 60h18M58 68h18" {...line(Y, 5)} /><path d="M34 90l-8 14M56 90v16M78 90l8 14" {...line(Y, 4)} /></>,
  'AM-008': <><path d="M44 50h30v44a8 8 0 0 1-8 8H52a8 8 0 0 1-8-8z" fill={W} stroke={G} strokeWidth="3" /><path d="M46 68h26v25a7 7 0 0 1-7 7H53a7 7 0 0 1-7-7z" fill={Y} /><path d="M46 50V32h26l6 8H64v10z" fill={G} /><path d="M66 40q8 6 4 14" {...line(K, 4)} /><path d="M36 34H24M36 27l-10-7M36 41l-10 7" {...line(A, 3)} /></>,
  'AM-009': <><path d="M34 76a16 16 0 0 1 0-32 22 22 0 0 1 42-6 19 19 0 0 1 12 38z" fill={B} /><rect x="42" y="50" width="36" height="16" rx="8" fill={W} /><path d="M40 78v12a6 6 0 0 0 11 0M58 78v12a6 6 0 0 0 11 0M76 78v12a6 6 0 0 0 11 0" {...line(G, 4)} /></>,
  'AM-010': <>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`rotate(${-50 + i * 20} 60 100)`}><path d="M60 98V46" {...line([G, Y, L, A, G, Y][i], 5)} /><ellipse cx="60" cy={34 + Math.abs(2.5 - i)} rx={10 - i} ry={12 - i} fill={[G, Y, L, A, G, Y][i]} /></g>)}<circle cx="60" cy="99" r="6" {...line(K, 3)} /></>,
  'AM-011': <><rect x="24" y="24" width="72" height="76" rx="14" fill={L} />{[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={37 + c * 15.3} cy={38 + r * 16} r="4.5" fill={G} />))}<path d="M70 10q6 8 0 12a6 6 0 0 1 0-12z" fill={B} /></>,
  'AM-012': <><path d="M46 24a14 14 0 0 1 28 0" {...line(K, 5)} /><rect x="28" y="24" width="64" height="82" rx="24" fill={G} /><circle cx="60" cy="58" r="23" fill={B} stroke={Y} strokeWidth="4" /><path d="M46 72V50l8 6h12l8-6v22a14 14 0 0 1-28 0z" fill={A} /><circle cx="55" cy="64" r="2.2" fill={K} /><circle cx="65" cy="64" r="2.2" fill={K} /><path d="M58 70h4" {...line(K, 2)} /><path d="M46 94h28" {...line(L, 5)} /></>,
  'AM-013': tapeRoll(B, <circle cx="56" cy="64" r="28" {...line(W, 3)} />),
  'AM-014': <><path d="M20 52h50l16 8-16 8H52v10" fill={K} /><path d="M44 66l-10 36H20l8-36z" fill={G} /><rect x="58" y="50" width="16" height="20" rx="4" fill={Y} /><path d="M48 70l-4 14" {...line(A, 5)} /><path d="M92 60h16M91 53l14-7M91 67l14 7" {...line(B, 4)} /></>,
  'AM-015': <><path d="M30 34h32v26l30 12a12 12 0 0 1 8 12v8H30z" fill={Y} /><path d="M26 92h78v6a4 4 0 0 1-4 4H30a4 4 0 0 1-4-4z" fill={A} /><path d="M30 42h32M64 64l8-8M76 69l7-8" {...line(W, 3)} /><path d="M88 22q6 9 0 13a7 7 0 0 1 0-13zM76 34q5 7 0 11a6 6 0 0 1 0-11z" fill={B} /></>,
  'AM-016': tapeRoll(L, <circle cx="56" cy="64" r="27" {...line(G, 2)} />),
  'AM-017': tapeRoll(Y, <>{[0, 60, 120, 180, 240, 300].map((r) => <circle key={r} cx="56" cy="37" r="4.5" fill={A} transform={`rotate(${r} 56 64)`} />)}<path d="M84 94h.1M96 94h.1" {...line(A, 6)} /></>),
  'AM-018': <><rect x="22" y="22" width="76" height="76" rx="6" fill={W} stroke={G} strokeWidth="6" /><path d="M36 25v70M48 25v70M60 25v70M72 25v70M84 25v70M25 36h70M25 48h70M25 60h70M25 72h70M25 84h70" {...line(L, 2)} /><rect x="42" y="42" width="38" height="36" rx="4" fill={Y} transform="rotate(8 60 60)" /><path d="M50 46l-3 28M61 47l-3 28M72 49l-3 28M44 54l34 5M43 65l34 5" {...line(A, 2)} /></>,
  'AM-019': <><rect x="26" y="36" width="44" height="22" rx="8" fill={G} /><path d="M70 47h28" {...line(K, 7)} /><path d="M34 56h18l-4 28H30z" fill={G} /><rect x="24" y="82" width="30" height="16" rx="5" fill={Y} /><path d="M56 60q2 10-6 12" {...line(K, 4)} /><path d="M34 47h16" {...line(Y, 4)} /><path d="M104 47h8M103 40l7-5M103 54l7 5" {...line(B, 4)} /></>,
  'AM-020': <><path d="M30 60V44a18 18 0 0 1 18-18h24a18 18 0 0 1 18 18v16z" fill={P} /><rect x="18" y="54" width="24" height="44" rx="12" fill={Y} /><rect x="78" y="54" width="24" height="44" rx="12" fill={Y} /><rect x="36" y="66" width="48" height="32" rx="10" fill={G} /><circle cx="50" cy="44" r="3" fill={K} /><circle cx="70" cy="44" r="3" fill={K} /><path d="M54 52q6 5 12 0" {...line(K, 3)} /></>,
  'AM-021': <><rect x="28" y="22" width="60" height="24" rx="12" fill={G} /><rect x="48" y="40" width="22" height="24" rx="4" fill={K} /><circle cx="76" cy="34" r="4" fill={Y} /><path d="M51 66q-4 10 0 20M56 66q-4 10 0 22M61 66q4 10 0 22M66 66q4 10 0 20" {...line(Y, 3)} /><path d="M32 86h56a28 20 0 0 1-56 0z" fill={A} /></>,
  'AM-022': <>{[0, 40].map((x) => <g key={x} transform={`translate(${x} 0)`}><rect x="24" y="20" width="32" height="82" rx="16" fill={G} />{[[34, 74], [46, 74], [40, 84], [34, 92], [46, 92], [40, 64]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="3" fill={L} />)}<path d="M22 54V44a18 18 0 0 1 36 0v10z" fill={Y} /></g>)}</>,
  'AM-023': <><rect x="16" y="32" width="88" height="16" rx="6" fill="#9CA3AF" /><path d="M32 32V20h12M88 32V20H76" {...line('#6B7280', 5)} />{[28, 49, 70, 91].map((x) => <path key={x} d={`M${x} 48v26a7 7 0 0 0 13 0`} {...line('#6B7280', 5)} />)}<path d="M60 84h30v20H60z" fill={Y} /></>,
  'AM-024': <><path d="M46 24h28v10H46z" fill={K} /><path d="M50 29h20" {...line(W, 2)} /><path d="M48 34h24l4 16H44z" fill={G} /><rect x="42" y="48" width="36" height="54" rx="12" fill={L} /><path d="M52 62q8 6 16 0M52 74q8 6 16 0M52 86q8 6 16 0" {...line(A, 4)} /></>,
  'AM-025': <><path d="M60 40l-14-20 10 5 4-13 4 13 10-5z" fill={G} /><ellipse cx="60" cy="72" rx="24" ry="33" fill={Y} /><path d="M42 54l34 34M38 68l26 30M54 41l28 28M78 54L44 88M82 68l-26 30M66 41L38 69" {...line(A, 2.5)} /><path d="M92 40v60M84 36h16" {...line(K, 6)} /></>,
  'AM-026': <><rect x="46" y="14" width="28" height="56" rx="13" fill={G} /><circle cx="60" cy="30" r="5" fill={Y} /><path d="M54 46h12M54 54h12" {...line(L, 3)} /><rect x="38" y="66" width="44" height="12" rx="5" fill={K} /><path d="M42 80h36l-3 20a5 5 0 0 1-5 4H50a5 5 0 0 1-5-4z" fill={W} stroke={G} strokeWidth="3" /><path d="M50 92l10-8 10 8" {...line(K, 3)} /></>,
  'AM-027': <><circle cx="80" cy="28" r="8" fill={A} /><path d="M58 40l20-11" {...line(K, 6)} /><path d="M30 52a30 16 0 0 1 60 0z" fill={Y} /><path d="M30 54h60l-6 42a8 8 0 0 1-8 7H44a8 8 0 0 1-8-7z" fill={W} stroke={G} strokeWidth="3" /><circle cx="50" cy="88" r="7" fill={A} /><circle cx="66" cy="90" r="6" fill={L} /><circle cx="74" cy="80" r="5" fill={Y} /><path d="M60 54v18M50 72h20" {...line(K, 3)} /></>,
  'AM-028': chopper(G, G, true),
  'AM-029': chopper(P, '#D9668A'),
}

export const ProductArt = ({ code }: { code: string }) => (
  <svg viewBox="0 0 120 120" className="size-full p-[12%]" aria-hidden>
    {art[code]}
  </svg>
)
