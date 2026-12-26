import { useState } from 'react'

const LAYOUTS = {
  1: [[160, 95]],
  2: [[108, 110], [212, 96]],
  3: [[84, 130], [160, 70], [236, 126]],
  4: [[70, 142], [124, 72], [204, 78], [252, 146]],
  5: [[62, 150], [104, 74], [168, 128], [222, 66], [262, 146]],
}

const FLOWERS = [
  { petals: 8, rx: 9, ry: 21, offset: 21, color: '#c62f3f', heart: '#f2b632' },
  { petals: 5, rx: 15, ry: 19, offset: 18, color: '#f0a3a0', heart: '#8f1724' },
  { petals: 12, rx: 5.5, ry: 21, offset: 22, color: '#fff8ea', heart: '#e8a020' },
  { petals: 6, rx: 13, ry: 20, offset: 19, color: '#e2602f', heart: '#5c0f1c' },
  { petals: 7, rx: 11, ry: 19, offset: 19, color: '#7c8fd0', heart: '#fbe3a2' },
]

export default function Bouquet({ phrases, onAllOpen }) {
  const [opened, setOpened] = useState([])
  const [current, setCurrent] = useState(null)
  const layout = LAYOUTS[phrases.length]

  const open = (index) => {
    setCurrent(index)
    if (opened.includes(index)) return
    const next = [...opened, index]
    setOpened(next)
    if (next.length === phrases.length) onAllOpen()
  }

  return (
    <div className="bouquet">
      <div className="bouquet-stage">
        <svg aria-hidden="true" viewBox="0 0 320 380">
          {layout.map(([x, y], index) => (
            <path d={`M${x} ${y} Q${(x + 160) / 2 + (x - 160) * 0.25} 200 160 330`} fill="none" key={index} stroke="#4f7a52" strokeWidth="5" />
          ))}
          {[[96, 196, -48], [222, 196, 48], [132, 176, -24], [190, 176, 24]].map(([x, y, angle]) => (
            <ellipse cx={x} cy={y} fill="#6b9a68" key={x} rx="11" ry="32" transform={`rotate(${angle} ${x} ${y})`} />
          ))}
          <path d="M66 214 L160 246 L254 214 L186 368 Q160 380 134 368Z" fill="#fff6e6" />
          <path d="M66 214 L160 246 L134 368Z" fill="#f1dcc0" />
          <path d="M112 312 Q160 330 208 312 L203 327 Q160 344 118 327Z" fill="#8f1724" />
        </svg>
        {layout.map(([x, y], index) => {
          const flower = FLOWERS[index]
          const isOpen = opened.includes(index)
          return (
            <button
              aria-label={isOpen ? `Fleur ${index + 1} : ${phrases[index]}` : `Faire éclore la fleur ${index + 1}`}
              className={`flower ${isOpen ? 'is-open' : ''}`}
              key={index}
              onClick={() => open(index)}
              style={{ left: `${(x / 320) * 100}%`, top: `${(y / 380) * 100}%` }}
              type="button"
            >
              <svg aria-hidden="true" viewBox="-50 -50 100 100">
                <g className="petals">
                  {Array.from({ length: flower.petals }, (_, petal) => (
                    <ellipse cy={-flower.offset} fill={flower.color} key={petal} rx={flower.rx} ry={flower.ry} stroke="rgb(60 10 20 / 0.16)" transform={`rotate(${(petal * 360) / flower.petals})`} />
                  ))}
                </g>
                <circle fill={flower.heart} r="10" />
              </svg>
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="bouquet-phrase" key={current}>
        {current === null ? 'Touche les fleurs, une par une.' : phrases[current]}
      </p>
    </div>
  )
}
