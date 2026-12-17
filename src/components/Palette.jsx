// React remembers which set of colors the visitor is viewing.
import { useState } from 'react'
import { Shuffle } from 'lucide-react'

// Each row holds five color codes for one palette.
const palettes = [
  ['#F9BC84', '#FA643C', '#CE365C', '#733D77', '#253365'],
  ['#ECEDB0', '#90D4AD', '#52BAAB', '#167381', '#113854'],
  ['#FADBC4', '#FBB0B2', '#BA98DA', '#726AC9', '#433784'],
]

// Build a small color reference tool.
export default function Palette() {
  // Begin with the first row, which has index zero.
  const [index, setIndex] = useState(0)

  // The remainder operator wraps the index back to zero after the last row.
  function nextPalette() {
    setIndex((index + 1) % palettes.length)
  }

  // Show the colors and let visitors select the codes as text.
  return (
    <article className="palette">
      <h3>Color palettes</h3>
      <div className="colors" aria-live="polite">
        {/* Create one sample per code. CSS handles the layout of each sample. */}
        {palettes[index].map((color) => (
          <div key={color}>
            <svg viewBox="0 0 50 60" aria-hidden="true">
              <rect width="50" height="60" fill={color} />
            </svg>
            {color}
          </div>
        ))}
      </div>
      <button onClick={nextPalette}>
        <Shuffle size={16} /> Next palette
      </button>
    </article>
  )
}
