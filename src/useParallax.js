import { useEffect } from 'react'

/**
 * Drives the parallax effect via CSS custom properties:
 *  - every [data-parallax] element gets `--p`: its center's offset (px) from the viewport center
 *  - <html> gets `--mx` / `--my`: smoothed pointer position in the range -1…1
 * Layers then translate themselves in CSS using their own `--speed` / `--depth`.
 */
export function useParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    const sections = Array.from(document.querySelectorAll('[data-parallax]'))
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let scrollDirty = true
    let frame

    const onScroll = () => { scrollDirty = true }
    const onPointer = (e) => {
      if (e.pointerType === 'touch') return
      target.x = (e.clientX / window.innerWidth) * 2 - 1
      target.y = (e.clientY / window.innerHeight) * 2 - 1
    }

    const tick = () => {
      if (scrollDirty) {
        const vh = window.innerHeight
        for (const el of sections) {
          const r = el.getBoundingClientRect()
          if (r.bottom < -vh || r.top > vh * 2) continue
          el.style.setProperty('--p', (r.top + r.height / 2 - vh / 2).toFixed(1))
        }
        scrollDirty = false
      }
      const dx = target.x - current.x
      const dy = target.y - current.y
      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        current.x += dx * 0.06
        current.y += dy * 0.06
        root.style.setProperty('--mx', current.x.toFixed(4))
        root.style.setProperty('--my', current.y.toFixed(4))
      }
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('pointermove', onPointer)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])
}
