import { useState, useEffect, useRef } from 'react'

export function useTypewriter(strings: string[], speed = 60, pause = 2400) {
  const [displayed, setDisplayed] = useState('')
  const [idx, setIdx] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'erasing'>('typing')
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const current = strings[idx]

    if (phase === 'typing') {
      if (displayed.length < current.length) {
        timeout.current = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          speed
        )
      } else {
        timeout.current = setTimeout(() => setPhase('pausing'), pause)
      }
    } else if (phase === 'pausing') {
      timeout.current = setTimeout(() => setPhase('erasing'), 400)
    } else if (phase === 'erasing') {
      if (displayed.length > 0) {
        timeout.current = setTimeout(
          () => setDisplayed(displayed.slice(0, -1)),
          speed / 2
        )
      } else {
        setIdx((i) => (i + 1) % strings.length)
        setPhase('typing')
      }
    }

    return () => {
      if (timeout.current) clearTimeout(timeout.current)
    }
  }, [displayed, phase, idx, strings, speed, pause])

  return { text: displayed, phase }
}
