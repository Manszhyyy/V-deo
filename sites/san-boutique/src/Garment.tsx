// Vector garments on hangers: one path per cut, any colour. A soft light-to-shadow overlay and a few fold lines give the fabric volume.
export type Kind = 'dress' | 'blouse' | 'coat' | 'skirt' | 'cardigan' | 'top' | 'vest' | 'trench';
const BODY: Record<Kind, string> = {
  dress: 'M85 50 Q100 66 115 50 L140 58 L131 150 L170 318 Q100 334 30 318 L69 150 L60 58 Z',
  blouse: 'M84 50 Q100 66 116 50 L150 62 L180 176 L161 183 L138 104 L137 212 L63 212 L62 104 L39 183 L20 176 L50 62 Z',
  coat: 'M84 48 L100 86 L116 48 L152 60 L180 262 L159 266 L141 116 L144 314 L56 314 L59 116 L41 266 L20 262 L48 60 Z',
  skirt: 'M60 78 L140 78 L166 300 Q100 314 34 300 Z',
  cardigan: 'M84 50 L100 104 L116 50 L150 62 L178 196 L159 202 L138 110 L139 232 L61 232 L62 110 L41 202 L22 196 L50 62 Z',
  top: 'M80 50 Q100 74 120 50 L136 54 L131 96 L141 208 L59 208 L69 96 L64 54 Z',
  vest: 'M82 50 Q100 80 118 50 L144 58 L141 124 L148 222 L52 222 L59 124 L56 58 Z',
  trench: 'M84 48 L100 82 L116 48 L152 60 L182 268 L161 272 L142 118 L152 318 L48 318 L58 118 L39 272 L18 268 L48 60 Z',
};
// fold lines and details per cut
const DETAIL: Record<Kind, string> = {
  dress: 'M100 150 L100 324 M84 160 L66 316 M116 160 L134 316 M69 150 Q100 160 131 150',
  blouse: 'M100 66 L100 212 M63 196 L137 196 M78 120 L74 208 M122 120 L126 208',
  coat: 'M100 86 L100 314 M70 200 L88 200 M112 200 L130 200 M60 116 Q100 126 140 116',
  skirt: 'M60 92 L140 92 M76 92 L60 304 M92 92 L86 308 M108 92 L114 308 M124 92 L140 304',
  cardigan: 'M100 104 L100 232 M62 216 L138 216 M61 116 L139 116',
  top: 'M59 196 L141 196 M86 96 L82 204 M114 96 L118 204',
  vest: 'M100 80 L100 222 M52 206 L148 206 M70 150 L88 150',
  trench: 'M100 82 L100 318 M58 190 L142 190 M92 182 L108 182 L108 198 L92 198 Z M76 120 L72 312 M124 120 L128 312',
};
const BUTTONS: Partial<Record<Kind, number[]>> = { coat: [130, 170, 230, 270], cardigan: [128, 160, 192], vest: [110, 150, 190], trench: [140, 230, 270] };
export function Garment({ kind, color, id, className = '' }: { kind: Kind; color: string; id: string; className?: string }) {
  const g = `g-${id}`, clip = `c-${id}`;
  return (
    <svg viewBox="0 0 200 340" className={className} aria-hidden>
      <defs>
        <linearGradient id={g} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".3" /></linearGradient>
        <clipPath id={clip}><path d={BODY[kind]} /></clipPath>
      </defs>
      {/* the hanger: a brass hook and a light wooden bar (skirts hang from two clips) */}
      <path d="M100 30 L100 14 Q100 3 109 4 Q117 6 115 14" fill="none" stroke="#b08a4a" strokeWidth="4" strokeLinecap="round" />
      {kind === 'skirt'
        ? <><path d="M40 52 L100 30 L160 52" fill="none" stroke="#8a6a44" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M58 52 L58 82 M142 52 L142 82" stroke="#6a6e78" strokeWidth="4" /></>
        : <path d="M36 62 L100 32 L164 62" fill="none" stroke="#8a6a44" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />}
      <g style={{ transition: 'fill .45s' }}>
        <path d={BODY[kind]} fill={color} style={{ transition: 'fill .45s ease' }} />
        <g clipPath={`url(#${clip})`}>
          <rect width="200" height="340" fill={`url(#${g})`} />
          <path d={DETAIL[kind]} fill="none" stroke="#000" strokeOpacity=".16" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        {(BUTTONS[kind] || []).map(y => <circle key={y} cx={kind === 'vest' || kind === 'cardigan' ? 104 : 108} cy={y} r="3.6" fill="#fff" fillOpacity=".8" stroke="#000" strokeOpacity=".25" />)}
        <path d={BODY[kind]} fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
