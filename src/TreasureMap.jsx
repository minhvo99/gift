import { motion } from 'motion/react'

const HEART = 'M0 150 C-60 100 -170 40 -170 -50 C-170 -120 -120 -145 -85 -145 C-45 -145 -15 -120 0 -90 C15 -120 45 -145 85 -145 C120 -145 170 -120 170 -50 C170 40 60 100 0 150Z'
const LEGS = [
  'M80 95 C 125 60, 175 85, 165 135 S 205 215, 262 168',
  'M262 168 C 320 95, 400 85, 450 125 S 520 235, 590 160',
]
const CHEST = [{ x: 262, y: 150 }, { x: 590, y: 140 }]
const spring = { type: 'spring', stiffness: 90, damping: 13 }

const Island = ({ x }) => (
  <path d={HEART} transform={`translate(${x} 168)`} fill="#ffd9d6" stroke="#ff9fb0" strokeWidth="28" strokeLinejoin="round" paintOrder="stroke" />
)

const Rose = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 0 Q 5 -22 0 -42" stroke="#4f7a5b" strokeWidth="6" />
    <path d="M3 -16 Q 20 -34 28 -20 Q 18 -8 3 -16Z" fill="#4f7a5b" />
    <path d="M0 -38 C -24 -38 -26 -62 -18 -72 Q -8 -66 0 -76 Q 8 -66 18 -72 C 26 -62 24 -38 0 -38Z" fill="#d6284b" />
    <path d="M-9 -58 Q 0 -44 10 -58 M-3 -62 Q 1 -56 5 -62" stroke="#8c1734" strokeWidth="3.5" />
  </g>
)

// part: chặng hiện tại (0 | 1), progress: 0..1 trong chặng đó
export default function TreasureMap({ part, progress }) {
  return (
    <svg className="map" viewBox="0 0 800 340" aria-hidden="true">
      {/* Chặng đầu chỉ có một trái tim ở giữa, chặng sau hiện thêm trái tim thứ hai */}
      <motion.g initial={false} animate={{ x: part === 0 ? 190 : 0 }} transition={spring}>
        {part === 1 && (
          <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 0.2 }}>
            <Island x={590} />
            <Rose x={695} y={165} />
          </motion.g>
        )}
        <Island x={210} />
        <Rose x={190} y={278} />
        {LEGS.slice(0, part + 1).map((d, i) => (
          <g key={d} fill="none" strokeLinecap="round">
            <mask id={`leg-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="340">
              <motion.path
                d={d}
                stroke="#fff"
                strokeWidth="20"
                strokeLinecap="butt"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: i < part ? 1 : progress }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
            </mask>
            <path d={d} stroke="#d6284b" strokeWidth="8" strokeDasharray="1 17" mask={`url(#leg-${i})`} />
          </g>
        ))}
        {part === 1 && <path d="M249 155 l26 26 M275 155 l-26 26" stroke="#d6284b" strokeWidth="9" strokeLinecap="round" />}
        <motion.g initial={false} animate={CHEST[part]} transition={spring}>
          <ellipse cx="0" cy="34" rx="46" ry="8" fill="#f2aeb4" />
          <g stroke="#4a1230" strokeWidth="5" strokeLinejoin="round">
            <path d="M-38 0 V-10 Q-38 -32 -16 -32 H16 Q38 -32 38 -10 V0Z" fill="#8c2a4e" />
            <path d="M-38 0 H38 V32 H-38Z" fill="#b8406a" />
            <path d="M0 18 C -20 5 -14 -10 -6 -10 Q -1 -10 0 -5 Q 1 -10 6 -10 C 14 -10 20 5 0 18Z" fill="#ffd27d" strokeWidth="4" />
          </g>
        </motion.g>
      </motion.g>
    </svg>
  )
}
