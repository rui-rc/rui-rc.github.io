import React, { useEffect, useRef } from 'react'
import { archiveWorks, siteMeta } from '../data/archive'
import { OpticalDialTotem } from './OpticalDialTotem'

export function HomeView({ activeAngle, onHoverAngle }) {
  const listRef = useRef(null)

  useEffect(() => {
    const container = listRef.current
    if (!container) return undefined
    const items = container.querySelectorAll('.archive-row')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    )

    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollToArchive = (e) => {
    e.preventDefault()
    const el = document.getElementById('selected-archive')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="page-enter">
      <section className="hero-stage">
        <div className="container hero-inner">
          <div className="hero-left">
            <h1 className="hero-title reveal-up" style={{ '--delay': '0ms' }}>
              {siteMeta.owner}
              <span className="hero-title-en">{siteMeta.ownerEn}</span>
            </h1>
            <p className="hero-tagline reveal-up" style={{ '--delay': '90ms' }}>
              {siteMeta.tagline}
            </p>

            <div className="hero-actions reveal-up" style={{ '--delay': '170ms' }}>
              <a href="#selected-archive" onClick={scrollToArchive} className="btn-primary">
                <span>进入档案</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a href={siteMeta.cvPath} target="_blank" rel="noreferrer" className="btn-ghost">
                <span>CV PDF</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="hero-meta-bar reveal-up" style={{ '--delay': '240ms' }}>
              <span className="hero-disciplines">{siteMeta.disciplines}</span>
              <span className="mono tabular">{siteMeta.issue} · {siteMeta.updated}</span>
            </div>
          </div>

          <div className="hero-right">
            <OpticalDialTotem activeAngle={activeAngle} />
          </div>
        </div>
      </section>

      <section id="selected-archive" className="section-block">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">档案目录</h2>
            <span className="section-meta tabular">01 — 05</span>
          </div>

          <div
            className="archive-list"
            ref={listRef}
            onMouseLeave={() => onHoverAngle(0)}
          >
            {archiveWorks.map((work, idx) => (
              <a
                key={work.id}
                href={`#/work/${work.id}`}
                className="archive-row"
                style={{ '--stagger': `${idx * 65}ms` }}
                onMouseEnter={() => onHoverAngle(work.dialAngle)}
                onFocus={() => onHoverAngle(work.dialAngle)}
              >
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
            <span>十四五国重点课题</span>
            <span className="verify-sep" aria-hidden="true">/</span>
            <span>×2 国家级项目负责人</span>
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
