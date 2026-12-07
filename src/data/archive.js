export const siteMeta = {
  owner: '陈天锐',
  ownerEn: 'Tianrui Chen',
  issue: 'ARCHIVE 01',
  positioning: '在法律规则与人工智能系统之间，做实证研究与可运行的工具。',
  disciplines: '人工智能法 · 法律实证 · AI 系统工程',
  affiliation: '湖南大学法学本科 → 西安交通大学法律硕士（人工智能法方向）',
  github: 'https://github.com/rui-rc',
  githubHandle: 'github.com/rui-rc',
  cvPath: './cv.pdf',
  updated: '2026.12',
}

export const archiveWorks = [
  {
    id: 'cyberbullying-system',
    no: '01',
    title: '网络暴力信息识别系统',
    titleEn: 'Cyberbullying Detection System',
    year: '2025',
    kind: '系统工程',
    badge: '挑战杯国家级二等奖 · 项目负责人',
    oneLine: '把抽象的法定要件拆解为可观察的文本特征与判定规则，做成真正能跑的初筛系统。',
    summary:
      '网络暴力治理在实务中最难的不是“发现骂人”，而是区分恶意网暴与正当公共批评。本项目从规范要件出发，将判定项与排除项同时写进规则与模型流水线，明确系统只做风险初筛提示、不越权替代人工认定。',
    diagramKey: 'cyberbullying',
    diagramCaption: 'FIG. 01 — 法定要件拆解、判定/排除双轨校验与人工复核边界',
    notes: [
      {
        label: '核心做法',
        text: '将法定要件逐层拆解为可观察文本特征，判定项与排除项同步校验，避免单一关键词误伤。',
      },
      {
        label: '核验成果',
        text: '作为项目负责人完成系统设计与原型落地，获全国大学生「挑战杯」国家级二等奖。',
      },
      {
        label: '制度边界',
        text: '系统输出严格限定为初筛风险提示而非法律认定；涉及公共人物批评等疑难边界强制交回人工复核。',
      },
    ],
  },
  {
    id: 'empirical-benchmark',
    no: '02',
    title: '法律实证研究 AI Benchmark',
    titleEn: 'Empirical Legal Research Benchmark',
    year: '2026',
    kind: '实证评测',
    badge: '清华法治实习 · 方法论与评测',
    oneLine: '拿真实裁判文书与双流独立编码跑通六篇法律实证研究，专门找出大模型在哪一步会“骗人”。',
    summary:
      '大模型在法律实证任务中常表现为“表面流畅、底层漂移”。围绕交通肇事罪、环境污染罪等真实实证课题，建立 500+ 文书抽取、双流盲跑独立编码、语义返回与文件落盘分离、争议裁决及独立审计闭环，把失败样本与幻觉机制显性化。',
    diagramKey: 'benchmark',
    diagramCaption: 'FIG. 02 — 裁判文书全文门控、双流独立编码与独立审计架构',
    notes: [
      {
        label: '评测规模',
        text: '覆盖六篇不同法域与数据结构的实证研究，其中两篇完成全流程交付，其余用于暴露数据源与分析单位陷阱。',
      },
      {
        label: '工程方法',
        text: '确立「语义返回与文件落盘分离」协议：模型只输出结构化语义，本地确定性脚本负责落盘、比对与双流一致性校验。',
      },
      {
        label: '核心发现',
        text: '检索命中绝不等于取得全文；裁决后归一化一致率不能替代冻结代码本后的盲跑准确率；自检脚本通过不等于独立审计有效。',
      },
    ],
  },
  {
    id: 'deepfake-authentication',
    no: '03',
    title: '深度伪造网暴的鉴真困境与规制路径',
    titleEn: 'Deepfake Cyberbullying: Authentication & Regulation',
    year: '2026',
    kind: '规范研究',
    badge: '本科毕业论文 · 已完成答辩',
    oneLine: '从生成式伪造的技术鉴真瓶颈切入，直面技术识别与法律认定之间的结构性落差。',
    summary:
      '与网暴识别系统一脉相承的规范研究。当深度伪造把举证成本转嫁给受害人、而现行检测技术存在对抗衰减时，单纯依靠事后侵权追责已然失灵。本文系统梳理鉴真困境与域外制度经验，提出面向平台标识义务、证据规则与分级响应的我国规制路径。',
    diagramKey: null,
    pillars: [
      {
        step: 'PART I',
        heading: '技术鉴真困境',
        detail: '剖析生成式伪造在多模态传播中的衰减与对抗盲区，界定“技术可识别”与“法律可采信”之间的落差。',
      },
      {
        step: 'PART II',
        heading: '域外制度比较',
        detail: '对照域外深度合成标识、平台注意义务与快速救济机制，剥离可移植与不可直接照搬的制度前提。',
      },
      {
        step: 'PART III',
        heading: '我国规制路径',
        detail: '构建从显式/隐式内容标识、举证责任适度倾斜到平台分级处置的协同治理框架。',
      },
    ],
    notes: [
      {
        label: '研究结构',
        text: '绪论 → 深度伪造网暴的鉴真困境 → 域外制度经验 → 我国规制路径构建 → 结语。',
      },
      {
        label: '核心题眼',
        text: '技术鉴真提供的是概率判断，规范认定需要的是责任归属，二者之间存在必须靠制度弥合的结构性落差。',
      },
      {
        label: '完成状态',
        text: '已完成终稿与正式答辩，与 01 号系统工程形成“规范反思 + 系统实现”的双向印证。',
      },
    ],
  },
  {
    id: 'lab-workflow-norms',
    no: '04',
    title: 'AI 工具实验与规范边界图谱',
    titleEn: 'Editorial Workflows & Normative Boundaries',
    year: '2026',
    kind: '开源与实验',
    badge: '日常造物 · Lab 档案',
    oneLine: '把高频文字排版做成开源工作流，同时逐条比对 AI 安全技术词在现行规范里的真实落点。',
    summary:
      '除了正式研究与系统项目，日常也在持续做两类轻量化探索：一是把真实痛点做成可复用的开源/本地工具（如公众号排版自动化流水线、跨端 Agent 能力资产中枢）；二是把“鲁棒性、对齐、可解释”等技术词放回法律条文里逐条检验。',
    diagramKey: null,
    pillars: [
      {
        step: 'LAB A',
        heading: '开源排版工作流',
        detail: 'Markdown 或长文输入，保留源稿配色、层级与语义结构，直出可继续编辑的排版草稿，附完整文档与许可证。',
      },
      {
        step: 'LAB B',
        heading: 'AI 规范边界对照',
        detail: '逐条区分规范文本、执法案例与技术文档：发现鲁棒性、对齐、可解释尚无直接对应义务，而数据最小化与风险评估可落到具体要件。',
      },
      {
        step: 'LAB C',
        heading: '跨端能力资产中枢',
        detail: '面向多 Agent 协作建立「主题 → 判断层 → 执行层」四层资产结构，沉淀可迁移的方法论与复核边界。',
      },
    ],
    notes: [
      {
        label: '工程原则',
        text: '不为显得聪明而堆叠复杂度；工具必须解决真实高频痛点、可检验、可复用。',
      },
      {
        label: '研究纪律',
        text: '事实、来源观点与个人推论严格分开书写，未经核验的结论绝不包装成定论。',
      },
      {
        label: '开源入口',
        text: '相关工具与实验记录持续更新于 GitHub（rui-rc）。',
      },
    ],
  },
]

export const aboutData = {
  lead: '我做人工智能法与信息安全法研究，方法偏实证与工程：先立可检验的假设，再用真实语料和能运行的系统回答问题。',
  education: [
    {
      period: '2026.09 —',
      school: '西安交通大学',
      program: '法律硕士 · 人工智能法方向',
    },
    {
      period: '2022 — 2026',
      school: '湖南大学',
      program: '法学本科',
    },
  ],
  credentials: [
    { value: 'A 证', label: '国家统一法律职业资格', note: '客观 206 / 主观 126' },
    { value: '593', label: '大学英语六级（CET-6）', note: '英文文献与实证阅读' },
    { value: '国二', label: '挑战杯全国大学生竞赛', note: '国家级二等奖 · 项目负责人' },
  ],
  methods: [
    {
      label: '研究方法',
      text: '规范分析与法律实证并行：先定假设与边界，再抽取裁判文书或规范样本；来源观点与个人推论严格区分。',
    },
    {
      label: '工程与工具',
      text: '裁判文书语料处理、Python、Stata 统计回归、多 Agent 双流编码与自动化排版工作流。',
    },
    {
      label: '当下关注',
      text: '大模型在法学实证研究中的可靠性评测、生成式内容鉴真规制，以及面向研究者的轻量 AI 工具链。',
    },
  ],
}
