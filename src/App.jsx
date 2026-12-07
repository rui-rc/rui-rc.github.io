import React, { useEffect, useState } from 'react'
import { TopBar } from './components/TopBar'
import { HomeView } from './components/HomeView'
import { WorkDetailView } from './components/WorkDetailView'
import { AboutView } from './components/AboutView'
import { siteMeta } from './data/archive'

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  if (raw.startsWith('/work/')) {
    return { page: 'work', workId: raw.slice('/work/'.length) }
  }
  if (raw === '/about') {
    return { page: 'about' }
  }
  return { page: 'home' }
}

export default function App() {
  const [route, setRoute] = useState(parseHash)
  const [activeAngle, setActiveAngle] = useState(0)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash())
      setActiveAngle(0)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <>
      <TopBar route={route} dialAngle={activeAngle} />

      {route.page === 'home' && (
        <HomeView activeAngle={activeAngle} onHoverAngle={setActiveAngle} />
      )}
      {route.page === 'work' && (
        <WorkDetailView key={route.workId} workId={route.workId} />
      )}
      {route.page === 'about' && <AboutView />}

      <footer className="colophon">
        <div className="container colophon-inner">
          <span>
            {siteMeta.owner} · {siteMeta.ownerEn} — {siteMeta.issue}
          </span>
          <div className="colophon-links">
            <a href="#/">档案</a>
            <a href="#/about">关于</a>
            <a href={siteMeta.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={siteMeta.cvPath} target="_blank" rel="noreferrer">
              CV ↗
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
