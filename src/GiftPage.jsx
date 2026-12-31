import { useRef, useState } from 'react'
import { motion } from 'motion/react'
import giftVideo from '../assets/gift.mp4'
import giftPoster from '../assets/gift-poster.jpg'
import GiftBox from './GiftBox.jsx'
import { markReceived } from './ReceivedGate.jsx'

export default function GiftPage() {
  const [open, setOpen] = useState(false)
  const [controls, setControls] = useState(false)
  const video = useRef(null)

  const openGift = () => {
    setOpen(true)
    // Safari chỉ cho phát có tiếng về sau nếu play() từng được gọi ngay trong cú chạm
    video.current.play().catch(() => {})
    video.current.pause()
  }

  const onZoomed = () => {
    if (!open) return
    markReceived()
    video.current.play().catch(() => setControls(true))
  }

  return (
    <main className={`page gift-page ${open ? 'opened' : ''}`}>
      <h1>Quà của babiii</h1>
      <div className="gift-stage">
        <motion.video
          ref={video}
          src={giftVideo}
          poster={giftPoster}
          preload="auto"
          playsInline
          controls={controls}
          onEnded={() => setControls(true)} // xem xong thì cho xem lại
          initial={{ scale: 0 }}
          animate={{ scale: open ? 1 : 0 }}
          transition={{ duration: 2, delay: 0.25, ease: [0.3, 0, 0.2, 1] }}
          onAnimationComplete={onZoomed}
        />
        <motion.button
          className="gift-box"
          onClick={openGift}
          disabled={open}
          initial={false}
          animate={open ? { scale: 1.35, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.45 }}
        >
          <GiftBox />
          Xem quà nàooo!
        </motion.button>
      </div>
    </main>
  )
}
