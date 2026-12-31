import { useEffect, useRef } from 'react'

const COLORS = ['#ff4d6d', '#ff8fa3', '#ffc2d1', '#ffd27d', '#fff1e6', '#d77bff']
const GRAVITY = 160
const pick = (list) => list[Math.floor(Math.random() * list.length)]
const between = (a, b) => a + Math.random() * (b - a)

// Bắn pháo hoa trong `seconds` giây, rồi để các hạt cuối tự tàn.
// instant: nổ ngay trên trời, bỏ đoạn bay lên (mất hơn 2 giây)
export default function Fireworks({ seconds, instant = false }) {
  const canvas = useRef(null)

  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    let w, h, raf
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2)
      w = innerWidth
      h = innerHeight
      el.width = w * dpr
      el.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    addEventListener('resize', resize)

    let rockets = []
    let sparks = []
    let elapsed = 0
    let nextLaunch = 0
    let sinceFade = 0
    let last = performance.now()

    const launch = () => {
      if (instant) return burst({ x: w * between(0.1, 0.9), y: h * between(0.12, 0.65), color: pick(COLORS) })
      const rise = h * between(0.55, 0.88)
      rockets.push({ x: w * between(0.1, 0.9), y: h, vx: between(-25, 25), vy: -Math.sqrt(2 * GRAVITY * rise), color: pick(COLORS) })
    }

    const burst = ({ x, y, color }) => {
      const second = pick(COLORS)
      const power = between(0.7, 1.1) * Math.min(480, Math.max(270, w * 0.4))
      const heart = Math.random() < 0.5
      for (let i = 0; i < 130; i++) {
        const angle = (i / 130) * Math.PI * 2
        // Nửa số quả nổ thành hình trái tim, còn lại nổ tròn
        const speed = power * (heart ? between(0.94, 1) : Math.sqrt(Math.random()))
        const dx = heart ? Math.sin(angle) ** 3 : Math.cos(angle)
        const dy = heart
          ? -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle)) / 16
          : Math.sin(angle)
        const life = between(1, 1.9)
        sparks.push({ x, y, vx: dx * speed, vy: dy * speed, life, full: life, color: i % 3 ? color : second })
      }
    }

    const line = (p, tail, width) => {
      ctx.strokeStyle = p.color
      ctx.lineWidth = width
      ctx.beginPath()
      ctx.moveTo(p.x, p.y)
      ctx.lineTo(p.x - p.vx * tail, p.y - p.vy * tail)
      ctx.stroke()
    }

    const tick = (now) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      elapsed += dt
      nextLaunch -= dt
      if (elapsed < seconds && nextLaunch <= 0) {
        launch()
        if (elapsed > seconds - 2) launch() // dồn dập ở đoạn cuối
        nextLaunch = instant ? between(0.12, 0.28) : between(0.2, 0.55)
      }

      // Làm mờ dần khung trước thay vì xóa hẳn để hạt có đuôi sáng
      // (mỗi 1/30s một lần: mờ từng chút quá nhỏ sẽ bị làm tròn, để lại vệt mãi không tan)
      sinceFade += dt
      if (sinceFade > 1 / 30) {
        ctx.globalCompositeOperation = 'destination-out'
        ctx.fillStyle = `rgba(0, 0, 0, ${1 - Math.exp(-7 * sinceFade)})`
        ctx.fillRect(0, 0, w, h)
        ctx.globalCompositeOperation = 'source-over'
        sinceFade = 0
      }
      ctx.lineCap = 'round'

      rockets = rockets.filter((r) => {
        r.vy += GRAVITY * dt
        r.x += r.vx * dt
        r.y += r.vy * dt
        line(r, 0.03, 3.5)
        if (r.vy < -40) return true
        burst(r)
        return false
      })

      const drag = Math.exp(-1.6 * dt)
      sparks = sparks.filter((s) => {
        s.vx *= drag
        s.vy = s.vy * drag + GRAVITY * 0.5 * dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.life -= dt
        ctx.globalAlpha = Math.max(0, s.life / s.full)
        line(s, 0.03, 3)
        return s.life > 0
      })
      ctx.globalAlpha = 1
    }
    if (instant) for (let i = 0; i < 3; i++) launch() // mở màn bằng một loạt
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
    }
  }, [seconds, instant])

  return <canvas ref={canvas} className="fireworks" aria-hidden="true" />
}
