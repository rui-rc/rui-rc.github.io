import React from 'react'

export function CyberbullyingDiagram() {
  return (
    <svg
      viewBox="0 0 820 376"
      role="img"
      aria-labelledby="cyberbullying-pipeline-title cyberbullying-pipeline-desc"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="cyberbullying-pipeline-title">网络暴力信息识别系统判定边界流程</title>
      <desc id="cyberbullying-pipeline-desc">
        展示法定要件如何拆解为可观察文本特征，经判定项与排除项并行核验后输出初筛提示，并将公共人物批评等疑难边界交回人工复核。
      </desc>
      <defs>
        <marker
          id="cb-arrow"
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
          id="cb-arrow-accent"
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

      <rect x="0" y="0" width="820" height="376" fill="#FFFFFF" />

      <line x1="176" y1="120" x2="220" y2="120" stroke="#484C54" strokeWidth="1.25" markerEnd="url(#cb-arrow)" />
      <path
        d="M 372 104 L 396 104 Q 404 104 404 96 L 404 72 Q 404 64 412 64 L 436 64"
        fill="none"
        stroke="#0038FF"
        strokeWidth="1.4"
        markerEnd="url(#cb-arrow-accent)"
      />
      <path
        d="M 372 136 L 396 136 Q 404 136 404 144 L 404 168 Q 404 176 412 176 L 436 176"
        fill="none"
        stroke="#484C54"
        strokeWidth="1.25"
        strokeDasharray="5,4"
        markerEnd="url(#cb-arrow)"
      />
      <path
        d="M 596 64 L 616 64 Q 624 64 624 72 L 624 96 Q 624 104 632 104 L 652 104"
        fill="none"
        stroke="#0038FF"
        strokeWidth="1.4"
        markerEnd="url(#cb-arrow-accent)"
      />
      <path
        d="M 596 176 L 616 176 Q 624 176 624 168 L 624 144 Q 624 136 632 136 L 652 136"
        fill="none"
        stroke="#484C54"
        strokeWidth="1.25"
        strokeDasharray="5,4"
        markerEnd="url(#cb-arrow)"
      />
      <path
        d="M 732 164 L 732 256 Q 732 264 724 264 L 604 264"
        fill="none"
        stroke="#D9381E"
        strokeWidth="1.3"
        strokeDasharray="5,4"
        markerEnd="url(#cb-arrow)"
      />

      <rect x="652" y="204" width="68" height="16" fill="#FFFFFF" />
      <text x="686" y="216" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="600" fill="#D9381E">
        BOUNDARY
      </text>

      <rect x="24" y="80" width="152" height="80" rx="4" fill="#FFFFFF" />
      <rect x="24" y="80" width="152" height="80" rx="4" fill="#F2F3F5" stroke="#0D0E10" strokeWidth="1.2" />
      <rect x="36" y="92" width="44" height="16" rx="2" fill="#FFFFFF" stroke="rgba(13,14,16,0.22)" strokeWidth="1" />
      <text x="58" y="103" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#484C54">
        INPUT
      </text>
      <text x="36" y="128" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="14" fontWeight="800" fill="#0D0E10">
        法定要件语料
      </text>
      <text x="36" y="146" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#484C54">
        STATUTE + TEXT
      </text>

      <rect x="224" y="80" width="148" height="80" rx="4" fill="#FFFFFF" />
      <rect x="224" y="80" width="148" height="80" rx="4" fill="#FFFFFF" stroke="#0D0E10" strokeWidth="1.2" />
      <rect x="236" y="92" width="48" height="16" rx="2" fill="#F2F3F5" />
      <text x="260" y="103" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#484C54">
        PARSE
      </text>
      <text x="236" y="128" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="14" fontWeight="800" fill="#0D0E10">
        可观察特征拆解
      </text>
      <text x="236" y="146" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#484C54">
        OBSERVABLE CUES
      </text>

      <rect x="440" y="28" width="156" height="72" rx="4" fill="#FFFFFF" />
      <rect x="440" y="28" width="156" height="72" rx="4" fill="rgba(0,56,255,0.06)" stroke="#0038FF" strokeWidth="1.5" />
      <rect x="452" y="40" width="52" height="16" rx="2" fill="#0038FF" />
      <text x="478" y="51" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#FFFFFF">
        INCLUDE
      </text>
      <text x="452" y="74" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="14" fontWeight="800" fill="#0D0E10">
        判定项规则匹配
      </text>
      <text x="452" y="90" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="500" fill="#0038FF">
        TARGETED ABUSE
      </text>

      <rect x="440" y="140" width="156" height="72" rx="4" fill="#FFFFFF" />
      <rect x="440" y="140" width="156" height="72" rx="4" fill="#FFFFFF" stroke="#0D0E10" strokeWidth="1.2" strokeDasharray="4,3" />
      <rect x="452" y="152" width="56" height="16" rx="2" fill="#F2F3F5" />
      <text x="480" y="163" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#484C54">
        EXCLUDE
      </text>
      <text x="452" y="186" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="14" fontWeight="800" fill="#0D0E10">
        排除项同步校验
      </text>
      <text x="452" y="202" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#484C54">
        PUBLIC CRITICISM
      </text>

      <rect x="656" y="76" width="140" height="88" rx="4" fill="#FFFFFF" />
      <rect x="656" y="76" width="140" height="88" rx="4" fill="rgba(0,56,255,0.06)" stroke="#0038FF" strokeWidth="1.5" />
      <rect x="668" y="88" width="52" height="16" rx="2" fill="#0038FF" />
      <text x="694" y="99" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#FFFFFF">
        OUTPUT
      </text>
      <text x="668" y="124" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="14" fontWeight="800" fill="#0D0E10">
        初筛风险提示
      </text>
      <text x="668" y="142" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="500" fill="#0038FF">
        TRIAGE ONLY
      </text>

      <rect x="404" y="236" width="196" height="56" rx="4" fill="#FFFFFF" />
      <rect x="404" y="236" width="196" height="56" rx="4" fill="rgba(217,56,30,0.06)" stroke="#D9381E" strokeWidth="1.2" />
      <text x="416" y="260" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="13.5" fontWeight="800" fill="#D9381E">
        边界交回人工复核
      </text>
      <text x="416" y="278" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#484C54">
        NO AUTO-ADJUDICATION
      </text>

      <line x1="24" y1="320" x2="796" y2="320" stroke="rgba(13,14,16,0.14)" strokeWidth="1" />
      <rect x="24" y="336" width="14" height="10" rx="2" fill="rgba(0,56,255,0.12)" stroke="#0038FF" strokeWidth="1.2" />
      <text x="46" y="345" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="600" fill="#484C54">
        CORE PIPELINE
      </text>
      <rect x="168" y="336" width="14" height="10" rx="2" fill="#FFFFFF" stroke="#0D0E10" strokeWidth="1.2" strokeDasharray="3,2" />
      <text x="190" y="345" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="600" fill="#484C54">
        EXCLUSION GUARD
      </text>
      <rect x="332" y="336" width="14" height="10" rx="2" fill="rgba(217,56,30,0.1)" stroke="#D9381E" strokeWidth="1.2" />
      <text x="354" y="345" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="600" fill="#484C54">
        HUMAN BOUNDARY
      </text>
    </svg>
  )
}

export function BenchmarkDiagram() {
  return (
    <svg
      viewBox="0 0 820 340"
      role="img"
      aria-labelledby="benchmark-dual-stream-title benchmark-dual-stream-desc"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="benchmark-dual-stream-title">法律实证研究双流独立编码与审计架构</title>
      <desc id="benchmark-dual-stream-desc">
        展示裁判文书语料如何进入双流独立编码，经语义返回与落盘分离、争议裁决与独立复核校验后产出可复现的实证结果。
      </desc>
      <defs>
        <marker
          id="bm-arrow"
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
          id="bm-arrow-accent"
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

      <rect x="0" y="0" width="820" height="340" fill="#FFFFFF" />

      <path
        d="M 176 112 L 200 112 Q 208 112 208 104 L 208 72 Q 208 64 216 64 L 240 64"
        fill="none"
        stroke="#0038FF"
        strokeWidth="1.4"
        markerEnd="url(#bm-arrow-accent)"
      />
      <path
        d="M 176 144 L 200 144 Q 208 144 208 152 L 208 184 Q 208 192 216 192 L 240 192"
        fill="none"
        stroke="#0038FF"
        strokeWidth="1.4"
        markerEnd="url(#bm-arrow-accent)"
      />
      <path
        d="M 396 64 L 416 64 Q 424 64 424 72 L 424 104 Q 424 112 432 112 L 456 112"
        fill="none"
        stroke="#484C54"
        strokeWidth="1.25"
        markerEnd="url(#bm-arrow)"
      />
      <path
        d="M 396 192 L 416 192 Q 424 192 424 184 L 424 152 Q 424 144 432 144 L 456 144"
        fill="none"
        stroke="#484C54"
        strokeWidth="1.25"
        markerEnd="url(#bm-arrow)"
      />
      <line x1="612" y1="128" x2="652" y2="128" stroke="#0038FF" strokeWidth="1.4" markerEnd="url(#bm-arrow-accent)" />

      <rect x="24" y="88" width="152" height="80" rx="4" fill="#FFFFFF" />
      <rect x="24" y="88" width="152" height="80" rx="4" fill="#F2F3F5" stroke="#0D0E10" strokeWidth="1.2" />
      <rect x="36" y="100" width="52" height="16" rx="2" fill="#FFFFFF" stroke="rgba(13,14,16,0.22)" strokeWidth="1" />
      <text x="62" y="111" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#484C54">
        CORPUS
      </text>
      <text x="36" y="136" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="14" fontWeight="800" fill="#0D0E10">
        裁判文书全文
      </text>
      <text x="36" y="154" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#484C54">
        FULL-TEXT GATE
      </text>

      <rect x="244" y="28" width="152" height="72" rx="4" fill="#FFFFFF" />
      <rect x="244" y="28" width="152" height="72" rx="4" fill="rgba(0,56,255,0.06)" stroke="#0038FF" strokeWidth="1.5" />
      <rect x="256" y="40" width="60" height="16" rx="2" fill="#0038FF" />
      <text x="286" y="51" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#FFFFFF">
        STREAM A
      </text>
      <text x="256" y="74" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="14" fontWeight="800" fill="#0D0E10">
        独立盲跑编码 A
      </text>
      <text x="256" y="90" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="500" fill="#0038FF">
        JSON SEMANTICS
      </text>

      <rect x="244" y="156" width="152" height="72" rx="4" fill="#FFFFFF" />
      <rect x="244" y="156" width="152" height="72" rx="4" fill="#FFFFFF" stroke="#0D0E10" strokeWidth="1.2" />
      <rect x="256" y="168" width="60" height="16" rx="2" fill="#F2F3F5" />
      <text x="286" y="179" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#484C54">
        STREAM B
      </text>
      <text x="256" y="202" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="14" fontWeight="800" fill="#0D0E10">
        独立盲跑编码 B
      </text>
      <text x="256" y="218" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#484C54">
        BLIND PARALLEL
      </text>

      <rect x="460" y="88" width="152" height="80" rx="4" fill="#FFFFFF" />
      <rect x="460" y="88" width="152" height="80" rx="4" fill="#FFFFFF" stroke="#0D0E10" strokeWidth="1.2" />
      <rect x="472" y="100" width="56" height="16" rx="2" fill="#F2F3F5" />
      <text x="500" y="111" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#484C54">
        SCRIPT
      </text>
      <text x="472" y="136" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="14" fontWeight="800" fill="#0D0E10">
        落盘分离与裁决
      </text>
      <text x="472" y="154" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fill="#484C54">
        DIFF + ADJUDICATE
      </text>

      <rect x="656" y="88" width="140" height="80" rx="4" fill="#FFFFFF" />
      <rect x="656" y="88" width="140" height="80" rx="4" fill="rgba(0,56,255,0.06)" stroke="#0038FF" strokeWidth="1.5" />
      <rect x="668" y="100" width="48" height="16" rx="2" fill="#0038FF" />
      <text x="692" y="111" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fontWeight="600" fill="#FFFFFF">
        AUDIT
      </text>
      <text x="668" y="136" fontFamily="'Inter','Noto Sans SC',sans-serif" fontSize="14" fontWeight="800" fill="#0D0E10">
        独立审计回归
      </text>
      <text x="668" y="154" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="500" fill="#0038FF">
        STATA + REPORT
      </text>

      <line x1="24" y1="288" x2="796" y2="288" stroke="rgba(13,14,16,0.14)" strokeWidth="1" />
      <rect x="24" y="304" width="14" height="10" rx="2" fill="rgba(0,56,255,0.12)" stroke="#0038FF" strokeWidth="1.2" />
      <text x="46" y="313" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="600" fill="#484C54">
        VERIFIED GATE
      </text>
      <rect x="172" y="304" width="14" height="10" rx="2" fill="#F2F3F5" stroke="#0D0E10" strokeWidth="1.2" />
      <text x="194" y="313" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="600" fill="#484C54">
        PRIMARY CORPUS
      </text>
      <rect x="336" y="304" width="14" height="10" rx="2" fill="#FFFFFF" stroke="#0D0E10" strokeWidth="1.2" />
      <text x="358" y="313" fontFamily="'IBM Plex Mono', monospace" fontSize="10" fontWeight="600" fill="#484C54">
        DETERMINISTIC STEP
      </text>
    </svg>
  )
}
