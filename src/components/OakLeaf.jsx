const LEAF =
  'M50 195 L50 170 C40 168 30 160 34 150 C22 152 14 142 22 132 C10 130 6 116 18 110 C6 104 6 90 20 86 C10 76 14 62 28 64 C22 50 30 38 42 44 C40 28 46 14 50 6 C54 14 60 28 58 44 C70 38 78 50 72 64 C86 62 90 76 80 86 C94 90 94 104 82 110 C94 116 90 130 78 132 C86 142 78 152 66 150 C70 160 60 168 50 170 Z'

export default function OakLeaf({ className, style, color = 'currentColor', vein = 'rgba(255,255,255,0.18)' }) {
  return (
    <svg className={className} style={style} viewBox="0 0 100 200" aria-hidden="true">
      <path d={LEAF} fill={color} />
      <path d="M50 192 L50 20 M50 150 L34 136 M50 120 L24 108 M50 92 L28 74 M50 150 L66 136 M50 120 L76 108 M50 92 L72 74" stroke={vein} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}
