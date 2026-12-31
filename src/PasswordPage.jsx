import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { motion, useAnimate } from 'motion/react'
import whoAreYou from '../assets/who-are-you.mp4'
import toBeContinue from '../assets/tobe-continue.mp4'
import { PARTS, toCode } from './password.js'
import { playWrong, primeCat } from './sounds.js'
import TreasureMap from './TreasureMap.jsx'
import Fireworks from './Fireworks.jsx'

const CELEBRATE_SECONDS = 3
const CLIPS = [whoAreYou, toBeContinue]
const MESSAGES = {
  typing: ['Nhập mật khẩu để mở rương', 'Chưa xong đâu bro, còn 4 ô nữa'],
  wrong: ['Sai mật khẩu, thử lại nhé', 'Sai mật khẩu, thử lại nhé'],
  done: ['Đúng rồi!', 'Đúng rồi!'],
}

export default function PasswordPage() {
  const navigate = useNavigate()
  const [part, setPart] = useState(0)
  const [text, setText] = useState('')
  const [status, setStatus] = useState('typing') // typing | wrong | done
  const [clip, setClip] = useState(null) // chỉ số video đang chiếu
  const [blocked, setBlocked] = useState(false) // trình duyệt chặn tự phát
  const [focused, setFocused] = useState(false)
  const [boxes, animate] = useAnimate()
  const input = useRef(null)
  const video = useRef(null)
  const locked = useRef(false)

  const code = toCode(text).slice(0, 4)

  const unlock = () => {
    setText('')
    setStatus('typing')
    locked.current = false
    input.current.focus()
  }

  const play = () => {
    setBlocked(false)
    video.current.play().catch(() => setBlocked(true))
  }

  const nextClip = () => {
    if (clip === 0) {
      setClip(1)
      video.current.src = CLIPS[1]
      play()
    } else {
      setClip(null)
      setPart(1)
      unlock()
    }
  }

  const fail = async () => {
    setStatus('wrong')
    playWrong()
    navigator.vibrate?.([80, 60, 80])
    // Kết thúc phiên gõ dở của bộ gõ tiếng Việt mà vẫn giữ bàn phím điện thoại
    input.current.blur()
    input.current.focus()
    await animate(boxes.current, { x: [0, -16, 16, -14, 14, -9, 9, -4, 0] }, { duration: 0.5 })
    setTimeout(unlock, 250)
  }

  const onChange = (e) => {
    if (locked.current) return
    const value = e.target.value
    // Đang gõ dở bằng bộ gõ thì không được sửa value, nếu không ký tự sẽ bị lặp
    setText(e.nativeEvent.isComposing ? value : toCode(value))
    const entered = toCode(value).slice(0, 4)
    if (entered.length < 4) return

    locked.current = true
    if (entered !== PARTS[part]) return fail()

    setStatus('done')
    input.current.blur()
    if (part === 0) {
      setClip(0)
      play() // gọi ngay trong sự kiện gõ phím để được phép phát có tiếng
    } else {
      primeCat()
      setTimeout(() => navigate('/phao-hoa'), CELEBRATE_SECONDS * 1000)
    }
  }

  const caretToEnd = (e) => e.target.setSelectionRange(text.length, text.length)
  const shown = part === 0 ? code : PARTS[0] + code

  return (
    <main className="page lock-page">
      <div className="lock">
        <h1>Truy tìm kho báu</h1>
        <p className={`message ${status}`} role="status">{MESSAGES[status][part]}</p>

        <div className={`boxes ${status}`} ref={boxes}>
          {Array.from({ length: part === 0 ? 4 : 8 }, (_, i) => (
            <motion.span
              key={i}
              className={[
                'box',
                i < part * 4 && 'solved',
                focused && status === 'typing' && i === shown.length && 'active',
              ].filter(Boolean).join(' ')}
              initial={i < 4 ? false : { scale: 0, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.5 + (i - 4) * 0.12 }}
              aria-hidden="true"
            >
              {shown[i] && (
                <motion.b initial={{ scale: 0.3 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }}>
                  {shown[i]}
                </motion.b>
              )}
            </motion.span>
          ))}
          {/* Một input thật phủ lên các ô: lo luôn dán, xóa, bàn phím điện thoại */}
          <input
            ref={input}
            value={text}
            onChange={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onClick={caretToEnd}
            autoFocus
            aria-label={part === 0 ? 'Mật khẩu, 4 ký tự' : '4 ký tự còn lại của mật khẩu'}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="characters"
            spellCheck={false}
          />
        </div>
      </div>

      <div className="stage">
        <TreasureMap part={part} progress={code.length / 4} />

        <div className={`theater ${clip === null ? '' : 'on'}`}>
          {/* Dùng chung một thẻ video để Safari cho phát video thứ hai có tiếng */}
          <video ref={video} src={CLIPS[0]} preload="auto" playsInline onEnded={nextClip} onError={nextClip} />
          {blocked && <button onClick={play}>Phát video</button>}
        </div>
      </div>
      {part === 1 && status === 'done' && <Fireworks seconds={CELEBRATE_SECONDS} instant />}
    </main>
  )
}
