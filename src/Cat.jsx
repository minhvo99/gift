import { useEffect, useRef } from 'react'
import { catVideo } from './sounds.js'

// Vùng mèo xuất hiện trong video gốc 1920x1080
const AREA = { x: 620, y: 0, w: 748, h: 1080 }
const SMALL = 8 // tỉ lệ thu nhỏ khi dò vị trí mèo
const CROP = 760 // khung vuông cắt quanh mèo
const SIZE = 420 // độ phân giải canvas

const greenness = (d, i) => d[i + 1] - Math.max(d[i], d[i + 2])

// Tách phông xanh theo từng khung hình ngay trên canvas: video nền trong suốt
// không có định dạng nào chạy được trên cả Safari lẫn Chrome.
export default function Cat() {
  const canvas = useRef(null)

  useEffect(() => {
    const ctx = canvas.current.getContext('2d', { willReadFrequently: true })
    const probe = document.createElement('canvas')
    probe.width = AREA.w / SMALL
    probe.height = AREA.h / SMALL
    const pctx = probe.getContext('2d', { willReadFrequently: true })
    let raf
    let lastTime = -1

    const draw = () => {
      raf = requestAnimationFrame(draw)
      if (catVideo.readyState < 2 || catVideo.currentTime === lastTime) return
      lastTime = catVideo.currentTime

      // Mèo nhảy lung tung trong video, nên tìm tâm của nó để luôn cắt đúng giữa
      pctx.drawImage(catVideo, AREA.x, AREA.y, AREA.w, AREA.h, 0, 0, probe.width, probe.height)
      const p = pctx.getImageData(0, 0, probe.width, probe.height).data
      let sx = 0, sy = 0, n = 0
      for (let i = 0; i < p.length; i += 4) {
        if (greenness(p, i) > 60) continue
        const px = i / 4
        sx += px % probe.width
        sy += Math.floor(px / probe.width)
        n++
      }
      if (!n) return
      const cx = AREA.x + (sx / n) * SMALL
      const cy = AREA.y + (sy / n) * SMALL

      ctx.fillStyle = '#0f0' // phần cắt tràn ra ngoài video cũng coi là phông xanh
      ctx.fillRect(0, 0, SIZE, SIZE)
      const k = SIZE / CROP
      ctx.drawImage(catVideo, SIZE / 2 - cx * k, SIZE / 2 - cy * k, catVideo.videoWidth * k, catVideo.videoHeight * k)
      const frame = ctx.getImageData(0, 0, SIZE, SIZE)
      const d = frame.data
      for (let i = 0; i < d.length; i += 4) {
        const g = greenness(d, i)
        if (g <= 0) continue
        d[i + 3] = 255 * Math.max(0, 1 - Math.max(0, g - 12) / 70)
        d[i + 1] -= g // khử viền ám xanh
      }
      ctx.putImageData(frame, 0, 0)
    }
    draw()
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={canvas} className="cat" width={SIZE} height={SIZE} aria-hidden="true" />
}
