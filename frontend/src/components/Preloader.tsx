import { useEffect, useState } from 'react'
import { BG, FG, TOTAL_MS, EXIT_MS, ONCE } from './preloaderConfig'

type Phase = 'in' | 'out' | 'done'

const NAME = 'Atif Raza'
const IN_MS = 450
const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)'
const EASE_IN = 'cubic-bezier(0.7, 0, 0.84, 0)'
const BELOW = 'translateY(110%)'
const ABOVE = 'translateY(-110%)'
const HOME = 'translateY(0)'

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
  const chars = NAME.split('')

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        backgroundColor: BG,
        opacity: out ? 0 : 1,
        transition: 'opacity ' + EXIT_MS + 'ms ease-out',
      }}
    >
      <div className="flex flex-col items-center" style={{ color: FG }}>
        <div
          className="flex"
          style={{ fontSize: 'clamp(2.5rem, 11vw, 8rem)', letterSpacing: '-0.03em', fontWeight: 500 }}
        >
          {chars.map(function (ch, i) {
            const y = out ? ABOVE : armed ? HOME : BELOW
            return (
              <span key={i} className="inline-block overflow-hidden leading-[1.1]">
                <span
                  className="inline-block"
                  style={{
                    transform: y,
                    transition: 'transform ' + (out ? 240 : IN_MS) + 'ms ' + (out ? EASE_IN : EASE_OUT),
                    transitionDelay: (out ? i * 12 : i * 35) + 'ms',
                  }}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              </span>
            )
          })}
        </div>
        <span
          className="mt-4 block h-px w-full origin-center"
          style={{
            backgroundColor: FG,
            opacity: 0.3,
            transform: armed ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'transform 600ms ' + EASE_OUT + ' 150ms',
          }}
        />
        <span
          className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em]"
          style={{
            opacity: armed ? 0.5 : 0,
            transition: 'opacity 500ms ease-out 250ms',
          }}
        >
          Portfolio 2026
        </span>
      </div>
    </div>
  )
}
