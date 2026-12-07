import React from 'react'
import { aboutData, siteMeta } from '../data/archive'

export function AboutView() {
  return (
    <main>
      <section className="about-hero">
        <div className="container">
          <a href="#/" className="back-link">
            <span aria-hidden="true">←</span>
            <span>返回首页</span>
          </a>
          <h1 className="about-title">关于陈天锐</h1>
          <p className="about-lead">{aboutData.lead}</p>
        </div>
      </section>

      <section>
        <div className="container about-split">
          <div>
            <h2 className="about-subhead">教育路径</h2>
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
            <h2 className="about-subhead">可核验资质与成果</h2>
            {aboutData.credentials.map((cred) => (
              <div key={cred.label} className="cred-row">
                <div className="cred-val tabular">{cred.value}</div>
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
          <div>
            <div className="note-label">公开联络与代码仓库</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>
              通过 GitHub 查看近期开源项目，或直接查阅完整履历 PDF。
            </div>
          </div>

          <div className="interlude-links" style={{ marginTop: 0 }}>
            <a
              href={siteMeta.github}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mono"
            >
              {siteMeta.githubHandle} ↗
            </a>
            <a href={siteMeta.cvPath} target="_blank" rel="noreferrer" className="btn-ghost">
              下载履历 CV PDF ↗
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
