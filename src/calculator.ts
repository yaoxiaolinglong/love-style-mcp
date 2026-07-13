import { Answer, TestResult } from './types.js';

interface LoveProfile {
  name: string;
  emoji: string;
  desc: string;
  cheers: string;
  perfectMatch: string;
  advice: string;
  superpower: string;
}

const loveProfiles: Record<string, LoveProfile> = {
  secure: {
    name: '安全型恋人',
    emoji: '🧸',
    desc: '你是恋爱关系中难得的「稳定输出」——不慌不忙、不卑不亢、你来我往、岁月静好。你不是没有情绪，而是你懂得情绪不需要用对方来负责。你能给伴侣安全感的同时也给自己安全感，这种能力是恋爱中的稀有资源。',
    cheers: '你可能觉得自己「不够浪漫」「不够抓马」「太普通了」，但你知道吗——在所有类型的恋人中，安全型是最难遇到的宝藏。你不是无趣，你是让人不用提心吊胆的那种踏实。你的稳定不是平淡，是养人的温床。被你喜欢的人，其实是中了彩票。',
    perfectMatch: '长跑型恋爱的冠军选手、结婚从不会闪离的安全赌注、能真正把恋爱当成「生活加分项」而不是「生活全部」的人生赢家',
    advice: '你最大的优势是你不需要靠恋爱来证明自己的价值。继续保持这个状态——但在对方需要多一点腻歪的时候，也可以偶尔破个例，多抱一会儿也不会出事的。',
    superpower: '安全感的天然制造机——你什么都不用做，光是站在那里就已经让伴侣感到安心。你和渣男/渣女是天敌，你一出现他们就自动退散。'
  },
  clingy: {
    name: '粘人型恋人',
    emoji: '🐨',
    desc: '你的恋爱模式可以概括为四个字：「爱就粘着」。你的手机屏幕使用时间里有80%是在看和他的聊天窗口。你的内心住着一只考拉，抱上了就不想放手。你的爱是全糖去冰、毫不掩饰、恨不得让全世界都知道「这个人是我的人」。',
    cheers: '那些说你「太粘人」的人可能只是不习惯被这么热烈地爱着。你的粘是认真、是在意、是把一个人放在心尖上最直接的表现。在这个人人都装酷的世界里，你敢于展示「我需要你」——这本身就是一个超级勇敢的行为。',
    perfectMatch: '会写小作文的情书大师、能把平淡日常过成连续剧的恋爱永动机、虽然把对方逼得想喘口气但对方知道你是真心的那种可爱鬼',
    advice: '你的粘是可爱，但偶尔也需要给对方一点点呼吸的空间。象考拉虽然可爱，但也不能24小时挂在桉树上——树叶也要光合作用的。给你一个小技巧：转移一点注意力到自己的爱好上，对方反而会更想抱你。',
    superpower: '全情投入的天赋——你爱一个人的时候全世界都能感受到那种热度。你让人觉得自己是被需要的、被渴望的，这种感觉对很多人来说是一辈子都求不来的奢侈品。'
  },
  independent: {
    name: '独立型恋人',
    emoji: '🦅',
    desc: '你在恋爱中是那只在天上飞的鹰——飞得很高、看得很远、不需要谁给你递梯子。你不是不投入，而是你在投入之前先确保了自己有一张安全网。你享受独处的宁静，也需要对方尊重你的边界——越界不是爱，是闯入。',
    cheers: '你的独立不是冷漠，是你已经学会了如何和自己好好相处。一个人能和自己相处得很好的人，才能在两个人的关系里不丢掉自己。你给对方的不是依赖，是选择和尊重——这比任何甜言蜜语都值钱。',
    perfectMatch: '异地恋的最佳选手、那种「谈恋爱顺便做事业」而不是「为了恋爱放弃事业」的清醒人类、最不可能被PUA的人群之一',
    advice: '独立是美德，但偶尔也可以让伴侣帮你一个他可以自己做的忙。这不是依赖，是给对方一个「被你需要」的机会——有时候，让别人帮你，也是给别人快乐。',
    superpower: '自我充电术——你不需要靠任何人来给自己充电，你自己就是一台永动机。这种自给自足的能力意味着你永远不会因为缺爱而随便将就。'
  },
  avoidant: {
    name: '回避型恋人',
    emoji: '🐱',
    desc: '你是恋爱关系中的那只猫——你追求温暖但随时准备跳开，你可以蹭蹭但在门开的瞬间你就会消失。你的逻辑是：「如果我先走，就没有人能离开我」。你的保护壳很厚，里面很软，但是没几个人走到过里面。',
    cheers: '你的回避不是缺点，是你过去那些经历的账单——你在用这种方式保护自己不再受伤。但你知道吗？你值得被爱，不是因为你不设防，而是因为你的防御系统如此精密却依然偶尔会为某个人留一条缝。那条缝就是你的光。',
    perfectMatch: '暧昧期的王者、那种让人琢磨不透但越想琢磨的神秘存在、感情观很清醒不会被轻易忽悠的人',
    advice: '你不需要把壳全部敲碎，但可以试着开一扇窗。不用太快，也不用太深——就透一点点光进来，看看外面是不是真的有危险。大部分时候，走近你的人是带着善意来的。试着相信一次，哪怕只是一点点。',
    superpower: '情绪防火墙——你有一种天然的保护罩，让你很难被PUA、被操控、被情绪勒索。你比任何人都清楚自己的边界在哪里，这种能力在恋爱中其实是珍贵的防御天赋。'
  },
  dramatic: {
    name: '戏剧型恋人',
    emoji: '🎭',
    desc: '你的人生是一场莎士比亚戏剧——有高潮、有低谷、有独白、有背景音乐。你在爱里体验的每一种情绪都是IMAX级别的：开心到在天上飞，难过到在地球核心。你觉得平淡的恋爱等于没在恋爱，所以你不自觉地给每一段关系加了满满的戏。',
    cheers: '你的戏剧性不是毛病，是你对生活有比别人更高的情感分辨率。别人看到的是一部普通的日常，你看到的是有配乐有滤镜的人生大片。和你在一起的人永远不会无聊——你不是麻烦，你是活生生的精彩。',
    perfectMatch: '小说和电影的灵感缪斯、任何需要创造力和爆发力的场合的MVP、那种朋友聚会时故事讲得最精彩让人笑到岔气的灵魂人物',
    advice: '生活不是每集都要有反转的连续剧，有时候一个安静地坐在旁边晒太阳的下午也是一种很棒的情节。不需要用冲突来测试爱，安稳本身也是一种浪漫。试试看——你会发现没有BGM的拥抱一样很暖。',
    superpower: '戏剧感染力——你让平淡的生活充满了色彩和张力。和你谈恋爱绝对不会无聊，你的能量能把最普通的约会变成终身难忘的记忆。'
  },
};

export function calculateResult(answers: Answer[]): TestResult {
  const types = ['secure', 'clingy', 'independent', 'avoidant', 'dramatic'];
  const scores: Record<string, number> = Object.fromEntries(types.map(t => [t, 0]));

  // Questions distribution: secure(1-5), clingy(6-10), independent(11-15), avoidant(16-19), dramatic(20-24)
  for (const a of answers) {
    const qid = a.questionId;
    let trait: string;
    if (qid <= 5) trait = 'secure';
    else if (qid <= 10) trait = 'clingy';
    else if (qid <= 15) trait = 'independent';
    else if (qid <= 19) trait = 'avoidant';
    else trait = 'dramatic';
    scores[trait] += a.score;
  }

  // Normalize each trait to its max possible score
  const maxScores: Record<string, number> = { secure: 25, clingy: 25, independent: 25, avoidant: 20, dramatic: 25 };
  const normalizedScores: Record<string, number> = {};
  for (const t of types) {
    normalizedScores[t] = Math.round(scores[t] / maxScores[t] * 100);
  }

  const sorted = Object.entries(normalizedScores).sort((a, b) => b[1] - a[1]);
  const primary = sorted[0][0];
  const profile = loveProfiles[primary];

  return {
    type: primary,
    typeName: profile.name,
    emoji: profile.emoji,
    scores: Object.fromEntries(sorted),
    description: profile.desc,
    cheers: profile.cheers,
    perfectMatch: profile.perfectMatch,
    advice: profile.advice,
    superpower: profile.superpower,
  };
}
