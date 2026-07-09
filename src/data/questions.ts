import type { Question } from '../types/quiz.js';

export const questions: Question[] = [
  {
    id: 'q1',
    title: '你现在每周能稳定拿出来做副业的时间，大概是多少？',
    options: [
      { text: '1-3 小时', description: '只能碎片化做一点，最好不影响主业和休息。', scores: { time: 1, execution: 1, risk: 1 } },
      { text: '4-7 小时', description: '下班后能固定安排，但不想被副业绑住。', scores: { time: 2, execution: 2 } },
      { text: '8-15 小时', description: '愿意认真推进一个小项目。', scores: { time: 3, execution: 3 } },
      { text: '15 小时以上', description: '可以把它当成阶段重点来做。', scores: { time: 4, execution: 4, risk: 2 } },
    ],
  },
  {
    id: 'q2',
    title: '如果让你选一种赚钱方式，你更能接受哪一种？',
    options: [
      { text: '慢慢做内容', description: '靠信任、关注和长期输出积累。', scores: { content: 4, execution: 2, cash: 1 } },
      { text: '做模板/资料/工具', description: '做出一次，可以重复售卖或复用。', scores: { skill: 2, automation: 3, execution: 2 } },
      { text: '接单服务', description: '帮别人解决具体问题，按项目交付。', scores: { skill: 3, sales: 3, execution: 2 } },
      { text: '找差价机会', description: '低买高卖，快速测试市场需求。', scores: { sales: 3, risk: 3, execution: 3, cash: 2 } },
    ],
  },
  {
    id: 'q3',
    title: '副业里你最不想面对的，是哪件事？',
    options: [
      { text: '天天露脸表达观点', description: '能做事，但不想把自己放到台前。', scores: { automation: 2, skill: 2 } },
      { text: '频繁沟通和催进度', description: '不想一直解释、报价、跟客户拉扯。', scores: { content: 2, automation: 2 } },
      { text: '压货、售后和纠纷', description: '不希望因为副业背上库存压力。', scores: { automation: 2, skill: 2, cash: 1, risk: 1 } },
      { text: '长期没有反馈', description: '希望尽快看到市场是否买账。', scores: { sales: 2, risk: 2, execution: 1 } },
    ],
  },
  {
    id: 'q4',
    title: '你现在最拿得出手的东西，更接近哪一种？',
    options: [
      { text: '明确技能', description: '设计、写作、剪辑、PPT、编程、运营等。', scores: { skill: 4, execution: 2 } },
      { text: '整理能力', description: '能把信息做成清单、模板、资料包。', scores: { skill: 2, automation: 3, execution: 2 } },
      { text: '表达和分享欲', description: '愿意输出经验、观点和踩坑复盘。', scores: { content: 4, execution: 2 } },
      { text: '行动和资源感', description: '愿意跑市场、找资源、谈合作。', scores: { sales: 3, execution: 4, risk: 2 } },
    ],
  },
  {
    id: 'q5',
    title: '如果一个项目做了 30 天还没有收入，你第一反应会是？',
    options: [
      { text: '正常，先复盘再优化', description: '看数据、反馈、渠道，再迭代一轮。', scores: { execution: 4, risk: 2 } },
      { text: '有点焦虑但能调整', description: '可以接受小步试错，但不想无限耗着。', scores: { execution: 3, risk: 1 } },
      { text: '想换个更快见效的', description: '更偏向短周期验证。', scores: { sales: 2, risk: 2 } },
      { text: '大概率会停掉', description: '不想持续消耗时间和情绪。', scores: { time: 1, risk: 1, cash: 1 } },
    ],
  },
  {
    id: 'q6',
    title: '你愿意露脸、发声或者输出观点吗？',
    options: [
      { text: '可以露脸，也愿意表达', description: '真实观点和个人经历都能讲。', scores: { content: 4, sales: 2, execution: 2 } },
      { text: '不露脸可以，图文没问题', description: '更适合文字、清单、截图和案例。', scores: { content: 3, skill: 1 } },
      { text: '偶尔可以，但不想高频', description: '可以配合项目做内容，不想内容化生活。', scores: { content: 2, execution: 1 } },
      { text: '尽量不做内容', description: '更想在幕后交付或做工具。', scores: { skill: 2, automation: 2 } },
    ],
  },
  {
    id: 'q7',
    title: '你和陌生人沟通成交的舒适度如何？',
    options: [
      { text: '比较自然', description: '能介绍、报价、推进成交。', scores: { sales: 4, execution: 2 } },
      { text: '可以沟通', description: '希望有流程、话术和边界。', scores: { sales: 3, automation: 1 } },
      { text: '能回复咨询', description: '但不喜欢强销售。', scores: { sales: 2, content: 1 } },
      { text: '很抗拒', description: '最好少沟通，靠页面或产品自动成交。', scores: { automation: 3, skill: 2 } },
    ],
  },
  {
    id: 'q8',
    title: '你能接受囤货、压资金、售后纠纷吗？',
    options: [
      { text: '能接受', description: '只要利润和周转算得过来。', scores: { cash: 4, risk: 4, sales: 2 } },
      { text: '少量可以', description: '先小规模试水。', scores: { cash: 2, risk: 2, execution: 2 } },
      { text: '不太想碰', description: '最多做虚拟资料或轻库存。', scores: { cash: 1, risk: 1, automation: 2 } },
      { text: '完全不想压钱', description: '最好零成本开始。', scores: { cash: 1, risk: 1, skill: 1 } },
    ],
  },
  {
    id: 'q9',
    title: '你更喜欢哪种项目节奏？',
    options: [
      { text: '一次做出产品，后面复用', description: '比如模板、资料包、自动化流程。', scores: { skill: 2, automation: 4, execution: 2 } },
      { text: '持续更新内容', description: '慢慢积累账号和信任。', scores: { content: 4, execution: 3 } },
      { text: '接一单交付一单', description: '现金流明确，反馈直接。', scores: { skill: 3, sales: 2, execution: 2 } },
      { text: '短平快试机会', description: '哪个能跑通就加码。', scores: { execution: 3, risk: 3, sales: 2 } },
    ],
  },
  {
    id: 'q10',
    title: '你目前使用 AI 工具的熟练度如何？',
    options: [
      { text: '已经形成流程', description: '会用 AI 写作、做图、整理资料或搭工作流。', scores: { automation: 4, skill: 2 } },
      { text: '经常使用', description: '常用 ChatGPT、Kimi、豆包等，但流程还不稳定。', scores: { automation: 3, execution: 1 } },
      { text: '偶尔使用', description: '主要用来查资料、改文案。', scores: { automation: 2 } },
      { text: '基本没怎么用', description: '需要从头熟悉。', scores: { automation: 1, execution: 1 } },
    ],
  },
  {
    id: 'q11',
    title: '你愿意为副业投入的启动资金是？',
    options: [
      { text: '几乎不想花钱', description: '先用免费工具试。', scores: { cash: 1, risk: 1, automation: 1 } },
      { text: '500 元以内', description: '可以购买工具、素材或课程。', scores: { cash: 2, risk: 1 } },
      { text: '1000-3000 元', description: '愿意为确定方向投入。', scores: { cash: 3, risk: 2, execution: 2 } },
      { text: '3000 元以上', description: '只要逻辑清楚，可以投入更多资源。', scores: { cash: 4, risk: 3, execution: 2 } },
    ],
  },
  {
    id: 'q12',
    title: '你平时更容易坚持哪类事情？',
    options: [
      { text: '固定输出内容', description: '每天记录、分享、复盘一点。', scores: { content: 3, execution: 4 } },
      { text: '整理复杂信息', description: '把东西做成表格、模板、流程。', scores: { skill: 3, automation: 3, execution: 3 } },
      { text: '给别人交付成果', description: '有明确需求时，我能把事情做完。', scores: { skill: 3, sales: 2, execution: 3 } },
      { text: '找资源和比价格', description: '跑信息、谈条件、找机会。', scores: { sales: 3, execution: 4, risk: 2 } },
    ],
  },
  {
    id: 'q13',
    title: '如果你要在小红书发内容，你最可能发什么？',
    options: [
      { text: '个人经验和踩坑复盘', description: '真实经历、成长记录、阶段总结。', scores: { content: 4, execution: 2 } },
      { text: '模板资料和实用教程', description: '清单、工具、流程、资源包。', scores: { content: 2, skill: 2, automation: 3 } },
      { text: '案例展示和服务对比', description: '前后效果、客户反馈、服务过程。', scores: { content: 2, skill: 3, sales: 2 } },
      { text: '本地资源和低价好物', description: '二手交易、本地服务、渠道信息。', scores: { content: 1, sales: 3, risk: 2 } },
    ],
  },
  {
    id: 'q14',
    title: '别人找你帮忙时，通常是因为什么？',
    options: [
      { text: '讲清楚、写清楚', description: '帮人表达、梳理逻辑、写文案。', scores: { content: 3, skill: 2 } },
      { text: '做图、做表、做方案', description: '把想法变成能交付的东西。', scores: { skill: 4, execution: 2 } },
      { text: '推荐工具和提效方法', description: '帮人整理资源、搭流程。', scores: { automation: 4, skill: 2 } },
      { text: '对接人和谈条件', description: '找渠道、聊合作、谈价格。', scores: { sales: 4, execution: 2 } },
    ],
  },
  {
    id: 'q15',
    title: '你对“做一个小工具/生成器/测试链接”的感觉是？',
    options: [
      { text: '很感兴趣', description: '愿意用 AI 辅助慢慢做出来。', scores: { automation: 4, skill: 3, execution: 3 } },
      { text: '有兴趣', description: '但希望先从简单页面开始。', scores: { automation: 3, skill: 2, execution: 2 } },
      { text: '可以尝试', description: '但更想先卖现成资料或服务。', scores: { skill: 2, sales: 2 } },
      { text: '不太感兴趣', description: '感觉太技术了。', scores: { sales: 1, execution: 1 } },
    ],
  },
  {
    id: 'q16',
    title: '你更希望副业和主业的关系是？',
    options: [
      { text: '不影响主业', description: '稳定、轻量、低风险就好。', scores: { time: 1, risk: 1, cash: 1 } },
      { text: '作为长期资产积累', description: '先打基础，以后慢慢复用。', scores: { execution: 3, automation: 2, content: 2 } },
      { text: '直接利用已有技能变现', description: '用手里的能力换现金流。', scores: { skill: 4, sales: 2 } },
      { text: '未来有机会放大', description: '可以投入更多精力迭代。', scores: { time: 4, risk: 3, execution: 3 } },
    ],
  },
  {
    id: 'q17',
    title: '你最能接受的第一步行动是哪一个？',
    options: [
      { text: '整理一个资料包/模板', description: '先发出去测试反馈。', scores: { skill: 2, automation: 3, execution: 3 } },
      { text: '连续发 7 天内容', description: '看哪个选题有人互动。', scores: { content: 4, execution: 3 } },
      { text: '做服务页找 5 个潜在客户', description: '直接聊需求和报价。', scores: { skill: 3, sales: 3, execution: 3 } },
      { text: '去闲鱼/本地群观察需求', description: '找差价和真实需求。', scores: { sales: 3, risk: 2, execution: 3 } },
    ],
  },
  {
    id: 'q18',
    title: '如果真的开始做副业，你更能接受哪种交付场景？',
    options: [
      { text: '完全线上、幕后完成', description: '不需要频繁见人。', scores: { automation: 3, skill: 2 } },
      { text: '线上沟通、远程交付', description: '流程清楚就可以。', scores: { skill: 3, sales: 2, execution: 2 } },
      { text: '线下跑动和见人沟通', description: '能接受解决具体问题。', scores: { sales: 3, execution: 3, time: 2 } },
      { text: '线上获客 + 本地交付', description: '只要需求真实，我可以组合尝试。', scores: { sales: 3, execution: 3, time: 2, risk: 1 } },
    ],
  },
];
