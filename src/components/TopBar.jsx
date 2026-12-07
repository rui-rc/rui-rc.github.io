import React from 'react'
import { siteMeta } from '../data/archive'

export function TopBar({ route, dialAngle = 0 }) {
  const isHome = route.page === 'home' || route.page === 'work'
  const isAbout = route.page === 'about'

  return (
    <header className="masthead">
      <div className="container masthead-inner">
        <a href="#/" className="masthead-brand" aria-label="返回首页">
          <svg
            viewBox="0 0 64 64"
            className="brand-mark"
            style={{ transform: `rotate(${dialAngle * 0.6}deg)` }}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="32"
              cy="32"
              r="24"
              fill="none"
              stroke="#0D0E10"
              strokeWidth="4.5"
              strokeDasharray="100 24"
              transform="rotate(-35 32 32)"
            />
            <circle
              cx="32"
              cy="32"
              r="14"
              fill="none"
              stroke="#0D0E10"
              strokeWidth="2.5"
              strokeDasharray="58 18"
              transform="rotate(20 32 32)"
            />
            <line
              x1="10"
              y1="54"
              x2="54"
              y2="10"
              stroke="#0038FF"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="masthead-brand-cn">{siteMeta.owner}</span>
          <span className="masthead-brand-en">{siteMeta.ownerEn}</span>
        </a>

        <nav className="masthead-nav" aria-label="主导航">
          <a href="#/" className={`nav-link${isHome ? ' is-active' : ''}`}>
            档案
          </a>
          <a href="#/about" className={`nav-link${isAbout ? ' is-active' : ''}`}>
            关于
          </a>
          <a
            href={siteMeta.github}
            target="_blank"
            rel="noreferrer"
            className="nav-link"
          >
            GitHub
          </a>
          <a
            href={siteMeta.cvPath}
            target="_blank"
            rel="noreferrer"
            className="nav-link-accent"
          >
            CV PDF ↗
          </a>
        </nav>
      </div>
    </header>
  )
}
