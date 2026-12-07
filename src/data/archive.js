export const siteMeta = {
  owner: '陈天锐',
  ownerEn: 'Tianrui Chen',
  issue: 'ARCHIVE 01',
  tagline: 'AI Law × Agent Researcher',
  disciplines: '人工智能法 · Agent 研究 · 法治系统',
  affiliation: '湖南大学 → 西安交通大学',
  github: 'https://github.com/rui-rc',
  githubHandle: 'github.com/rui-rc',
  cvPath: './cv.pdf',
  updated: '2026.12',
}

/**
 * 公开档案（仅展示问题意识、核心思路与公开可核验信息；
 * 严格保护实证项目保密边界，不公开可复现工程配方与内部架构细节）。
 */
export const archiveWorks = [
  {
    id: 'legal-empirical-eval',
    no: '01',
    dialAngle: 18,
    title: '法律实证 AI 评测',
    titleEn: 'Legal Empirical AI Evaluation',
    year: '2026',
    kind: '实证研究',
    badge: '清华法治实习 · 研究方向',
    cue: '流畅输出与可信实证之间的落差',
    summary:
      '围绕大模型在法律实证研究中的真实表现展开探索：核心关注并非“模型能不能写出一篇像样的报告”，而是如何识别看似流畅却在底层发生偏移的判断，把生成过程与核验边界分开。',
    diagramKey: null,
    pillars: [
      {
        step: '01',
        heading: '问题意识',
        detail: '大模型擅长生成表面严密的法学表述，但在真实语料与实证口径下，隐性漂移往往比明显错误更难察觉。',
      },
      {
        step: '02',
        heading: '评测视角',
        detail: '不把“单次自检通过”等同于可靠结论，而是将模型判断与独立核验视为两个彼此制衡的环节。',
      },
      {
        step: '03',
        heading: '交叉价值',
        detail: '以法学对证据链与程序正当的敏感度，反过来审视 Agent 在复杂知识任务中的可信边界。',
      },
    ],
    notes: [
      { label: '关注点', text: '复杂法律语料下大模型判断的可靠性、可追溯性与失效边界。' },
      { label: '方法立场', text: '先分清“检索到”“理解对”与“可核验”，不以流畅度替代准确性。' },
      { label: '公开说明', text: '涉及实习与未公开课题细节，此处仅保留研究思路与问题框架。' },
    ],
  },
  {
    id: 'capability-asset-hub',
    no: '02',
    dialAngle: 54,
    title: '个人能力资产中枢',
    titleEn: 'Capability Asset Hub',
    year: '2026',
    kind: 'Agent 架构',
    badge: '个人研究实践 · 判断与执行分离',
    cue: '把“怎么判断”与“用什么工具”解耦',
    summary:
      '随着 Agent 工具与技能越来越多，真正的瓶颈不再是“缺少工具”，而是“如何决定当下该做什么判断”。这一实践探索将可迁移的经验判断与具体执行工具解耦，让能力沉淀不随单一模型或工具更迭而失效。',
    diagramKey: null,
    pillars: [
      {
        step: '01',
        heading: '核心痛点',
        detail: '把所有规则和工具全量塞进上下文，不仅制造噪音，也让系统分不清主次与适用边界。',
      },
      {
        step: '02',
        heading: '分层思路',
        detail: '区隔领域语境、稳定判断与外部执行器：判断沉淀经验与停止条件，工具只负责落实动作。',
      },
      {
        step: '03',
        heading: '演进方向',
        detail: '按任务阶段按需唤醒相关能力，并保留人工对高敏决策与晋级边界的最终确认权。',
      },
    ],
    notes: [
      { label: '出发点', text: '即使换掉所有底层工具，依然能独立成立的判断层才构成长期资产。' },
      { label: '设计原则', text: '克制加载、边界先行，不把“能调用”误当成“应当调用”。' },
      { label: '研究意义', text: '探索面向研究者个人的低噪音、可持续演进的 Agent 能力组织方式。' },
    ],
  },
  {
    id: 'memory-governance',
    no: '03',
    dialAngle: 96,
    title: '长期协作记忆治理',
    titleEn: 'Long-Horizon Memory Governance',
    year: '2026',
    kind: 'Agent 治理',
    badge: '工程实践 × 法理交叉',
    cue: '长期协作里的连续性与防污染边界',
    summary:
      '当人机协作跨越多会话与多终端，“什么该记住、什么不该被永久固化”本质上是一个治理问题。这一探索将法学中的目的限制与程序审慎引入 Agent 记忆管理，在减少遗忘与防止错误记忆扩散之间寻找平衡。',
    diagramKey: null,
    pillars: [
      {
        step: '01',
        heading: '治理难题',
        detail: '无记忆导致反复沟通，无约束的自动记忆则会把一次性的临时指令污染成长期错误偏好。',
      },
      {
        step: '02',
        heading: '边界意识',
        detail: '借鉴法学对信息流转与目的限制的思考，在记忆写入前设置审慎门控与可追溯依据。',
      },
      {
        step: '03',
        heading: '双向呼应',
        detail: '同时在人工智能法语境下关注“派生记忆”的规范边界，形成法理反思与系统实践的互证。',
      },
    ],
    notes: [
      { label: '核心命题', text: '如何让长期协作既具备连续性，又保持可控、可纠偏与隐私隔离。' },
      { label: '交叉视角', text: '将法律治理中的权限、留痕与纠错思维转化为智能体系统的设计直觉。' },
      { label: '形态', text: '持续迭代中的跨端记忆治理探索与相关人工智能法议题研究。' },
    ],
  },
  {
    id: 'online-abuse-deepfake',
    no: '04',
    dialAngle: 138,
    title: '网暴识别系统与深度伪造鉴真',
    titleEn: 'Online Abuse System & Deepfake',
    year: '2025—2026',
    kind: '法治系统',
    badge: '挑战杯国家级二等奖 · 项目负责人',
    cue: '规范要件转译 · 系统止步于人工之前',
    summary:
      '从网络暴力治理切入，一边通过系统工程把抽象规范拆解为可辅助研判的风险线索，一边通过毕业论文追问生成式深度伪造带来的技术鉴真瓶颈与制度补位——两条线共同指向同一个问题：技术能做到哪一步，法律与人该在哪里接手。',
    diagramKey: 'boundary',
    diagramCaption: 'FIG. 01 — 规范转译与人工复核的概念边界示意',
    notes: [
      { label: '系统实践', text: '作为项目负责人完成网络暴力信息识别系统原型，获「挑战杯」国家级二等奖。' },
      { label: '核心克制', text: '识别之外同步保留排除视角，明确系统只作风险提示，把争议性表达边界交回人工。' },
      { label: '规范延伸', text: '本科毕业论文聚焦深度伪造类网暴的鉴真困境与我国规制路径，已完成答辩。' },
    ],
  },
  {
    id: 'editorial-workflow-lab',
    no: '05',
    dialAngle: 172,
    title: '开源排版工作流与日常实验',
    titleEn: 'Editorial Workflow & Lab',
    year: '2026',
    kind: '开源与实验',
    badge: '公开工具 · 效率巧思',
    cue: '减少重复排版摩擦 · 保留交付可编辑',
    summary:
      '除了研究与架构探索，也会针对日常高频痛点做轻量开源工具——例如面向公众号与长文场景的可编辑排版工作流，让修改内容不必反复返工重排，把时间留给真正需要思考的部分。',
    diagramKey: null,
    pillars: [
      {
        step: '01',
        heading: '真实痛点',
        detail: '自动化排版往往只管一次生成，一旦人工需要微调措辞或局部样式，成品不可编辑就会引发返工。',
      },
      {
        step: '02',
        heading: '设计取舍',
        detail: '优先保留源稿的层级、语义与可继续编辑空间，而不是追求一次性的炫技封闭输出。',
      },
      {
        step: '03',
        heading: '持续公开',
        detail: '整理为独立开源仓库并附完整使用说明，持续在 GitHub 沉淀轻量化效率实验。',
      },
    ],
    notes: [
      { label: '工程品味', text: '解决真实高频摩擦，不为堆叠复杂度而造轮子。' },
      { label: '开源地址', text: '相关公开工具与文档可见 GitHub（rui-rc）。' },
      { label: '延伸方向', text: '探索更多面向学术与内容协作的轻量自动化小工具。' },
    ],
  },
]

export const aboutData = {
  lead: '法学交叉的 Agent Researcher。关注人工智能法、信息安全法与智能体系统治理，习惯在规范问题与真实系统之间来回检验。',
  education: [
    { period: '2026.09 —', school: '西安交通大学', program: '法律硕士 · 人工智能法方向' },
    { period: '2022 — 2026', school: '湖南大学', program: '法学本科' },
  ],
  credentials: [
    { value: 'A 证', label: '法律职业资格', note: '客观 206 / 主观 126' },
    { value: '593', label: 'CET-6', note: '英文文献与前沿追踪' },
    { value: '国二', label: '挑战杯国家级', note: '项目负责人' },
  ],
  methods: [
    { label: '研究视角', text: '在人工智能法与 Agent 工程的交叉地带，用法律的边界感审视系统，用系统的可检验性回应规范。' },
    { label: '关注议题', text: '大模型评测可信度、长期协作记忆治理、生成式内容鉴真与平台责任。' },
    { label: '工作方式', text: '克制、留痕、可追溯；重要判断与最终责任始终留在人手里。' },
  ],
}
