import React, { useEffect, useRef } from 'react'
import { archiveWorks, siteMeta } from '../data/archive'
import heroPrismImg from '../assets/hero-prism-light.jpg'
import archiveLightImg from '../assets/archive-light-plate.jpg'

export function HomeView() {
  const plateRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return undefined

    let rafId = 0
    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        if (!plateRef.current) return
        const y = Math.min(window.scrollY * 0.06, 26)
        plateRef.current.style.setProperty('--parallax-y', `${y.toFixed(1)}px`)
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const scrollToArchive = (e) => {
    e.preventDefault()
    const el = document.getElementById('selected-archive')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-left">
            <div className="hero-main">
              <h1 className="hero-title">
                <span>{siteMeta.owner}</span>
                <span className="hero-title-en">{siteMeta.ownerEn}</span>
              </h1>
              <p className="hero-positioning">{siteMeta.positioning}</p>
              <div className="hero-actions">
                <a href="#selected-archive" onClick={scrollToArchive} className="btn-primary">
                  <span>浏览精选档案</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a href={siteMeta.cvPath} target="_blank" rel="noreferrer" className="btn-ghost">
                  <span>下载完整履历 CV</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="hero-meta-strip">
              <span className="hero-meta-disciplines">{siteMeta.disciplines}</span>
              <span className="mono">{siteMeta.issue} · {siteMeta.updated}</span>
            </div>
          </div>

          <div className="hero-rule-v" aria-hidden="true" />

          <div className="hero-right">
            <figure style={{ margin: 0 }}>
              <div className="hero-plate-frame" ref={plateRef}>
                <img
                  src={heroPrismImg}
                  alt="自然建筑斜光穿过磨砂光学棱镜与黄铜刻度尺的静物摄影"
                  className="hero-plate-img"
                />
              </div>
              <figcaption className="hero-plate-caption">
                <span>FIG. 00 — 规范折射与实证刻度</span>
                <span>LIGHT &amp; ARCHIVE</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="selected-archive" className="section-block">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">精选档案</h2>
            <span className="section-meta tabular">01 — 04 · SELECTED WORKS</span>
          </div>

          <div className="archive-list">
            {archiveWorks.map((work) => (
              <a key={work.id} href={`#/work/${work.id}`} className="archive-row">
                <span className="archive-no tabular">{work.no}</span>
                <div className="archive-title-group">
                  <span className="archive-title">{work.title}</span>
                  <span className="archive-title-en">{work.titleEn}</span>
                </div>
                <p className="archive-oneline">{work.oneLine}</p>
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

      <section className="section-block">
        <div className="container interlude-grid">
          <figure className="interlude-plate" style={{ margin: 0 }}>
            <img
              src={archiveLightImg}
              alt="午后斜光投射在棉纸档案叠页、光学透镜与黄铜标尺上的桌面摄影"
              loading="lazy"
            />
          </figure>

          <div className="interlude-copy">
            <h2>先立可检验的假设，再用真实语料与能运行的系统作答。</h2>
            <p>
              {siteMeta.affiliation}。关注人工智能法、信息安全法与法律实证研究，习惯把抽象规范拆解到可复核的样本、规则与代码层面。
            </p>
            <div className="interlude-links">
              <a href="#/about" className="btn-primary">
                <span>关于与硬核履历</span>
                <span aria-hidden="true">→</span>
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
        </div>
      </section>
    </main>
  )
}
