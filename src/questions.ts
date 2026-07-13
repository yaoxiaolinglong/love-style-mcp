import { Question } from './types.js';

// 5 types, roughly 5 questions each (total 24)
export const questions: Question[] = [
  // ========== 安全型 Secure (5 questions) ==========
  { id: 1, text: "对方三个小时没回消息，你的内心活动是：「他应该在忙吧，等下看到就会回的」，然后继续做自己的事。", trait: 'secure', emoji: '🧸' },
  { id: 2, text: "你的对象说「今晚要和朋友出去玩」，你的反应是「玩得开心」——然后你真的就开心地开始享受自己的独处时光了。", trait: 'secure', emoji: '🧸' },
  { id: 3, text: "吵架的时候你更关心的是「怎么解决这个问题」，而不是「他到底还爱不爱我」。", trait: 'secure', emoji: '🧸' },
  { id: 4, text: "你可以在恋爱中保有完整的自我——你的爱好、你的朋友、你的小宇宙全都完好无损地继续存在。", trait: 'secure', emoji: '🧸' },
  { id: 5, text: "看到对象的异性同事发来的工作消息，你的第一反应是「这个月KPI是不是很重」，而不是「这个人是谁」。", trait: 'secure', emoji: '🧸' },

  // ========== 粘人型 Clingy (5 questions) ==========
  { id: 6, text: "对方三个小时没回消息，你已经脑补完了一整部狗血剧：车祸、失忆、被外星人绑架——然后发现他只是在睡觉。", trait: 'clingy', emoji: '🐨' },
  { id: 7, text: "你的手机24小时不关机不开静音不是因为工作重要，是因为怕错过对方半夜三点的一条「睡不着」。", trait: 'clingy', emoji: '🐨' },
  { id: 8, text: "你有一项特殊技能：能从对方的每一句「嗯」「好」「行」里解读出至少三种不同的情绪含义。", trait: 'clingy', emoji: '🐨' },
  { id: 9, text: "你们分开才十分钟，你已经打开了他的聊天窗口打了三遍「你在干嘛」然后删掉了两遍——第三遍发了。", trait: 'clingy', emoji: '🐨' },
  { id: 10, text: "对方说「我可能需要一点空间」，你听到的是「我可能需要一点空间来容纳更多的你」，然后你靠得更近了。", trait: 'clingy', emoji: '🐨' },

  // ========== 独立型 Independent (5 questions) ==========
  { id: 11, text: "约会计划突然取消？太好了——你立刻把这段空出来的时间安排得比约会还精彩。", trait: 'independent', emoji: '🦅' },
  { id: 12, text: "别人觉得「一个人的火锅」很凄凉，你觉得「一个人的火锅」是不用照顾别人口味的顶级享受。", trait: 'independent', emoji: '🦅' },
  { id: 13, text: "你在恋爱中最常说的一句话是：「不用管我，我自己可以。」——而且你是真的可以。", trait: 'independent', emoji: '🦅' },
  { id: 14, text: "你对「亲密关系」的定义是：两个人一起朝着同一个方向走，但各有各的跑道，偶尔碰一下手。", trait: 'independent', emoji: '🦅' },
  { id: 15, text: "你想一个人的时候不是「不高兴了」而是「需要充电了」，但对方总以为你在生闷气。", trait: 'independent', emoji: '🦅' },

  // ========== 回避型 Avoidant (4 questions) ==========
  { id: 16, text: "暧昧期是你最舒服的阶段——有糖吃又不用负责，一旦对方开始认真你就想拉着降落伞跳飞机。", trait: 'avoidant', emoji: '🐱' },
  { id: 17, text: "对方向你表白的那一刻，你的第一反应不是心跳加速，而是在脑子里快速计算「这之后我要付出多少自由作为代价」。", trait: 'avoidant', emoji: '🐱' },
  { id: 18, text: "你有一层完美的保护壳：外人看你是「神秘感拉满」，知情人知道你是「不敢让别人走近」。", trait: 'avoidant', emoji: '🐱' },
  { id: 19, text: "你想念一个人的时候不会说「我想你了」，你会说「今天天气不错」然后等你走了之后对着空气叹一口气。", trait: 'avoidant', emoji: '🐱' },

  // ========== 戏剧型 Dramatic (5 questions) ==========
  { id: 20, text: "你谈恋爱的画风不是偶像剧就是谍战片——今天是「我们私奔到月球吧」，明天是「你到底有没有爱过我」。", trait: 'dramatic', emoji: '🎭' },
  { id: 21, text: "你和对象吵架的时候已经把三个月前的聊天记录翻出来当作呈堂证供，并且附带了逻辑思维导图。", trait: 'dramatic', emoji: '🎭' },
  { id: 22, text: "你的恋爱日记拍成电视剧至少八十集，每一集都有反转——而且全是真实发生过的。", trait: 'dramatic', emoji: '🎭' },
  { id: 23, text: "你发完一条略带情绪的朋友圈后，会每隔三十秒刷新一次看那个人有没有点赞——这个过程能持续数小时。", trait: 'dramatic', emoji: '🎭' },
  { id: 24, text: "你觉得一段没有大风大浪的恋爱根本不能叫恋爱——不吵到说分手再和好，怎么证明是真爱？", trait: 'dramatic', emoji: '🎭' },
];
