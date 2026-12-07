import React from 'react'
import { siteMeta } from '../data/archive'

export function TopBar({ route }) {
  const isHome = route.page === 'home' || route.page === 'work'
  const isAbout = route.page === 'about'

  return (
    <header className="masthead">
      <div className="container masthead-inner">
        <a href="#/" className="masthead-brand" aria-label="返回首页">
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
