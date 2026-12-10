import { useEffect, useState } from 'react'
import { BG, FG, TOTAL_MS, EXIT_MS, ONCE } from './preloaderConfig'

type Phase = 'in' | 'out' | 'done'

const NAME = 'Atif Raza'
const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)'
const IRIS = 'cubic-bezier(0.76, 0, 0.24, 1)'
const OPEN = 'circle(72vmax at center)'
const SHUT = 'circle(0px at center)'

function alreadySeen() {
  if (!ONCE) return false
  try {
    return window.sessionStorage.getItem('preloader-seen') === '1'
  } catch {
    return false
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem('preloader-seen', '1')
  } catch {
    // storage unavailable, ignore
  }
}

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>(function () {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return 'done'
    if (alreadySeen()) return 'done'
    return 'in'
  })
  const [armed, setArmed] = useState(false)

  useEffect(function () {
    if (phase === 'done') {
      window.dispatchEvent(new Event('preloader:done'))
      return undefined
    }
    const t0 = window.setTimeout(function () { setArmed(true) }, 30)
    const t1 = window.setTimeout(function () { setPhase('out') }, TOTAL_MS - EXIT_MS)
    const t2 = window.setTimeout(function () {
      markSeen()
      setPhase('done')
      window.dispatchEvent(new Event('preloader:done'))
    }, TOTAL_MS)
    return function () {
      window.clearTimeout(t0)
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [])

  if (phase === 'done') return null

  const out = phase === 'out'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        backgroundColor: BG,
        clipPath: out ? SHUT : OPEN,
        transition: 'clip-path ' + EXIT_MS + 'ms ' + IRIS,
      }}
    >
      <div
        className="flex flex-col items-center"
        style={{
          color: FG,
          opacity: out ? 0 : 1,
          transform: out ? 'scale(0.9)' : 'scale(1)',
          transition: 'opacity ' + Math.round(EXIT_MS * 0.6) + 'ms ease-out, transform ' + EXIT_MS + 'ms ' + IRIS,
        }}
      >
        <span
          className="block whitespace-nowrap"
          style={{
            fontSize: 'clamp(2.5rem, 11vw, 8rem)',
            fontWeight: 500,
            opacity: armed ? 1 : 0,
            filter: armed ? 'blur(0px)' : 'blur(14px)',
            letterSpacing: armed ? '-0.03em' : '0.14em',
            transition: 'opacity 600ms ease-out, filter 700ms ' + EASE_OUT + ', letter-spacing 800ms ' + EASE_OUT,
          }}
        >
          {NAME}
        </span>
        <span
          className="mt-4 block h-px w-full origin-center"
          style={{
            backgroundColor: FG,
            opacity: 0.5,
            transform: armed ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'transform 600ms ' + EASE_OUT + ' 200ms',
          }}
        />
        <span
          className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em]"
          style={{
            opacity: armed ? 0.75 : 0,
            transition: 'opacity 500ms ease-out 300ms',
          }}
        >
          Portfolio 2026
        </span>
      </div>
    </div>
  )
}
