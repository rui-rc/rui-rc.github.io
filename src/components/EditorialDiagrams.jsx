import React from 'react'

/**
 * High-level conceptual boundary schematic for Work 04.
 * Shows legal-system division of responsibility (norm -> risk triage -> human review)
 * without exposing reproducible implementation details.
 */
export function ConceptualBoundaryDiagram() {
  return (
    <svg
      viewBox="0 0 820 264"
      role="img"
      aria-labelledby="boundary-concept-title boundary-concept-desc"
      className="diagram-svg-animated"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="boundary-concept-title">规范转译与人工复核的概念边界示意</title>
      <desc id="boundary-concept-desc">
        展示从抽象法律规范到风险初筛提示、再到疑难边界交回人工复核的高层分工思路。
      </desc>
      <defs>
        <marker
          id="bd-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#484C54" />
        </marker>
        <marker
          id="bd-arrow-accent"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 9 5 L 1 9 z" fill="#0038FF" />
        </marker>
      </defs>

      <rect x="0" y="0" width="820" height="264" fill="#FFFFFF" />

      {/* Connectors */}
      <line
        x1="216"
        y1="104"
        x2="296"
        y2="104"
        stroke="#0038FF"
        strokeWidth="1.5"
        markerEnd="url(#bd-arrow-accent)"
        className="svg-draw-line"
      />
      <line
        x1="520"
        y1="104"
        x2="600"
        y2="104"
        stroke="#484C54"
        strokeWidth="1.4"
        strokeDasharray="5,4"
        markerEnd="url(#bd-arrow)"
        className="svg-draw-line svg-draw-delay"
      />

      {/* Connector Labels */}
      <rect x="232" y="76" width="48" height="16" fill="#FFFFFF" />
      <text x="256" y="88" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9.5" fontWeight="600" fill="#0038FF">
        TRANSLATE
      </text>
      <rect x="530" y="76" width="60" height="16" fill="#FFFFFF" />
      <text x="560" y="88" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9.5" fontWeight="600" fill="#484C54">
        HANDOFF
      </text>

      {/* Node 1 */}
      <rect x="24" y="60" width="192" height="88" rx="4" fill="#F2F3F5" stroke="#0D0E10" strokeWidth="1.2" />
      <rect x="38" y="74" width="52" height="16" rx="2" fill="#FFFFFF" stroke="rgba(13,14,16,0.22)" strokeWidth="1" />
      <text x="64" y="85" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#484C54">
        NORM
      </text>
      <text x="38" y="112" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="15" fontWeight="800" fill="#0D0E10">
        抽象规范与争议语境
      </text>
      <text x="38" y="132" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#484C54">
        LEGAL CONTEXT
      </text>

      {/* Node 2 (Focal) */}
      <rect x="300" y="60" width="220" height="88" rx="4" fill="rgba(0,56,255,0.06)" stroke="#0038FF" strokeWidth="1.6" />
      <rect x="314" y="74" width="56" height="16" rx="2" fill="#0038FF" />
      <text x="342" y="85" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#FFFFFF">
        SYSTEM
      </text>
      <text x="314" y="112" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="15" fontWeight="800" fill="#0D0E10">
        风险初筛与排除视角
      </text>
      <text x="314" y="132" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="500" fill="#0038FF">
        TRIAGE · NOT ADJUDICATION
      </text>

      {/* Node 3 */}
      <rect x="604" y="60" width="192" height="88" rx="4" fill="rgba(217,56,30,0.05)" stroke="#D9381E" strokeWidth="1.3" />
      <rect x="618" y="74" width="54" height="16" rx="2" fill="#D9381E" />
      <text x="645" y="85" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#FFFFFF">
        HUMAN
      </text>
      <text x="618" y="112" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="15" fontWeight="800" fill="#D9381E">
        争议边界交回人工
      </text>
      <text x="618" y="132" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#484C54">
        FINAL RESPONSIBILITY
      </text>

      {/* Legend */}
      <line x1="24" y1="208" x2="796" y2="208" stroke="rgba(13,14,16,0.14)" strokeWidth="1" />
      <rect x="24" y="224" width="14" height="10" rx="2" fill="rgba(0,56,255,0.12)" stroke="#0038FF" strokeWidth="1.2" />
      <text x="46" y="233" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="600" fill="#484C54">
        SYSTEM ASSIST
      </text>
      <rect x="172" y="224" width="14" height="10" rx="2" fill="rgba(217,56,30,0.1)" stroke="#D9381E" strokeWidth="1.2" />
      <text x="194" y="233" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="600" fill="#484C54">
        HUMAN JUDGMENT BOUNDARY
      </text>
    </svg>
  )
}
