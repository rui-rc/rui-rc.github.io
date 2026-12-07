export const siteMeta = {
  owner: '陈天锐',
  ownerEn: 'Tianrui Chen',
  issue: 'ARCHIVE 01',
  tagline: '法理的边界，系统的尺度。',
  disciplines: '人工智能法 · 法律实证 · AI 系统',
  affiliation: '湖南大学 → 西安交通大学',
  github: 'https://github.com/rui-rc',
  githubHandle: 'github.com/rui-rc',
  cvPath: './cv.pdf',
  updated: '2026.12',
}

export const archiveWorks = [
  {
    id: 'cyberbullying-system',
    no: '01',
    title: '网络暴力识别',
    titleEn: 'Cyberbullying Detection',
    year: '2025',
    kind: '系统',
    badge: '挑战杯国家级二等奖 · 项目负责人',
    cue: '要件 → 规则 → 初筛边界',
    summary:
      '将法定要件拆解为可观察文本特征，判定项与排除项同步写进系统。只输出初筛提示，把公共批评的边界交回给人。',
    diagramKey: 'cyberbullying',
    diagramCaption: 'FIG. 01 — 要件拆解、排除项校验与人工边界',
    notes: [
      { label: '做法', text: '法定要件转为可观察文本特征，判定项与排除项并行。' },
      { label: '结果', text: '挑战杯国家级二等奖，项目负责人。' },
      { label: '边界', text: '仅作风险初筛，不替代认定；公共人物批评交回人工。' },
    ],
  },
  {
    id: 'empirical-benchmark',
    no: '02',
    title: '法律实证 Benchmark',
    titleEn: 'Empirical Legal Benchmark',
    year: '2026',
    kind: '评测',
    badge: '清华法治实习 · 实证评测',
    cue: '六篇实证 · 双流盲跑 · 审计纠偏',
    summary:
      '拿真实裁判文书跑通六篇法律实证研究，专门暴露大模型在哪一步悄悄漂移。语义返回与文件落盘分离，所有一致率均过独立复核。',
    diagramKey: 'benchmark',
    diagramCaption: 'FIG. 02 — 文书全文门控、双流盲跑与独立审计',
    notes: [
      { label: '规模', text: '六篇实证课题，两篇完整交付，其余用于暴露失真样本。' },
      { label: '架构', text: '双流独立盲跑，语义返回与本地脚本落盘严格分离。' },
      { label: '底线', text: '检索命中 ≠ 取得全文；自检通过 ≠ 独立准确。' },
    ],
  },
  {
    id: 'deepfake-authentication',
    no: '03',
    title: '深度伪造鉴真',
    titleEn: 'Deepfake Authentication',
    year: '2026',
    kind: '论文',
    badge: '本科毕业论文 · 已答辩',
    cue: '技术概率与规范认定的落差',
    summary:
      '本科毕业论文，与网暴识别系统同源。追问当生成式鉴真存在对抗衰减时，平台标识义务与证据规则该如何承接。',
    diagramKey: null,
    pillars: [
      {
        step: 'I',
        heading: '鉴真困境',
        detail: '多模态伪造的检测衰减，技术概率与法律归责之间的结构落差。',
      },
      {
        step: 'II',
        heading: '域外经验',
        detail: '对照深度合成标识与平台注意义务，剥离可移植的制度前提。',
      },
      {
        step: 'III',
        heading: '规制路径',
        detail: '显/隐式标识、举证责任适度倾斜与平台分级响应协同。',
      },
    ],
    notes: [
      { label: '脉络', text: '鉴真困境 → 域外经验 → 我国规制路径。' },
      { label: '题眼', text: '技术给概率，法律定责任，中间的缝隙必须靠制度补齐。' },
      { label: '状态', text: '已完成终稿与正式答辩。' },
    ],
  },
  {
    id: 'lab-workflow-norms',
    no: '04',
    title: '排版工作流与规范边界',
    titleEn: 'Editorial Workflow & Norm Boundaries',
    year: '2026',
    kind: '实验',
    badge: '开源工具 · 规范对照',
    cue: '开源流水线 · 技术词的法条落点',
    summary:
      '一边把高频文字排版做成开源工作流，一边逐条核对“鲁棒性、对齐、可解释”等技术词在现行规范里到底有没有对应义务。',
    diagramKey: null,
    pillars: [
      {
        step: 'A',
        heading: '开源排版流',
        detail: '长文直出可编辑草稿，保留源稿配色与语义层级，开源可用。',
      },
      {
        step: 'B',
        heading: '规范边界',
        detail: '鲁棒性、对齐、可解释尚无直接义务；数据最小化与风险评估可落要件。',
      },
      {
        step: 'C',
        heading: '能力中枢',
        detail: '面向多 Agent 沉淀「判断层 → 执行层」可迁移本地资产结构。',
      },
    ],
    notes: [
      { label: '原则', text: '解决真实高频痛点，不为复杂而复杂。' },
      { label: '纪律', text: '来源观点与个人推论严格分开。' },
      { label: '入口', text: '开源代码与实验持续更新于 GitHub（rui-rc）。' },
    ],
  },
]

export const aboutData = {
  lead: '人工智能法与信息安全法。把争议拆成可检验的问题，再用语料和能跑的系统回答。',
  education: [
    { period: '2026.09 —', school: '西安交通大学', program: '法律硕士 · 人工智能法方向' },
    { period: '2022 — 2026', school: '湖南大学', program: '法学本科' },
  ],
  credentials: [
    { value: 'A 证', label: '法律职业资格', note: '客观 206 / 主观 126' },
    { value: '593', label: 'CET-6', note: '英文文献与实证阅读' },
    { value: '国二', label: '挑战杯国家级', note: '项目负责人' },
  ],
  methods: [
    { label: '方法', text: '先立假设再取数；来源观点与本文推论分开写。' },
    { label: '工具', text: '裁判文书语料、Python、Stata、双流编码与自动化工作流。' },
    { label: '关注', text: '大模型法律实证评测、生成式鉴真规制与轻量研究工具。' },
  ],
}
