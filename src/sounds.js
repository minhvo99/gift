import catUrl from '../assets/happy-song.mp4'

let ctx

// Video mèo nằm ngoài DOM: Cat.jsx vẽ hình của nó, còn tiếng phát thẳng từ đây
export const catVideo = document.createElement('video')
catVideo.src = catUrl
catVideo.loop = true
catVideo.playsInline = true
catVideo.preload = 'auto'

// Gọi trong lúc gõ phím: Safari chỉ cho phát có tiếng nếu video từng được play() khi người dùng thao tác
export const primeCat = () => {
  catVideo.muted = true
  catVideo.play().catch(() => {})
}

export const startCat = () => {
  catVideo.currentTime = 0
  catVideo.muted = false
  catVideo.play().catch((err) => {
    if (err.name !== 'NotAllowedError') return // chỉ là bị pause() ngắt ngang
    catVideo.muted = true
    catVideo.play().catch(() => {})
  })
}

export const stopCat = () => catVideo.pause()

// assets không có âm thanh báo sai nên tạo bằng Web Audio: hai tiếng "è è" trầm
export const playWrong = () => {
  ctx ??= new AudioContext()
  ctx.resume()
  for (const delay of [0, 0.18]) {
    const t = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.value = 140
    gain.gain.setValueAtTime(0.18, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.15)
  }
}
