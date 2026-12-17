// State remembers values between renders. An effect runs the clock.
import { useEffect, useState } from 'react'

// Start each focus session with 25 minutes, measured in seconds.
const duration = 25 * 60

// Display a countdown that visitors can pause or restart.
export default function Timer() {
  // A null finish time means the clock is paused.
  const [finish, setFinish] = useState(null)
  const [seconds, setSeconds] = useState(duration)

  // Check the actual time so switching browser tabs won't slow the timer.
  useEffect(() => {
    if (!finish) return

    // Stop at zero even if the browser skipped a few updates.
    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((finish - Date.now()) / 1000))
      setSeconds(remaining)
      if (!remaining) setFinish(null)
    }, 250)

    // Remove the old interval when the clock stops or the component disappears.
    return () => clearInterval(interval)
  }, [finish])

  // Stop the clock and restore the full session length.
  function reset() {
    setFinish(null)
    setSeconds(duration)
  }

  // Pause a running session or calculate the end time in milliseconds.
  function toggle() {
    if (!seconds) setSeconds(duration)
    setFinish(finish ? null : Date.now() + (seconds || duration) * 1000)
  }

  // Format single digits with a leading zero.
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0')
  const remainder = String(seconds % 60).padStart(2, '0')

  // Show the current time and connect each button to its function.
  return (
    <article className="timer">
      <h3>Focus timer</h3>
      <strong>
        {minutes}:{remainder}
      </strong>
      <div>
        <button onClick={toggle}>{finish ? 'Pause' : 'Start'}</button>
        <button onClick={reset}>Reset</button>
      </div>
    </article>
  )
}
