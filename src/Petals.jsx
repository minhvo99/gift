// Cánh hoa rơi phía sau nội dung (trang pháo hoa có nền riêng nên tự che đi)
const PETALS = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37 + 4) % 100}%`,
  width: 14 + ((i * 7) % 13),
  animationDuration: `${11 + ((i * 5) % 8)}s, ${3 + (i % 3)}s`,
  animationDelay: `${-i * 1.7}s, ${-i * 0.6}s`,
  opacity: 0.45 + (i % 4) * 0.13,
}))

export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {PETALS.map((style, i) => (
        <svg key={i} style={style} viewBox="0 0 24 24">
          <path d="M12 23 C 0 15 2 4 9 2 Q 12 5 15 2 C 22 4 24 15 12 23Z" fill={i % 3 ? '#ffb3c1' : '#fff1e6'} />
        </svg>
      ))}
    </div>
  )
}
