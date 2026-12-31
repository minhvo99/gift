import { useMemo } from 'react'
import { Outlet, useLocation } from 'react-router'
import GiftBox from './GiftBox.jsx'

const KEY = 'gift-opened'

export const markReceived = () => localStorage.setItem(KEY, '1')

// Mở /?reset để chơi lại từ đầu (dùng khi thử)
if (new URLSearchParams(location.search).has('reset')) {
  localStorage.removeItem(KEY)
  history.replaceState(null, '', import.meta.env.BASE_URL)
}

// Chỉ đọc lại khi chuyển trang, nên đang xem video quà thì không bị ngắt giữa chừng
export default function ReceivedGate() {
  const { key } = useLocation()
  const received = useMemo(() => localStorage.getItem(KEY) !== null, [key])
  if (!received) return <Outlet />

  return (
    <main className="page received">
      <h1>Nhận quà rùi thì cho anh ngằng ngằng mín nhooo</h1>
      <GiftBox opened />
    </main>
  )
}
