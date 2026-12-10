import { useEffect, useState } from 'react'
import { BG, FG, TOTAL_MS, EXIT_MS, ONCE } from './preloaderConfig'

type Phase = 'in' | 'out' | 'done'

const NAME = 'Atif Raza'
const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)'
const IRIS = 'cubic-bezier(0.76, 0, 0.24, 1)'
const OPEN = 'circle(72vmax at center)'
const SHUT = 'circle(0px at center)'
const BLACK_MS = 520
const BLUE_DELAY = 150
const BLUE_MS = 520
const TEXT_AT = 480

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
  const [phase, setPhase] = useState<Phase>(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return 'done'
    if (alreadySeen()) return 'done'
    return 'in'
  })
  const [armed, setArmed] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (phase === 'done') {
      window.dispatchEvent(new Event('preloader:done'))
      return undefined
    }
    const t0 = window.setTimeout(() => setArmed(true), 30)
    const t3 = window.setTimeout(() => setShown(true), TEXT_AT)
    const t1 = window.setTimeout(() => setPhase('out'), TOTAL_MS - EXIT_MS)
    const t2 = window.setTimeout(() => {
      markSeen()
      setPhase('done')
      window.dispatchEvent(new Event('preloader:done'))
    }, TOTAL_MS)
    return () => {
      window.clearTimeout(t0)
      window.clearTimeout(t3)
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [])

  if (phase === 'done') return null

  const out = phase === 'out'

  return (
    <>
      {/* Hides the whole site (navbar included) until the iris starts closing */}
      {!out && <style>{'.site-shell{visibility:hidden}'}</style>}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100]"
        style={{
          backgroundColor: '#ffffff',
          clipPath: out ? SHUT : OPEN,
          transition: 'clip-path ' + EXIT_MS + 'ms ' + IRIS,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: FG,
            clipPath: armed ? OPEN : SHUT,
            transition: 'clip-path ' + BLACK_MS + 'ms ' + IRIS,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: BG,
            clipPath: armed ? OPEN : SHUT,
            transition: 'clip-path ' + BLUE_MS + 'ms ' + IRIS + ' ' + BLUE_DELAY + 'ms',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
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
                opacity: shown ? 1 : 0,
                filter: shown ? 'blur(0px)' : 'blur(14px)',
                letterSpacing: shown ? '-0.03em' : '0.14em',
                transition: 'opacity 500ms ease-out, filter 600ms ' + EASE_OUT + ', letter-spacing 750ms ' + EASE_OUT,
              }}
            >
              {NAME}
            </span>
            <span
              className="mt-4 block h-px w-full origin-center"
              style={{
                backgroundColor: FG,
                opacity: 0.5,
                transform: shown ? 'scaleX(1)' : 'scaleX(0)',
                transition: 'transform 600ms ' + EASE_OUT + ' 150ms',
              }}
            />
            <span
              className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em]"
              style={{
                opacity: shown ? 0.75 : 0,
                transition: 'opacity 500ms ease-out 250ms',
              }}
            >
              Portfolio 2026
            </span>
          </div>
        </div>
      </div>
    </>
  )
}