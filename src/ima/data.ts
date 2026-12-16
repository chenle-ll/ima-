export type SectionKey = 'chat' | 'kb' | 'notes' | 'discover' | 'browser' | 'settings';

export interface NoteItem {
  id: string;
  title: string;
  snippet: string;
  time: string;
  group: '今天' | '过去7天' | '过去30天';
  body: string;
}

export const notesData: NoteItem[] = [
  {
    id: 'guide',
    title: 'ima笔记使用指南',
    snippet: 'ima笔记可以帮助你在AI问答、浏览网...',
    time: '星期一',
    group: '过去7天',
    body: `ima笔记可以帮助你在AI问答、浏览网页、阅读文章或进行其他活动时，随时随地记录下自己的感触和想法，轻松地捕捉灵感，并将其转化为有价值的文字记录。

## 自由书写，高效编辑
不管是调整标题层级，添加项目符号、编号来梳理要点，还是用加粗、倾斜突出重点，亦或是快速插入图、表，ima笔记都能一键完成。

简单直观的操作，助你高效产出逻辑清晰、格式美观的笔记。

## 电脑端
在编辑器顶部工具栏中，可以快速切换标题层级、插入列表与表格。

## AI回答，一键录入
在AI问答中，点击「录入笔记」，即可把有价值的回答一键沉淀到笔记中，让灵感不流失。`,
  },
  {
    id: 'guangchuan',
    title: '广船项目开项小疑问',
    snippet: '1.CAD图纸中的设计说明是否文字经常错…',
    time: '7/15',
    group: '过去7天',
    body: `1. CAD图纸中的设计说明是否文字经常错漏？

2. 开项阶段的资料清单还需要补充哪些？

3. 多专业协同的版本如何统一管理？`,
  },
  {
    id: 'ai-product',
    title: 'AI产品设计',
    snippet: '架构 算力＋算法+模型+数据+业务',
    time: '7/15',
    group: '过去30天',
    body: `架构：算力 + 算法 + 模型 + 数据 + 业务

- 算力层：GPU 集群与调度
- 算法层：训练与推理框架
- 模型层：基座模型与领域微调
- 数据层：语料、标注与知识库
- 业务层：场景化应用与效果评测`,
  },
];

export interface Conversation {
  id: string;
  title: string;
}

export const conversations: Conversation[] = [
  { id: 'c1', title: '我想设计一个合同审查的AI...' },
  { id: 'c2', title: '共享知识库如何引用呢？' },
];

export interface DiscoverCard {
  id: string;
  title: string;
  desc: string;
  emoji: string;
  bg: string;
  author?: string;
  subscribers?: string;
  contents?: string;
  safety?: boolean;
}

const avatarBg = ['#eef4ff', '#e9f7f0', '#fff2e8', '#f3edff', '#ffeef1', '#eef7f1'];

const mk = (cards: Omit<DiscoverCard, 'bg' | 'emoji'>[], emojis: string[]): DiscoverCard[] =>
  cards.map((c, i) => ({
    ...c,
    emoji: emojis[i % emojis.length],
    bg: avatarBg[i % avatarBg.length],
  }));

export const kbCards: DiscoverCard[] = mk(
  [
    { id: 'k1', title: '最全研报知识库（持续更新）', desc: '一站式呈现超百家主流券商等研究机构与智库最新深度研究内容。', subscribers: '6.5万人已订阅', contents: '100万+个内容', author: '@腾讯财经' },
    { id: 'k2', title: '国家法律知识库', desc: '汇聚法律法规、司法解释与典型案例，权威法律知识一站查询。', subscribers: '15.0万人已订阅', contents: '10万+个内容', author: '@中国法律应用数…' },
    { id: 'k3', title: '医院AI药师', desc: '本号只做内容的收集及分享，版权归原发布机构所有。', subscribers: '2.0万人已订阅', contents: '10万+个内容', author: '@红楼药师' },
    { id: 'k4', title: '向内看，见自己', desc: '启程向内看"认知思维方法论"，拒绝空谈理论，每期一个可落地的方法。', subscribers: '484人已订阅', contents: '120个内容', author: '@叶成许' },
    { id: 'k5', title: '纪检监察知识库', desc: '纪检监察理论实务，所有内容均来自网络，聚焦纪检监察工作。', subscribers: '1.2万人已订阅', contents: '6302个内容', author: '@诗书慰征尘' },
    { id: 'k6', title: '王阳明心学', desc: '余远航（王阳明心学传习者）：体究践履，实地用功。', subscribers: '2.5万人已订阅', contents: '3333个内容', author: '@王阳明心学' },
    { id: 'k7', title: '国家中小学智慧教育平台', desc: '国平台资源海量，可很多人还是不会用，用不上效果。', subscribers: '7.7万人已订阅', contents: '283个内容', author: '@南师' },
    { id: 'k8', title: '小学数学宝典', desc: '感谢大家的关注！我创建了永久小学数学资料库。', subscribers: '2.5万人已订阅', contents: '8794个内容', author: '@文涵卓越' },
    { id: 'k9', title: '情商宝典', desc: '把经典情商书籍，变成你能用的工具，系统拆解戈尔曼情商模型。', subscribers: '1.0万人已订阅', contents: '8160个内容', author: '@情商宝典' },
    { id: 'k10', title: '小学全科知识库', desc: '全学段教育子知识库，覆盖1-6年级语数英全科同步辅导。', subscribers: '2.2万人已订阅', contents: '2551个内容', author: '@洛智库' },
    { id: 'k11', title: 'AI+副业收集', desc: 'AI 副业内容合集，持续更新可落地的副业玩法与工具。', subscribers: '3.3万人已订阅', contents: '177个内容', author: '@夜玄客' },
    { id: 'k12', title: 'AI赋能基础教育', desc: '分享部分学科教学优秀案例，主要聚焦中小学教学。', subscribers: '2.0万人已订阅', contents: '4418个内容', author: '@陈义顺' },
    { id: 'k13', title: '中考历史初中历史', desc: '高中、初中历史教学资料分享。管理员：叶文凯。', subscribers: '8514人已订阅', contents: '9605个内容', author: '@历史老师定事' },
    { id: 'k14', title: '白酒智库', desc: '白酒智库 | 白酒百科 | 白酒资讯 | 白酒报告，专业白酒洞察。', subscribers: '528人已订阅', contents: '1018个内容', author: '@白酒观察' },
    { id: 'k15', title: '高中全科知识库', desc: '全学段教育子知识库，覆盖高中9门学科同步辅导。', subscribers: '1.3万人已订阅', contents: '1.2万个内容', author: '@洛瑶智库' },
    { id: 'k16', title: '民法典·司法解释·典型案例精选', desc: '本知识库包括民法典及其司法解释，并包含最高院典型案例。', subscribers: '1万人已订阅', contents: '2.1万个内容', author: '@国浩深圳谢律师' },
  ],
  ['📊', '⚖️', '💊', '🪞', '📚', '🧘', '🏫', '🧮', '💡', '🎒', '🚀', '🧑‍🏫', '📜', '🍶', '🎓', '📖'],
);

export const skillCards: DiscoverCard[] = mk(
  [
    { id: 's1', title: '企业微信套件 Skill', desc: '企业微信CLI 全能套件，覆盖通讯录、文档、在线表格、智能表格、智能文档…', subscribers: '1.9万', contents: '3215', safety: true, author: '@企业微信' },
    { id: 's2', title: '腾讯医典知识库问答', desc: '腾讯医典知识库问答。当用户主动提到"医典"，或提出疾病相关问题时使用。', subscribers: '2.9万', contents: '567', safety: true, author: '@腾讯医典' },
    { id: 's3', title: 'Wind Alice-金融专家', desc: '调用万得 Alice Agent 的「Wind Alice-金融专家」专业技能，连接 Wind 结构化数据。', subscribers: '2.9万', contents: '7685', safety: true, author: '@Wind' },
    { id: 's4', title: '腾讯电子签合同助手', desc: '腾讯电子签合同AI助手，一站式打通合同全流程闭环，支持合同起草…', subscribers: '4796', contents: '397', safety: true, author: '@腾讯电子签' },
    { id: 's5', title: '财务对比', desc: '通过广发证券 GF Skills API 获取权威、实时的 A 股个股市值估值与财务指标。', subscribers: '1.4万', contents: '188', safety: true, author: '@广发证券' },
    { id: 's6', title: '恒生聚源金融问数', desc: '面向中文自然语言的 GilData（恒生聚源）金融数据研究技能。', subscribers: '3213', contents: '319', author: '@恒生聚源' },
    { id: 's7', title: '微信读书 skill', desc: '微信读书助手—书籍搜索、管理书架、查看笔记划线、浏览书评、阅读统计。', subscribers: '1.2万', contents: '860', author: '@腾讯开源' },
    { id: 's8', title: 'PPT创意库', desc: '基于PPT模版大全知识库的智能模板推荐与PPT生成，描述具体PPT制作需求即可。', subscribers: '9860', contents: '412', author: '@PPT创意库' },
    { id: 's9', title: 'AIExcel Skills', desc: 'Excel可视化模板推荐与制作指导，支持图表、可视化看板、甘特图、KPI看板。', subscribers: '7640', contents: '233', author: '@Excel' },
    { id: 's10', title: '合同审查 Pro Max', desc: '全场景合同审查与法律合规专家，整合六大能力，支持批量合同审查与多格式支持。', subscribers: '5120', contents: '178', author: '@法务助手' },
  ],
  ['💬', '🩺', '📈', '✍️', '💹', '🧾', '📚', '🎨', '📉', '⚖️'],
);

export const mcpCards: DiscoverCard[] = mk(
  [
    { id: 'm1', title: '兴业证券知己理财', desc: '兴业证券智能助手，提供开户、业务办理等证券业务咨询，以及市场行情、财经资讯、个股诊断等金融分析服务。', safety: true, author: '@兴业证券' },
    { id: 'm2', title: 'Notion', desc: 'Notion 官方 MCP，连接你的 Notion 工作区，支持搜索与读取页面和数据库，创建、编辑、整理页面。', safety: true, author: '@Notion' },
    { id: 'm3', title: 'Plaud', desc: 'Plaud AI 会议录音与转写助手，支持查询、管理和分析录音笔记、会议纪要与转写内容。', safety: true, author: '@Plaud' },
    { id: 'm4', title: '知产宝知识产权数据', desc: '提供知识产权裁判文书、专利、商标、法律法规等18个数据模块的检索与分析能力。', safety: true, author: '@知产宝' },
    { id: 'm5', title: '万方数据', desc: '通过万方数据 MCP 检索学术期刊、学位论文、专利、标准等文献，支持趋势分析及全文下载。', safety: true, author: '@万方数据' },
    { id: 'm6', title: '腾讯会议MCP', desc: '腾讯会议：会议管理与音视频协作助手。预约/创建/修改/取消会议、查询会议详情与会议号转换。', safety: true, author: '@腾讯会议' },
    { id: 'm7', title: '盈米基金', desc: '盈米基金连接器为 AI 提供公募与代销私募、投顾、市场和投研等专业投资能力。', safety: true, author: '@盈米基金' },
    { id: 'm8', title: '百晓智能', desc: '中英文学术检索：搜索期刊论文、专著、政策文件；核实参考文献真伪、追溯引用。', safety: true, author: '@百晓智能' },
    { id: 'm9', title: '威科先行', desc: '威科先行依托全面、准确、及时更新的法规、案例等法律数据研发的MCP服务。', safety: true, author: '@威科先行' },
    { id: 'm10', title: '中国法研', desc: '法律法规检索：提供现行有效的法律法规全文，将高质量海量法规知识库接入 AI 应用。', safety: true, author: '@中国法研' },
  ],
  ['🏦', '📝', '🎙️', '📑', '📚', '📹', '💰', '🔍', '📜', '⚖️'],
);

export const contentCards: DiscoverCard[] = mk(
  [
    { id: 'd1', title: '大模型应用开发实战：从 RAG 到 Agent', desc: '一篇系统梳理大模型落地路径的深度长文，含大量工程实践与代码示例。', author: '@AI工程笔记', subscribers: '1.8万阅读' },
    { id: 'd2', title: '2026 年 AI 产品趋势观察', desc: '从 Copilot 到 Agent，梳理今年最值得关注的十个产品方向。', author: '@产品沉思录', subscribers: '9642阅读' },
    { id: 'd3', title: '如何用知识库做企业级智能问答', desc: '分享知识库构建、召回优化与评测的完整方法论。', author: '@RAG实践', subscribers: '7320阅读' },
    { id: 'd4', title: '效率工具合集：让 ima 帮你读长文档', desc: '用文档解读与知识库问答，把厚重的资料变成可检索的第二大脑。', author: '@效率研究所', subscribers: '5210阅读' },
    { id: 'd5', title: '写好提示词的 20 个实用技巧', desc: '结构化提示词、角色设定与少样本示例的正确打开方式。', author: '@Prompt指南', subscribers: '1.2万阅读' },
    { id: 'd6', title: '从零搭建个人知识体系', desc: '信息收集、整理、链接与输出的完整闭环实践。', author: '@第二大脑', subscribers: '8305阅读' },
  ],
  ['🧠', '📈', '🔗', '⚡', '💡', '🗂️'],
);

export interface KbFile {
  name: string;
  kind: 'HTML' | '图片' | '笔记' | 'MD' | '公众号' | 'PDF' | '录音';
  meta: string;
}

export interface KnowledgeBase {
  id: string;
  name: string;
  owner: string;
  count: number;
  files: KbFile[];
}

export const kbData: Record<string, KnowledgeBase> = {
  kaixiang: {
    id: 'kaixiang',
    name: '开项知识库',
    owner: '浪迹走天涯',
    count: 22,
    files: [
      { name: '灵犀助手-安全合规中心-V1.12.html', kind: 'HTML', meta: '12/14' },
      { name: '分享弹窗-spec.png', kind: '图片', meta: '12/14' },
      { name: '开项参考项目', kind: '笔记', meta: '7/9 更新' },
    ],
  },
  yunnan: {
    id: 'yunnan',
    name: '云南旅游/旅居云南',
    owner: '浪迹走天涯',
    count: 36,
    files: [
      { name: '70%城市适宜避寒、大理旅居人口近20万：官方给旅居划了三条线', kind: '笔记', meta: '12/14 更新' },
      { name: '腾冲民宿每晚120元到1432元：云南旅居拉开价差，长住租房账单', kind: '公众号', meta: '12/14' },
      { name: '云南旅居从卖气候到卖产品线：暖冬、康养、赏花三条线', kind: '笔记', meta: '12/12 更新' },
      { name: '建水六百、大理三千、腾冲八百：云南长住租房怎么避开旺季价', kind: '笔记', meta: '12/11 更新' },
      { name: '云南旅居选城：房租之外，医保备案和三甲可达性才是长住的两道硬门槛', kind: '笔记', meta: '12/9 更新' },
      { name: '漫步苍洱_小红书图文合集_20261207.md', kind: 'MD', meta: '12/7' },
      { name: '云南旅居一天108元还包三餐：长住租房火起来', kind: '笔记', meta: '12/7 更新' },
      { name: '漫步苍洱_小红书图文合集_20261205.md', kind: 'MD', meta: '12/6' },
      { name: '漫步苍洱_小红书图文合集_20261204.md', kind: 'MD', meta: '12/5' },
    ],
  },
  default: {
    id: 'default',
    name: '开项参考项目',
    owner: '浪迹走天涯',
    count: 2,
    files: [
      { name: '开项参考项目', kind: '笔记', meta: '7/9 更新' },
      { name: '建筑粗细骨料规范（摘要）', kind: 'PDF', meta: '7/8' },
    ],
  },
};

export interface KbNode {
  id: string;
  name: string;
  emoji: string;
  kbId?: keyof typeof kbData;
  children?: KbNode[];
}

export const kbTree: { title: string; nodes: KbNode[] }[] = [
  {
    title: '个人知识库',
    nodes: [
      { id: 'n1', name: '浪迹走天涯的知识库', emoji: '🏠', children: [
        { id: 'n2', name: '建筑粗细骨料规范', emoji: '📐' },
        { id: 'n3', name: '开项知识库', emoji: '📁', kbId: 'kaixiang' },
      ] },
    ],
  },
  {
    title: '共享知识库',
    nodes: [
      { id: 'n4', name: '法律法案共享', emoji: '⚖️', kbId: 'default' },
    ],
  },
  {
    title: '订阅知识库',
    nodes: [
      { id: 'n5', name: '我发布的', emoji: '📤' },
      { id: 'n6', name: '我订阅的', emoji: '📥' },
      { id: 'n7', name: '天涯论坛知识', emoji: '🌐' },
      { id: 'n8', name: '云南旅游/旅居云南', emoji: '🏔️', kbId: 'yunnan' },
      { id: 'n9', name: 'AI+IMA+智能体+工作流+..', emoji: '🤖' },
      { id: 'n10', name: 'AI+副业收集', emoji: '💼' },
      { id: 'n11', name: '高山流水', emoji: '⛰️' },
    ],
  },
];

export const discoverCategories = ['推荐', '科技', '教育', '职场', '财经', '产业', '健康', '法律', '人文', '生活'];
export const skillCategories = ['全部', '自媒体', '科技', '财经', '法律', '教育', '健康'];

export const noteCategories = ['全部', '工作', '学习', '生活', '灵感', '待办'];

export interface SettingsGroup {
  title: string;
  rows: {
    label: string;
    type: 'toggle' | 'select' | 'slider' | 'link' | 'text';
    value?: string;
    hint?: string;
    options?: string[];
    enabled?: boolean;
  }[];
}

export const settingsGroups: SettingsGroup[] = [
  {
    title: '通用设置',
    rows: [
      { label: '界面显示', type: 'select', value: '跟随系统', options: ['跟随系统', '浅色', '深色'] },
      { label: '字体大小', type: 'slider' },
      { label: '语音朗读', type: 'toggle', enabled: false },
      { label: '开机自动启动', type: 'toggle', enabled: true },
      { label: '模型设置', type: 'link', hint: '支持自定义模型' },
      { label: '允许消息通知', type: 'toggle', enabled: true },
    ],
  },
  {
    title: 'AI 工具',
    rows: [
      { label: '随时唤起 ima', type: 'text', value: 'T + Space' },
      { label: '快捷截图', type: 'text', value: '⌘ + J' },
      { label: 'AI 划词工具栏', type: 'link', hint: '仅在 ima 中使用' },
    ],
  },
  {
    title: '关于',
    rows: [
      { label: '关于 ima', type: 'link' },
      { label: '版本号', type: 'text', value: '2.6.22（5432）', hint: '检查并更新' },
      { label: '功能介绍', type: 'link' },
      { label: '帮助与反馈', type: 'link' },
    ],
  },
];

export const quickActions = ['研究报告', '生成PPT', '数据分析', '市场分析', '生成播客'];
export const chatQuickActions = ['文档解读', '智能写作', '图片生成'];
