import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/dom'

const COLORS = ['113,183,255', '161,139,255', '71,215,163', '113,183,255', '255,125,138']

/**
 * Live background for the hero: a quiet network of nodes with data packets travelling
 * between them, reacting gently to the cursor. It suggests connected, reliable systems.
 *
 * - Renders one still frame when the visitor prefers reduced motion.
 * - Pauses when off screen or when the tab is hidden.
 * - Caps pixel density and node count so it stays light on phones.
 */
export default function HeroBackdrop() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    const hero = host?.closest('.hero')
    if (!canvas || !host || !hero) return
    const ctx = canvas.getContext('2d')
    const reduce = prefersReducedMotion()

    let w = 0
    let h = 0
    let link = 140
    let nodes = []
    let packets = []
    let raf = 0
    let last = 0
    let nextPacket = 0
    let sweep = 0
    let visible = true
    const mouse = { x: -9999, y: -9999, on: false }

    const rand = (a, b) => a + Math.random() * (b - a)

    const seed = () => {
      const area = w * h
      const count = Math.round(Math.min(88, Math.max(26, area / 11500)))
      link = Math.min(210, Math.max(104, Math.min(w, h) * 0.27))
      nodes = Array.from({ length: count }, () => ({
        x: rand(0, w),
        y: rand(0, h),
        vx: rand(-0.012, 0.012),
        vy: rand(-0.012, 0.012),
        r: rand(1.3, 2.8),
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        pulse: 0,
      }))
      packets = []
    }

    const resize = () => {
      const r = host.getBoundingClientRect()
      w = r.width
      h = r.height
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
      if (reduce || !visible) draw(0, true)
    }

    const draw = (dt, still = false) => {
      ctx.clearRect(0, 0, w, h)

      // move nodes
      if (!still) {
        for (const n of nodes) {
          n.x += n.vx * dt
          n.y += n.vy * dt
          if (n.x < -20) n.x = w + 20
          else if (n.x > w + 20) n.x = -20
          if (n.y < -20) n.y = h + 20
          else if (n.y > h + 20) n.y = -20
          if (mouse.on) {
            const dx = mouse.x - n.x
            const dy = mouse.y - n.y
            const d2 = dx * dx + dy * dy
            if (d2 < 200 * 200 && d2 > 1) {
              const f = (1 - Math.sqrt(d2) / 200) * 0.00006 * dt
              n.x += dx * f * 8
              n.y += dy * f * 8
            }
          }
          n.pulse = Math.max(0, n.pulse - dt * 0.0016)
        }
      }

      // slow monitoring sweep
      if (!still) sweep = (sweep + dt * 0.00009) % 1.25
      const sx = (sweep - 0.12) * w
      const sg = ctx.createLinearGradient(sx - 140, 0, sx + 140, 0)
      sg.addColorStop(0, 'rgba(113,183,255,0)')
      sg.addColorStop(0.5, 'rgba(113,183,255,0.075)')
      sg.addColorStop(1, 'rgba(113,183,255,0)')
      ctx.fillStyle = sg
      ctx.fillRect(sx - 140, 0, 280, h)

      // connections
      const edges = []
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < link) {
            const al = (1 - d / link) * 0.42
            ctx.strokeStyle = `rgba(150,195,255,${al.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
            edges.push([a, b])
          }
        }
        // cursor links
        if (mouse.on) {
          const d = Math.hypot(a.x - mouse.x, a.y - mouse.y)
          if (d < link * 1.25) {
            ctx.strokeStyle = `rgba(190,215,255,${((1 - d / (link * 1.25)) * 0.42).toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
      }

      // data packets
      if (!still) {
        nextPacket -= dt
        if (nextPacket <= 0 && edges.length) {
          const [a, b] = edges[Math.floor(Math.random() * edges.length)]
          packets.push(Math.random() < 0.5 ? { a, b, t: 0, s: rand(0.0007, 0.0013) } : { a: b, b: a, t: 0, s: rand(0.0007, 0.0013) })
          nextPacket = rand(170, 420)
        }
        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i]
          p.t += p.s * dt
          if (p.t >= 1 || Math.hypot(p.a.x - p.b.x, p.a.y - p.b.y) > link * 1.2) {
            if (p.t >= 1) p.b.pulse = 1
            packets.splice(i, 1)
            continue
          }
          const x = p.a.x + (p.b.x - p.a.x) * p.t
          const y = p.a.y + (p.b.y - p.a.y) * p.t
          const tx = p.a.x + (p.b.x - p.a.x) * Math.max(0, p.t - 0.14)
          const ty = p.a.y + (p.b.y - p.a.y) * Math.max(0, p.t - 0.14)
          const g = ctx.createLinearGradient(tx, ty, x, y)
          g.addColorStop(0, `rgba(${p.a.c},0)`)
          g.addColorStop(1, `rgba(${p.a.c},.85)`)
          ctx.strokeStyle = g
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(tx, ty)
          ctx.lineTo(x, y)
          ctx.stroke()
          ctx.fillStyle = `rgba(${p.a.c},.22)`
          ctx.beginPath()
          ctx.arc(x, y, 7.5, 0, 6.2832)
          ctx.fill()
          ctx.fillStyle = '#fff'
          ctx.beginPath()
          ctx.arc(x, y, 2.3, 0, 6.2832)
          ctx.fill()
        }
        ctx.lineWidth = 1
      }

      // nodes
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${n.c},${(0.16 + n.pulse * 0.2).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 4.2 + n.pulse * 5, 0, 6.2832)
        ctx.fill()
        ctx.fillStyle = `rgba(${n.c},${(0.78 + n.pulse * 0.22).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + n.pulse * 0.9, 0, 6.2832)
        ctx.fill()
        if (n.pulse > 0.02) {
          ctx.strokeStyle = `rgba(${n.c},${(n.pulse * 0.55).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r + (1 - n.pulse) * 20, 0, 6.2832)
          ctx.stroke()
        }
      }
    }

    const frame = (t) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(48, t - (last || t))
      last = t
      draw(dt)
    }
    const start = () => {
      if (reduce || raf || !visible || document.hidden) return
      last = 0
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const onMove = (e) => {
      const r = host.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      mouse.on = e.pointerType !== 'touch'
    }
    const onLeave = () => {
      mouse.on = false
    }
    const onVis = () => (document.hidden ? stop() : start())

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      visible ? start() : stop()
    })
    io.observe(hero)
    resize()
    if (reduce) draw(0, true)
    else start()
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVis)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return (
    <div className="hero-live" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
