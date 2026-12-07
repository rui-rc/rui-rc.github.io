import React, { useEffect, useRef } from 'react'
import { archiveWorks, siteMeta } from '../data/archive'
import heroObsidianImg from '../assets/hero-obsidian-prism.jpg'

export function HomeView() {
  const stageRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return undefined

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        if (!imgRef.current) return
        const y = Math.min(window.scrollY * 0.08, 34)
        imgRef.current.style.setProperty('--parallax-y', `${y.toFixed(1)}px`)
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const handlePointerMove = (e) => {
    if (!stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    stageRef.current.style.setProperty('--mx', `${x.toFixed(1)}%`)
    stageRef.current.style.setProperty('--my', `${y.toFixed(1)}%`)
  }

  const scrollToArchive = (e) => {
    e.preventDefault()
    const el = document.getElementById('selected-archive')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main>
      <section className="hero-stage" ref={stageRef} onPointerMove={handlePointerMove}>
        <div className="hero-optical-bg" aria-hidden="true">
          <img
            ref={imgRef}
            src={heroObsidianImg}
            alt=""
            className="hero-optical-img"
          />
          <div className="hero-optical-scrim" />
          <div className="hero-cursor-light" />
        </div>

        <div className="container hero-content">
          <div className="hero-headline-block">
            <h1 className="hero-title">
              <span>{siteMeta.owner}</span>
              <span className="hero-title-en">{siteMeta.ownerEn}</span>
            </h1>
            <p className="hero-tagline">{siteMeta.tagline}</p>
            <div className="hero-actions">
              <a href="#selected-archive" onClick={scrollToArchive} className="btn-primary">
                <span>进入档案</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a href={siteMeta.cvPath} target="_blank" rel="noreferrer" className="btn-ghost">
                <span>CV PDF</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="hero-footer-bar">
            <span className="hero-disciplines">{siteMeta.disciplines}</span>
            <span className="mono tabular">{siteMeta.issue} · {siteMeta.updated}</span>
          </div>
        </div>
      </section>

      <section id="selected-archive" className="section-block">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">档案目录</h2>
            <span className="section-meta tabular">01 — 04</span>
          </div>

          <div className="archive-list">
            {archiveWorks.map((work) => (
              <a key={work.id} href={`#/work/${work.id}`} className="archive-row">
                <span className="archive-no tabular">{work.no}</span>
                <div className="archive-title-group">
                  <span className="archive-title">{work.title}</span>
                  <span className="archive-title-en">{work.titleEn}</span>
                </div>
                <p className="archive-cue">{work.cue}</p>
                <span className="archive-kind tabular">
                  {work.kind} · {work.year}
                </span>
                <span className="archive-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="verify-strip">
        <div className="container verify-inner">
          <div className="verify-facts">
            <span>{siteMeta.affiliation}</span>
            <span className="verify-sep" aria-hidden="true">/</span>
            <span>法考 A 证</span>
            <span className="verify-sep" aria-hidden="true">/</span>
            <span>挑战杯国二</span>
          </div>
          <div className="verify-links">
            <a href="#/about" className="btn-ghost">
              关于与履历 →
            </a>
            <a
              href={siteMeta.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost mono"
            >
              {siteMeta.githubHandle} ↗
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
