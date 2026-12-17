import { useMemo } from 'react'

const W = 1600
const H = 420

// Small deterministic PRNG so the forest looks the same on every render.
function mulberry32(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function pine(cx, base, h) {
  const w = h * 0.42
  const tiers = [0.0, 0.3, 0.55, 0.8]
  const left = []
  const right = []
  tiers.forEach((t, i) => {
    if (i === 0) return
    const y = base - h + h * t
    const spread = (w / 2) * (0.45 + t * 0.6)
    const inset = spread * 0.55
    left.push(`L${cx - spread},${y}`, `L${cx - inset},${y}`)
    right.unshift(`L${cx + inset},${y}`, `L${cx + spread},${y}`)
  })
  const bottom = base + 4
  return `M${cx},${base - h} ${left.join(' ')} L${cx - w / 2},${bottom} L${cx + w / 2},${bottom} ${right.join(' ')} Z`
}

export default function PineRidge({ seed = 1, ground = 300, minH = 90, maxH = 200, density = 28, color, className, style }) {
  const d = useMemo(() => {
    const rnd = mulberry32(seed)
    const paths = []
    const step = W / density
    const groundAt = (x) => ground + Math.sin((x / W) * Math.PI * 2 + seed) * 18 + Math.sin((x / W) * Math.PI * 5 + seed * 2) * 8
    for (let x = -step; x < W + step; x += step * (0.55 + rnd() * 0.6)) {
      const base = groundAt(x)
      paths.push(pine(x, base, minH + rnd() * (maxH - minH)))
    }
    let hill = `M0,${H}`
    for (let x = 0; x <= W; x += 40) hill += ` L${x},${groundAt(x)}`
    hill += ` L${W},${H} Z`
    paths.push(hill)
    return paths.join(' ')
  }, [seed, ground, minH, maxH, density])

  return (
    <svg className={className} style={style} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d={d} fill={color} />
    </svg>
  )
}
