import React, { useState } from 'react'
import { archiveWorks } from '../data/archive'
import { ConceptualBoundaryDiagram } from './EditorialDiagrams'
import { CapabilityHubMindmap } from './CapabilityHubMindmap'

export function WorkDetailView({ workId }) {
  const index = archiveWorks.findIndex((w) => w.id === workId)
  const work = index >= 0 ? archiveWorks[index] : archiveWorks[0]
  const prev = index > 0 ? archiveWorks[index - 1] : null
  const next = index >= 0 && index < archiveWorks.length - 1 ? archiveWorks[index + 1] : null
  const [openIdx, setOpenIdx] = useState(null)

  const toggleDeepDive = (idx) => {
    setOpenIdx((cur) => (cur === idx ? null : idx))
  }

  return (
    <main className="page-enter">
      <section className="dossier-header">
        <div className="container">
          <a href="#/" className="back-link">
            <span aria-hidden="true">←</span>
            <span>返回档案目录</span>
          </a>

          <div className="dossier-meta-line tabular">
            <span className="dossier-no">ARCHIVE {work.no}</span>
            <span>{work.kind} · {work.year}</span>
            <span className="dossier-badge">{work.badge}</span>
          </div>

          <h1 className="dossier-title">{work.title}</h1>
          <p className="dossier-lead">{work.summary}</p>

          {work.outcomes && (
            <div className="outcomes-strip">
              {work.outcomes.map((item) => (
                <div key={item.label} className="outcome-item">
                  <span className="outcome-label">{item.label}</span>
                  <span className="outcome-value">{item.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="dossier-body">
        <div className="container">
          {work.diagramKey === 'boundary' && (
            <figure className="diagram-plate">
              <div className="diagram-scroll">
                <ConceptualBoundaryDiagram />
              </div>
              <figcaption className="diagram-caption">{work.diagramCaption}</figcaption>
            </figure>
          )}

          {work.diagramKey === 'mindmap' && (
            <figure className="diagram-plate">
              <CapabilityHubMindmap />
              <figcaption className="diagram-caption">{work.diagramCaption}</figcaption>
            </figure>
          )}

          {work.pillars && (
            <div className="pillars-grid">
              {work.pillars.map((p, idx) => (
                <article
                  key={p.step}
                  className="pillar-cell reveal-up"
                  style={{ '--delay': `${idx * 70}ms` }}
                >
                  <div className="pillar-step">{p.step}</div>
                  <h2 className="pillar-heading">{p.heading}</h2>
                  <p className="pillar-detail">{p.detail}</p>
                </article>
              ))}
            </div>
          )}

          {work.deepDives && work.deepDives.length > 0 && (
            <div className="deep-section">
              <div className="deep-header">
                <h2 className="deep-heading">设计思路与实现考量</h2>
                <span className="deep-hint">点击展开细节</span>
              </div>
              <div className="deep-list">
                {work.deepDives.map((item, idx) => {
                  const isOpen = openIdx === idx
                  return (
                    <div key={item.title} className={`deep-item${isOpen ? ' is-open' : ''}`}>
                      <button
                        type="button"
                        className="deep-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleDeepDive(idx)}
                      >
                        <span className="deep-index tabular">0{idx + 1}</span>
                        <span className="deep-title">{item.title}</span>
                        <span className="deep-plus" aria-hidden="true">
                          +
                        </span>
                      </button>
                      <div className="deep-panel">
                        <div className="deep-panel-inner">
                          <p className="deep-body">{item.body}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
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
