export default function GiftBox({ opened = false }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" stroke="#4a1230" strokeWidth="7" strokeLinejoin="round" overflow="visible">
      <rect x="32" y="96" width="136" height="88" rx="8" fill="#d6284b" />
      <rect x="86" y="96" width="28" height="88" fill="#fff1e6" />
      <g transform={opened ? 'translate(34 -22) rotate(24 100 80)' : undefined}>
        <path d="M100 62 C 60 58, 36 38, 52 22 S 96 30, 100 62Z M100 62 C 140 58, 164 38, 148 22 S 104 30, 100 62Z" fill="#fff1e6" />
        <rect x="20" y="62" width="160" height="38" rx="8" fill="#ee4f6c" />
        <rect x="84" y="62" width="32" height="38" fill="#fff1e6" />
      </g>
    </svg>
  )
}
