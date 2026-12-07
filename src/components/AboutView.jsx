import React from 'react'
import { aboutData, siteMeta } from '../data/archive'

export function AboutView() {
  return (
    <main className="page-enter">
      <section className="about-hero">
        <div className="container">
          <a href="#/" className="back-link">
            <span aria-hidden="true">←</span>
            <span>返回首页</span>
          </a>
          <h1 className="about-title">关于</h1>
          <p className="about-lead">{aboutData.lead}</p>
        </div>
      </section>

      <section>
        <div className="container about-split">
          <div>
            <h2 className="about-subhead">教育</h2>
            {aboutData.education.map((item) => (
              <div key={item.school} className="edu-item">
                <div className="edu-period tabular">{item.period}</div>
                <div>
                  <div className="edu-school">{item.school}</div>
                  <div className="edu-program">{item.program}</div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <h2 className="about-subhead">科研与资质</h2>
            {aboutData.credentials.map((cred) => (
              <div key={cred.label} className="cred-row">
                <div className="cred-badge tabular">
                  <span className="cred-dot" aria-hidden="true" />
                  <span>{cred.tag}</span>
                </div>
                <div>
                  <div className="cred-label">{cred.label}</div>
                  <div className="cred-note">{cred.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="notes-grid" style={{ borderTop: 'none', paddingTop: 0 }}>
            {aboutData.methods.map((m) => (
              <div key={m.label}>
                <div className="note-label">{m.label}</div>
                <p className="note-text">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container contact-strip">
          <div className="mono" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink-secondary)' }}>
            GITHUB &amp; CURRICULUM VITAE
          </div>

          <div className="verify-links">
            <a
              href={siteMeta.github}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mono"
            >
              {siteMeta.githubHandle} ↗
            </a>
            <a href={siteMeta.cvPath} target="_blank" rel="noreferrer" className="btn-ghost">
              CV PDF ↗
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
