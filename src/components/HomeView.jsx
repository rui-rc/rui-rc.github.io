import React from 'react'
import { archiveWorks, siteMeta } from '../data/archive'
import { OpticalDialTotem } from './OpticalDialTotem'

export function HomeView() {
  const scrollToArchive = (e) => {
    e.preventDefault()
    const el = document.getElementById('selected-archive')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main>
      <section className="hero-stage">
        <div className="container hero-inner">
          <div className="hero-left">
            <h1 className="hero-title">
              {siteMeta.owner}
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

            <div className="hero-meta-bar">
              <span className="hero-disciplines">{siteMeta.disciplines}</span>
              <span className="mono tabular">{siteMeta.issue} · {siteMeta.updated}</span>
            </div>
          </div>

          <div className="hero-right">
            <OpticalDialTotem />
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
