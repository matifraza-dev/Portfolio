import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

let preloaderDone = false
if (typeof window !== 'undefined') {
  window.addEventListener('preloader:done', function () { preloaderDone = true })
}

type From = 'up' | 'scale'

type Props = {
  children: ReactNode
  delay?: number
  afterPreloader?: boolean
  from?: From
}

function hidden(from: From) {
  if (from === 'scale') return 'scale(0.92) translateY(32px)'
  return 'translateY(72px)'
}

export default function Reveal({ children, delay = 0, afterPreloader = false, from = 'up' }: Props) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(function () {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(function () {
    if (visible) return undefined
    const el = ref.current
    if (!el) return undefined
    const target: Element = el
    let io: IntersectionObserver | undefined
    let waiting = false

    function watch() {
      waiting = false
      io = new IntersectionObserver(function (entries) {
        if (entries[0] && entries[0].isIntersecting) {
          setVisible(true)
          if (io) io.disconnect()
        }
      }, { threshold: 0.05, rootMargin: '0px 0px -80px 0px' })
      io.observe(target)
    }

    if (afterPreloader && !preloaderDone) {
      waiting = true
      window.addEventListener('preloader:done', watch, { once: true })
    } else {
      watch()
    }

    return function () {
      if (io) io.disconnect()
      if (waiting) window.removeEventListener('preloader:done', watch)
    }
  }, [visible, afterPreloader])

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : hidden(from),
        filter: visible ? 'none' : 'blur(10px)',
        transition:
          'opacity 1000ms ' + EASE + ' ' + delay + 'ms, transform 1000ms ' + EASE + ' ' + delay + 'ms, filter 900ms ' + EASE + ' ' + delay + 'ms',
        willChange: visible ? 'auto' : 'opacity, transform, filter',
      }}
    >
      {children}
    </div>
  )
}
