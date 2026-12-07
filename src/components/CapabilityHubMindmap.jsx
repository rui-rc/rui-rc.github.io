import React, { useState } from 'react'

const BRANCHES = [
  {
    id: 'empirical',
    domain: '法律实证研究',
    en: 'LEGAL EMPIRICAL',
    y: 68,
    judgment: '语义返回与落盘分离 · 检索命中 ≠ 取得全文',
    boundary: '分析单位漂移与自检写死时强制拦截',
    connectors: ['双流盲跑协议', 'Stata 回归技能', '独立审计器'],
  },
  {
    id: 'memory',
    domain: '长期记忆治理',
    en: 'MEMORY GOVERNANCE',
    y: 164,
    judgment: '三层效力分级 · R1–R4 风险地板门控',
    boundary: 'R3 跨端发布人工确认 · R4 写前拒落盘',
    connectors: ['Schema 校验', '周期复盘冻结', '跨端同步桥'],
  },
  {
    id: 'editorial',
    domain: '公众号排版流',
    en: 'EDITORIAL WORKFLOW',
    y: 260,
    judgment: '样式无损映射 · 审稿改字不重排全局',
    boundary: '官号品牌规范与个人长文彻底隔离',
    connectors: ['构图参考库', '原生卡片转换', '移动端验收'],
  },
]

/**
 * Interactive Mindmap-style Frontend Preview for Capability Asset Hub.
 * Visually demonstrates the "Domain -> Judgment Layer -> Execution Connectors"
 * mindmap interface without exposing private local paths or sensitive domains.
 */
export function CapabilityHubMindmap() {
  const [activeId, setActiveId] = useState('empirical')
  const active = BRANCHES.find((b) => b.id === activeId) || BRANCHES[0]

  return (
    <div className="mindmap-shell">
      <div className="mindmap-toolbar">
        <span className="mindmap-window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mindmap-bar-title">CAPABILITY ASSET HUB · MINDMAP VIEW</span>
        <span className="mindmap-bar-hint">点击左侧领域节点切换分支</span>
      </div>

      <div className="mindmap-canvas-wrap">
        <svg
          viewBox="0 0 820 330"
          className="mindmap-svg"
          role="img"
          aria-label="个人能力资产中枢思维导图式前端界面示意"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="0" y="0" width="820" height="330" fill="#FFFFFF" />

          {/* Subtle architectural dot grid */}
          <defs>
            <pattern id="mm-dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.8" fill="rgba(13,14,16,0.12)" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="820" height="330" fill="url(#mm-dots)" />

          {/* Mindmap curves: Root -> Domains */}
          {BRANCHES.map((b) => {
            const isSel = b.id === active.id
            return (
              <path
                key={`c1-${b.id}`}
                d={`M 176 164 C 212 164, 212 ${b.y}, 248 ${b.y}`}
                fill="none"
                stroke={isSel ? '#0038FF' : 'rgba(13,14,16,0.22)'}
                strokeWidth={isSel ? 2 : 1.1}
              />
            )
          })}

          {/* Active Domain -> Judgment Layer -> Connectors */}
          <path
            d={`M 412 ${active.y} C 446 ${active.y}, 446 112, 480 112`}
            fill="none"
            stroke="#0038FF"
            strokeWidth="1.8"
          />
          <path
            d={`M 412 ${active.y} C 446 ${active.y}, 446 226, 480 226`}
            fill="none"
            stroke="#0D0E10"
            strokeWidth="1.25"
            strokeDasharray="4,3"
          />

          {/* Root Node */}
          <rect x="24" y="126" width="152" height="76" rx="6" fill="#0D0E10" />
          <text x="40" y="156" fontFamily="'IBM Plex Mono', monospace" fontSize="9.5" fontWeight="600" fill="#8EA6FF">
            ROOT · HUB
          </text>
          <text x="40" y="180" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="15" fontWeight="800" fill="#FFFFFF">
            能力资产中枢
          </text>

          {/* Interactive Domain Nodes */}
          {BRANCHES.map((b) => {
            const isSel = b.id === active.id
            return (
              <g
                key={b.id}
                onClick={() => setActiveId(b.id)}
                style={{ cursor: 'pointer' }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveId(b.id)
                  }
                }}
              >
                <rect
                  x="248"
                  y={b.y - 28}
                  width="164"
                  height="56"
                  rx="6"
                  fill={isSel ? 'rgba(0,56,255,0.07)' : '#FFFFFF'}
                  stroke={isSel ? '#0038FF' : 'rgba(13,14,16,0.24)'}
                  strokeWidth={isSel ? 1.8 : 1}
                />
                <circle
                  cx="266"
                  cy={b.y}
                  r="4"
                  fill={isSel ? '#0038FF' : 'rgba(13,14,16,0.28)'}
                />
                <text
                  x="280"
                  y={b.y - 3}
                  fontFamily="'Inter','Noto Sans SC',sans-serif"
                  fontSize="13.5"
                  fontWeight="800"
                  fill="#0D0E10"
                >
                  {b.domain}
                </text>
                <text
                  x="280"
                  y={b.y + 14}
                  fontFamily="'IBM Plex Mono', monospace"
                  fontSize="9"
                  fill={isSel ? '#0038FF' : '#6E737D'}
                >
                  {b.en}
                </text>
              </g>
            )
          })}

          {/* Right Top: Judgment Layer Card */}
          <rect x="480" y="48" width="316" height="122" rx="6" fill="#FFFFFF" stroke="#0038FF" strokeWidth="1.5" />
          <rect x="496" y="64" width="94" height="18" rx="3" fill="#0038FF" />
          <text x="543" y="76" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9.5" fontWeight="600" fill="#FFFFFF">
            JUDGMENT LAYER
          </text>
          <text x="496" y="106" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="13.5" fontWeight="800" fill="#0D0E10">
            {active.judgment}
          </text>
          <text x="496" y="130" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="12" fill="#484C54">
            停止边界：{active.boundary}
          </text>
          <text x="496" y="152" fontFamily="'IBM Plex Mono', monospace" fontSize="9.5" fill="#0038FF">
            TOP-5 ON-DEMAND RETRIEVAL
          </text>

          {/* Right Bottom: Execution Connectors Card */}
          <rect x="480" y="190" width="316" height="92" rx="6" fill="#FAFAFA" stroke="rgba(13,14,16,0.26)" strokeWidth="1.1" />
          <text x="496" y="214" fontFamily="'IBM Plex Mono', monospace" fontSize="9.5" fontWeight="600" fill="#6E737D">
            EXECUTION CONNECTORS（可替换执行层）
          </text>
          {active.connectors.map((c, i) => (
            <g key={c}>
              <rect
                x={496 + i * 98}
                y="230"
                width="90"
                height="32"
                rx="4"
                fill="#FFFFFF"
                stroke="rgba(13,14,16,0.22)"
                strokeWidth="1"
              />
              <text
                x={496 + i * 98 + 45}
                y="250"
                textAnchor="middle"
                fontFamily="'Inter','Noto Sans SC',sans-serif"
                fontSize="11"
                fontWeight="700"
                fill="#0D0E10"
              >
                {c}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}
