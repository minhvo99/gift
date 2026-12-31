import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { motion } from 'motion/react'
import Cat from './Cat.jsx'
import Fireworks from './Fireworks.jsx'
import { catVideo, startCat, stopCat } from './sounds.js'

const SECONDS = 10

export default function FireworksPage() {
  const navigate = useNavigate()
  const [left, setLeft] = useState(SECONDS)

  useEffect(() => {
    startCat()
    // Mở thẳng trang này thì trình duyệt chặn tiếng: chạm vào màn hình để bật
    const unmute = () => catVideo.muted && startCat()
    addEventListener('pointerdown', unmute)
    return () => {
      removeEventListener('pointerdown', unmute)
      stopCat()
    }
  }, [])

  useEffect(() => {
    if (left === 0) return
    const id = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(id)
  }, [left])

  return (
    <main className="page night">
      <Fireworks seconds={SECONDS} />
      <motion.h1
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 160, damping: 11 }}
      >
        Chúc mừng babi đã tìm được quà!
      </motion.h1>
      <button className="continue" disabled={left > 0} onClick={() => navigate('/qua')}>
        {left > 0 ? `${left}s` : 'Xem quà thoiii!'}
      </button>
      <Cat />
    </main>
  )
}
