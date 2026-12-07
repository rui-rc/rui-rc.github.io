import React, { useEffect, useRef } from 'react'

/**
 * Personal Symbolism (B x C Fusion):
 * Swiss Precision Calibration Dial + Op-Art Kinetic Moire Rings
 * sliced diagonally by a luminous Klein-Blue optical refraction rift.
 * Supports:
 * - Cursor-tracking damped counter-rotation
 * - Scroll-depth rotation
 * - Linked dial angle offset when hovering archive rows (01-05)
 * - Subtle optical shimmer along the Klein-Blue rift
 */
export function OpticalDialTotem({ activeAngle = 0 }) {
  const outerRef = useRef(null)
  const innerRef = useRef(null)
  const riftRef = useRef(null)
  const angleRef = useRef(activeAngle)

  useEffect(() => {
    angleRef.current = activeAngle
  }, [activeAngle])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return undefined

    let targetX = 0
    let targetY = 0
    let curX = 0
    let curY = 0
    let curAngle = 0
    let scrollDeg = 0
    let rafId = 0

    const animate = () => {
      curX += (targetX - curX) * 0.08
      curY += (targetY - curY) * 0.08
      curAngle += (angleRef.current - curAngle) * 0.09

      if (outerRef.current) {
        const outerDeg = curX * 12 + scrollDeg * 0.16 + curAngle * 0.45
        outerRef.current.style.transform = `rotate(${outerDeg.toFixed(2)}deg)`
      }
      if (innerRef.current) {
        const innerDeg = -curY * 16 - scrollDeg * 0.24 - curAngle * 0.85
        innerRef.current.style.transform = `rotate(${innerDeg.toFixed(2)}deg)`
      }
      if (riftRef.current) {
        const tx = curX * 5
        const ty = curY * -5
        const tilt = curX * 2.5
        riftRef.current.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${tilt.toFixed(2)}deg)`
      }

      const settled =
        Math.abs(targetX - curX) < 0.002 &&
        Math.abs(targetY - curY) < 0.002 &&
        Math.abs(angleRef.current - curAngle) < 0.05

      if (!settled) {
        rafId = window.requestAnimationFrame(animate)
      } else {
        rafId = 0
      }
    }

    const kick = () => {
      if (!rafId) rafId = window.requestAnimationFrame(animate)
    }

    const onPointerMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2
      targetY = (e.clientY / window.innerHeight - 0.5) * 2
      kick()
    }

    const onScroll = () => {
      scrollDeg = Math.min(window.scrollY, 960)
      kick()
    }

    kick()
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [activeAngle])

  const moireRings = []
  for (let i = 0; i < 22; i += 1) {
    const r = 78 + i * 7.4
    const dash = i % 3 === 0 ? `${Math.round(r * 1.65)} ${Math.round(r * 0.32)}` : undefined
    const strokeW = i % 5 === 0 ? 2.1 : 1.15
    moireRings.push(
      <circle
        key={`m-${i}`}
        cx="260"
        cy="260"
        r={r.toFixed(1)}
        fill="none"
        stroke="#0D0E10"
        strokeWidth={strokeW}
        strokeDasharray={dash}
        opacity={i % 2 === 0 ? 0.92 : 0.62}
      />,
    )
  }

  const ticks = []
  for (let deg = 0; deg < 360; deg += 5) {
    const rad = (deg * Math.PI) / 180
    const isMajor = deg % 30 === 0
    const r1 = isMajor ? 142 : 150
    const r2 = 162
    const x1 = 260 + Math.cos(rad) * r1
    const y1 = 260 + Math.sin(rad) * r1
    const x2 = 260 + Math.cos(rad) * r2
    const y2 = 260 + Math.sin(rad) * r2
    ticks.push(
      <line
        key={`t-${deg}`}
        x1={x1.toFixed(1)}
        y1={y1.toFixed(1)}
        x2={x2.toFixed(1)}
        y2={y2.toFixed(1)}
        stroke="#0D0E10"
        strokeWidth={isMajor ? 2 : 0.9}
      />,
    )
  }

  return (
    <div className="totem-stage reveal-totem" aria-hidden="true">
      <svg
        viewBox="0 0 520 520"
        className="totem-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="optical-rift-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="7" result="blur1" />
            <feGaussianBlur stdDeviation="2.2" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="rift-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0038FF" stopOpacity="0" />
            <stop offset="16%" stopColor="#0038FF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#1A56FF" stopOpacity="1" />
            <stop offset="84%" stopColor="#0038FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0038FF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="core-beam" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g ref={outerRef} className="totem-layer-outer" style={{ transformOrigin: '260px 260px' }}>
          {moireRings}
          <path
            d="M 260 22 A 238 238 0 0 1 498 260"
            fill="none"
            stroke="#0D0E10"
            strokeWidth="12"
          />
          <path
            d="M 260 498 A 238 238 0 0 1 56 382"
            fill="none"
            stroke="#0D0E10"
            strokeWidth="8"
          />
        </g>

        <g ref={innerRef} className="totem-layer-inner" style={{ transformOrigin: '260px 260px' }}>
          <circle cx="260" cy="260" r="168" fill="#FAFAFA" fillOpacity="0.72" />
          {ticks}
          <path
            d="M 260 116 A 144 144 0 0 0 116 260"
            fill="none"
            stroke="#0D0E10"
            strokeWidth="14"
          />
          <path
            d="M 384 260 A 124 124 0 0 1 260 384"
            fill="none"
            stroke="#0D0E10"
            strokeWidth="10"
          />
          <circle cx="260" cy="260" r="76" fill="none" stroke="#0D0E10" strokeWidth="1.5" />
          <circle cx="260" cy="260" r="46" fill="#0D0E10" fillOpacity="0.96" />
          <circle cx="260" cy="260" r="24" fill="#FAFAFA" />
        </g>

        <g ref={riftRef} className="totem-rift-group" style={{ transformOrigin: '260px 260px' }}>
          <line
            x1="44"
            y1="476"
            x2="476"
            y2="44"
            stroke="#FAFAFA"
            strokeWidth="22"
            strokeLinecap="round"
            opacity="0.92"
          />
          <line
            x1="34"
            y1="486"
            x2="486"
            y2="34"
            stroke="url(#rift-grad)"
            strokeWidth="9"
            strokeLinecap="round"
            filter="url(#optical-rift-glow)"
            className="totem-rift-pulse"
          />
          <line
            x1="64"
            y1="456"
            x2="456"
            y2="64"
            stroke="url(#core-beam)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <rect
            x="253"
            y="253"
            width="14"
            height="14"
            rx="7"
            fill="#0038FF"
            stroke="#FAFAFA"
            strokeWidth="2.5"
          />
        </g>
      </svg>
    </div>
  )
}
