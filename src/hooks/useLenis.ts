import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from '../lib/gsap'
import { ScrollTrigger } from '../lib/gsap'

let lenis: Lenis | null = null

export function useLenis() {
  useEffect(() => {
    lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis?.destroy()
      lenis = null
    }
  }, [])
}

export { lenis }
