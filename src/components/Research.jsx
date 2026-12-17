// Only the copy control needs local state.
import { useState } from 'react'

// Draw proportional horizontal bars for nonnegative numbers.
export function Chart({ values, title }) {
  const maximum = Math.max(1, ...values.map(([, value]) => value))

  // Keep the numbers visible even without the bars.
  return (
    <figure>
      {values.map(([label, value]) => (
        <div className="bar" key={label}>
          {label}
          <svg
            viewBox="0 0 100 6"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <rect width={(100 * value) / maximum} height="6" />
          </svg>
          {value}
        </div>
      ))}
      <figcaption>
        {title} · Scale 0–{maximum}
      </figcaption>
    </figure>
  )
}

// Limit horizontal scrolling to the table on small screens.
export function FinancialTable({ columns, rows }) {
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            {columns.map((name) => (
              <th key={name}>{name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...values]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {values.map((value, index) => (
                <td key={index}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Highlight common SQL words without inserting raw HTML.
export function Code({ code, language }) {
  const [label, setLabel] = useState('Copy')
  const tokens = code.split(
    /(\b(?:SELECT|SUM|AS|FROM|GROUP BY|ORDER BY|DESC|WHERE|JOIN)\b)/gi,
  )

  // Report clipboard restrictions instead of showing a false success.
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setLabel('Copied')
    } catch {
      setLabel('Select text manually')
    }
  }

  // Every odd token is a matched keyword.
  return (
    <div className="code">
      <div>
        {language}
        <button onClick={copy}>{label}</button>
      </div>
      <pre>
        <code>
          {tokens.map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}
        </code>
      </pre>
    </div>
  )
}
