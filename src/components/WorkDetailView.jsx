import React from 'react'
import { archiveWorks } from '../data/archive'
import { BenchmarkDiagram, CyberbullyingDiagram } from './EditorialDiagrams'

export function WorkDetailView({ workId }) {
  const index = archiveWorks.findIndex((w) => w.id === workId)
  const work = index >= 0 ? archiveWorks[index] : archiveWorks[0]
  const prev = index > 0 ? archiveWorks[index - 1] : null
  const next = index >= 0 && index < archiveWorks.length - 1 ? archiveWorks[index + 1] : null

  return (
    <main>
      <section className="dossier-header">
        <div className="container">
          <a href="#/" className="back-link">
            <span aria-hidden="true">←</span>
            <span>返回精选档案目录</span>
          </a>

          <div className="dossier-meta-line tabular">
            <span className="dossier-no">ARCHIVE {work.no}</span>
            <span>{work.kind} · {work.year}</span>
            <span className="dossier-badge">{work.badge}</span>
          </div>

          <h1 className="dossier-title">{work.title}</h1>
          <p className="dossier-lead">{work.summary}</p>
        </div>
      </section>

      <section className="dossier-body">
        <div className="container">
          {work.diagramKey === 'cyberbullying' && (
            <figure className="diagram-plate" style={{ margin: '0 0 48px' }}>
              <div className="diagram-scroll">
                <CyberbullyingDiagram />
              </div>
              <figcaption className="diagram-caption">{work.diagramCaption}</figcaption>
            </figure>
          )}

          {work.diagramKey === 'benchmark' && (
            <figure className="diagram-plate" style={{ margin: '0 0 48px' }}>
              <div className="diagram-scroll">
                <BenchmarkDiagram />
              </div>
              <figcaption className="diagram-caption">{work.diagramCaption}</figcaption>
            </figure>
          )}

          {work.pillars && (
            <div className="pillars-grid">
              {work.pillars.map((p) => (
                <article key={p.step} className="pillar-cell">
                  <div className="pillar-step">{p.step}</div>
                  <h2 className="pillar-heading">{p.heading}</h2>
                  <p className="pillar-detail">{p.detail}</p>
                </article>
              ))}
            </div>
          )}

          <div className="notes-grid">
            {work.notes.map((n) => (
              <div key={n.label}>
                <div className="note-label">{n.label}</div>
                <p className="note-text">{n.text}</p>
              </div>
            ))}
          </div>

          <nav className="dossier-pager" aria-label="相邻档案">
            {prev ? (
              <a href={`#/work/${prev.id}`} className="pager-link">
                <span className="pager-dir">← 上一份档案 · {prev.no}</span>
                <span className="pager-title">{prev.title}</span>
              </a>
            ) : (
              <span />
            )}

            {next && (
              <a href={`#/work/${next.id}`} className="pager-link is-next">
                <span className="pager-dir">下一份档案 · {next.no} →</span>
                <span className="pager-title">{next.title}</span>
              </a>
            )}
          </nav>
        </div>
      </section>
    </main>
  )
}
