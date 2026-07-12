import type { Question } from '../types/quiz.js';

export const QUIZ_VERSION = 2;

export const questions: Question[] = [
  { id: 'q1', title: '接下来三个月，你每周能稳定投入多少时间？', options: [
    { text: '不到 3 小时', description: '只能利用零散时间，不希望影响主业和休息。', scores: { time: 1, execution: 1, risk: 1 }, resultSignals: ['stable_side_hustle'], resultConflicts: ['trading_resale', 'offline_practical'] },
    { text: '3–7 小时', description: '可以安排两三个固定时段。', scores: { time: 2, execution: 2 } },
    { text: '8–14 小时', description: '能持续推进一个明确的小项目。', scores: { time: 3, execution: 3 } },
    { text: '15 小时以上', description: '愿意把副业作为阶段重点。', scores: { time: 4, execution: 4, risk: 2 } },
  ]},
  { id: 'q2', title: '你能接受的启动投入更接近哪一种？', options: [
    { text: '几乎零投入', description: '先用现有设备和免费工具验证。', scores: { cash: 1, risk: 1 }, resultSignals: ['stable_side_hustle'], resultConflicts: ['trading_resale'] },
    { text: '500 元以内', description: '可以购买必要工具或素材。', scores: { cash: 2, risk: 1 } },
    { text: '500–3000 元', description: '方向明确后可以投入一笔试验预算。', scores: { cash: 3, risk: 2, execution: 2 } },
    { text: '3000 元以上', description: '能承担库存、设备或推广成本。', scores: { cash: 4, risk: 4, execution: 2 } },
  ]},
  { id: 'q3', title: '你希望多久看到第一笔真实收入？', options: [
    { text: '两周内', description: '需要快速验证是否有人愿意付费。', scores: { sales: 4, execution: 3, risk: 2 }, resultSignals: ['stable_side_hustle'] },
    { text: '一个月内', description: '可以先准备，再尽快接触客户。', scores: { sales: 3, execution: 3 } },
    { text: '一到三个月', description: '愿意先打磨产品或稳定输出。', scores: { skill: 2, content: 2, automation: 2, execution: 3 } },
    { text: '三个月以上也可以', description: '更重视长期积累，不急于变现。', scores: { content: 4, automation: 3, execution: 4, risk: 3 } },
  ]},
  { id: 'q4', title: '如果连续一个月没有收入，你最可能怎么做？', options: [
    { text: '停止投入', description: '时间和情绪成本必须及时止损。', scores: { risk: 1, time: 1 }, resultSignals: ['stable_side_hustle'], resultConflicts: ['content_ip', 'micro_saas'] },
    { text: '换一个更快的方向', description: '会保留经验，但不愿长期等待。', scores: { sales: 3, execution: 2, risk: 2 } },
    { text: '根据反馈再迭代一轮', description: '只要有有效反馈就愿意继续。', scores: { execution: 4, skill: 2, risk: 3 } },
    { text: '继续积累到形成资产', description: '能接受较长的冷启动。', scores: { content: 3, automation: 3, execution: 4, risk: 4 } },
  ]},
  { id: 'q5', title: '你现在最容易直接拿来变现的资源是什么？', options: [
    { text: '一项明确技能', description: '例如设计、写作、剪辑、编程、运营或咨询。', scores: { skill: 4, execution: 2 }, resultSignals: ['micro_saas'] },
    { text: '表达经验与专业知识', description: '能持续讲清观点、案例和方法。', scores: { content: 4, skill: 2 }, resultSignals: ['digital_asset'] },
    { text: '渠道、人脉或本地资源', description: '知道去哪里找到客户、货源或合作方。', scores: { sales: 4, risk: 2 } },
    { text: '暂时没有明显资源', description: '需要从学习和小范围验证开始。', scores: { automation: 1, execution: 1, risk: 1 } },
  ]},
  { id: 'q6', title: '别人通常因为什么事情找你帮忙？', options: [
    { text: '把事情讲清楚', description: '写文案、梳理逻辑或分享经验。', scores: { content: 4, skill: 2 } },
    { text: '做出可交付成果', description: '做图、做表、剪视频、写代码或出方案。', scores: { skill: 4, execution: 3 } },
    { text: '整理信息和提效', description: '做模板、找工具、搭流程。', scores: { automation: 4, skill: 3 } },
    { text: '找资源和推进合作', description: '询价、对接、协调和谈条件。', scores: { sales: 4, execution: 3, risk: 2 } },
  ]},
  { id: 'q7', title: '你目前使用 AI 或自动化工具的程度是？', options: [
    { text: '已经形成工作流', description: '会组合工具完成稳定产出。', scores: { automation: 4, skill: 3, execution: 2 }, resultSignals: ['micro_saas'] },
    { text: '经常使用', description: '能完成写作、制图或资料整理。', scores: { automation: 3, skill: 2 } },
    { text: '偶尔使用', description: '主要用于查询和修改。', scores: { automation: 2 } },
    { text: '基本不会用', description: '更适合从熟悉的线下或人工流程开始。', scores: { automation: 1, sales: 1 }, resultSignals: ['offline_practical'], resultConflicts: ['micro_saas'] },
  ]},
  { id: 'q8', title: '哪种工作节奏最容易让你坚持？', options: [
    { text: '持续发布内容', description: '按固定频率分享和复盘。', scores: { content: 4, execution: 4 }, resultSignals: ['content_ip'] },
    { text: '先做产品，再重复销售', description: '打磨模板、资料或工具。', scores: { automation: 4, skill: 3, execution: 3 }, resultSignals: ['digital_asset'] },
    { text: '接一单，交付一单', description: '目标明确，有客户反馈。', scores: { skill: 4, sales: 3, execution: 3 }, resultSignals: ['service_freelance'] },
    { text: '快速寻找和测试机会', description: '愿意比价、跑渠道、谈合作。', scores: { sales: 4, risk: 4, execution: 3 }, resultSignals: ['trading_resale'] },
  ]},
  { id: 'q9', title: '你愿意用哪种方式获得第一批客户？', options: [
    { text: '公开发布内容吸引咨询', description: '接受稳定输出，等待需求主动出现。', scores: { content: 4, execution: 2 }, resultSignals: ['content_ip'] },
    { text: '展示产品页面或案例', description: '希望主要靠成果和页面说服用户。', scores: { automation: 3, skill: 3, content: 2 }, resultSignals: ['digital_asset', 'micro_saas'] },
    { text: '主动私聊或拜访潜在客户', description: '可以介绍服务、询问需求并报价。', scores: { sales: 4, execution: 3 }, resultSignals: ['service_freelance'] },
    { text: '通过熟人或本地群开始', description: '更信任近距离和熟人场景。', scores: { sales: 3, execution: 2, time: 2 }, resultSignals: ['offline_practical'] },
  ]},
  { id: 'q10', title: '你对露脸、发声或持续表达的接受度是？', options: [
    { text: '愿意公开表达', description: '露脸、直播或讲个人经历都可以。', scores: { content: 4, sales: 2 } },
    { text: '不露脸，但愿意写图文', description: '可以长期输出教程、案例或清单。', scores: { content: 3, skill: 2 } },
    { text: '只为项目偶尔输出', description: '内容只是获客工具，不想成为日常。', scores: { content: 2, skill: 2, sales: 2 } },
    { text: '尽量不做内容', description: '更希望靠交付、产品页或线下渠道。', scores: { automation: 3, skill: 2, sales: 2 } },
  ]},
  { id: 'q11', title: '你对陌生沟通和成交的真实感受是？', options: [
    { text: '比较自然', description: '能主动了解需求、报价并推进成交。', scores: { sales: 4, execution: 3 } },
    { text: '有流程就可以', description: '需要明确话术、范围和边界。', scores: { sales: 3, automation: 2 } },
    { text: '只能被动回复', description: '可以解答咨询，但抗拒主动销售。', scores: { sales: 2, content: 2 } },
    { text: '非常抗拒', description: '更希望用户自助购买或使用。', scores: { automation: 4, skill: 2 } },
  ]},
  { id: 'q12', title: '你更愿意承担哪类麻烦？', options: [
    { text: '持续更新和等待积累', description: '接受前期反馈慢，但不想处理客户催促。', scores: { content: 4, execution: 3, risk: 3 } },
    { text: '反复打磨产品细节', description: '接受迭代，但希望减少人工交付。', scores: { automation: 4, skill: 3, execution: 3 } },
    { text: '沟通需求和修改交付', description: '愿意服务客户，但不想压货。', scores: { skill: 4, sales: 3, execution: 3 } },
    { text: '库存、售后或线下跑动', description: '愿意承担经营复杂度换取更快反馈。', scores: { cash: 4, risk: 4, sales: 3, time: 3 } },
  ]},
  { id: 'q13', title: '你最愿意先验证哪一种最小成果？', options: [
    { text: '连续发布 5 篇内容', description: '观察收藏、评论和咨询。', scores: { content: 4, execution: 3 }, resultSignals: ['content_ip'] },
    { text: '做一个模板或小工具', description: '邀请目标用户实际试用。', scores: { automation: 4, skill: 3, execution: 3 }, resultSignals: ['digital_asset', 'micro_saas'] },
    { text: '做服务页并约谈 5 人', description: '直接确认需求、范围和报价。', scores: { skill: 4, sales: 4, execution: 3 }, resultSignals: ['service_freelance'] },
    { text: '去平台或本地群测试需求', description: '观察真实询价和成交机会。', scores: { sales: 4, risk: 3, execution: 3 }, resultSignals: ['trading_resale', 'offline_practical'] },
  ]},
  { id: 'q14', title: '你希望副业最终变成什么？', options: [
    { text: '不影响主业的小额补充', description: '轻量、稳定、边界清楚最重要。', scores: { time: 1, cash: 1, risk: 1, skill: 2 }, resultSignals: ['stable_side_hustle'] },
    { text: '可重复销售的个人资产', description: '希望逐步减少按时间换钱。', scores: { automation: 4, skill: 3, execution: 3 }, resultSignals: ['digital_asset', 'micro_saas'] },
    { text: '基于个人影响力的业务', description: '愿意持续积累信任和受众。', scores: { content: 4, sales: 2, execution: 3 }, resultSignals: ['content_ip'] },
    { text: '未来可以放大的生意', description: '愿意投入更多时间、资金并承担波动。', scores: { time: 4, cash: 3, risk: 4, sales: 3, execution: 4 }, resultSignals: ['trading_resale', 'offline_practical'] },
  ]},
];
