#!/usr/bin/env node

/**
 * Love Style MCP Server — 恋爱风格测试
 * 24道糖分超标的趣味题目 · 5种恋爱人格 · 你的恋爱超能力
 *
 * 用法: npx -y love-style-mcp
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { questions } from './questions.js';
import { calculateResult } from './calculator.js';

const server = new Server(
  { name: 'love-style-mcp-server', version: '1.0.0' },
  { capabilities: { tools: {} } },
);

// ==================== List tools ====================

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'start_lovestyle_test',
      description: `开始恋爱风格测试！一共${questions.length}道恋爱相关的趣味题目，测出你内心深处的恋爱人格。每道题1-5分，不会有尴尬的问题——只有让你「啊这原来是我」的会心一笑。`,
      inputSchema: {
        type: 'object',
        properties: {},
        required: [],
      },
    },
    {
      name: 'answer_question',
      description: '提交当前问题的答案（1-5分），获取下一题或最终结果提示。',
      inputSchema: {
        type: 'object',
        properties: {
          session: {
            type: 'object',
            description: '测试会话状态',
            properties: {
              answers: { type: 'array', items: { type: 'object', properties: { questionId: { type: 'number' }, score: { type: 'number' } } } },
              currentQuestionIndex: { type: 'number' },
            },
            required: ['answers', 'currentQuestionIndex'],
          },
          score: {
            type: 'number',
            description: '1=完全不像我, 2=不太像我, 3=有时候像, 4=挺像我的, 5=这就是我本人！',
            minimum: 1,
            maximum: 5,
          },
        },
        required: ['session', 'score'],
      },
    },
    {
      name: 'get_progress',
      description: '看看你做了多少题了，还差几题就能看到你的恋爱人格报告。',
      inputSchema: {
        type: 'object',
        properties: {
          session: {
            type: 'object',
            properties: {
              answers: { type: 'array' },
              currentQuestionIndex: { type: 'number' },
            },
            required: ['answers', 'currentQuestionIndex'],
          },
        },
        required: ['session'],
      },
    },
    {
      name: 'calculate_lovestyle_result',
      description: `做完所有${questions.length}题后，获取你的恋爱风格报告！包含你的恋爱人格描述、专属 cheers、关系建议，还有你的「恋爱超能力」揭晓！`,
      inputSchema: {
        type: 'object',
        properties: {
          session: {
            type: 'object',
            properties: {
              answers: { type: 'array' },
              currentQuestionIndex: { type: 'number' },
            },
            required: ['answers', 'currentQuestionIndex'],
          },
        },
        required: ['session'],
      },
    },
  ],
}));

// ==================== Call tool ====================

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    // --- start_lovestyle_test ---
    if (name === 'start_lovestyle_test') {
      const session = { answers: [] as { questionId: number; score: number }[], currentQuestionIndex: 0 };

      return {
        content: [{ type: 'text', text: JSON.stringify({
          message: `💕 恋爱风格测试开始啦！一共 ${questions.length} 题，没有标准答案——每一种爱的方式都值得被看见。`,
          aboutTheTest: '每道题请根据你的第一反应打分：1=完全不像我 · 5=这就是我本人！',
          disclaimer: '单身的朋友也可以做！你的恋爱风格和你的恋爱状态无关——这些是你的内心设定，不是当前状态。',
          currentQuestion: {
            index: 1,
            total: questions.length,
            question: questions[0],
          },
          session,
        }, null, 2) }],
      };
    }

    // --- answer_question ---
    if (name === 'answer_question') {
      const session = (args?.session ?? { answers: [], currentQuestionIndex: 0 }) as any;
      const score = Number(args?.score ?? 3);

      const currentQ = questions[session.currentQuestionIndex];
      const updatedSession = {
        ...session,
        answers: [...session.answers, { questionId: currentQ.id, score }],
        currentQuestionIndex: session.currentQuestionIndex + 1,
      };

      if (updatedSession.currentQuestionIndex >= questions.length) {
        return {
          content: [{ type: 'text', text: JSON.stringify({
            message: `所有 ${questions.length} 道题都答完了！不管你是小心翼翼的还是大大咧咧的，你都已经勇敢地面对了自己的恋爱模式。现在只剩最后一步～`,
            completed: true,
            progress: { answered: updatedSession.answers.length, total: questions.length },
            session: updatedSession,
            nextStep: '快来用 calculate_lovestyle_result 看看你的恋爱风格到底是什么吧！',
          }, null, 2) }],
        };
      }

      const nextQ = questions[updatedSession.currentQuestionIndex];
      const progressPct = Math.round(updatedSession.currentQuestionIndex / questions.length * 100);
      const encouragement = progressPct < 30 ? '好的开始！你在慢慢揭开自己的恋爱模式面纱～' :
        progressPct < 60 ? '题目越来越戳心了是不是？恋爱中的自己有时候确实是最让人哭笑不得的那个。' :
        progressPct < 90 ? '快做完啦！你的恋爱人格轮廓已经清晰起来了，马上就揭晓～' :
        '最后几题了！答案即将揭晓，你的恋爱超能力马上就能被发现了！';

      return {
        content: [{ type: 'text', text: JSON.stringify({
          message: encouragement,
          progress: {
            answered: updatedSession.answers.length,
            total: questions.length,
            percentage: Math.round(updatedSession.answers.length / questions.length * 100),
          },
          nextQuestion: {
            index: updatedSession.currentQuestionIndex + 1,
            total: questions.length,
            question: nextQ,
          },
          session: updatedSession,
        }, null, 2) }],
      };
    }

    // --- get_progress ---
    if (name === 'get_progress') {
      const session = (args?.session ?? { answers: [], currentQuestionIndex: 0 }) as any;
      const answered = session.answers?.length ?? 0;
      const pct = Math.round(answered / questions.length * 100);

      return {
        content: [{ type: 'text', text: JSON.stringify({
          answered,
          total: questions.length,
          percentage: pct,
          remaining: questions.length - answered,
          vibes: pct === 0 ? '还没开始呢，输入 start_lovestyle_test 来发现你的恋爱风格吧！' :
            pct === 100 ? '所有题目都答完啦！去用 calculate_lovestyle_result 揭晓答案吧～' :
            `你已经完成了 ${pct}%，加油！还剩 ${questions.length - answered} 题，你的恋爱人格正在成形～`,
        }, null, 2) }],
      };
    }

    // --- calculate_lovestyle_result ---
    if (name === 'calculate_lovestyle_result') {
      const session = (args?.session ?? { answers: [], currentQuestionIndex: 0 }) as any;

      if (!session.answers || session.answers.length < questions.length) {
        return {
          content: [{ type: 'text', text: JSON.stringify({
            error: '还没做完呢～把剩下的题答完才能揭晓你的恋爱人格！',
            progress: { answered: session.answers?.length ?? 0, total: questions.length },
          }, null, 2) }], isError: true,
        };
      }

      const result = calculateResult(session.answers);

      const typeNames: Record<string, string> = {
        secure: '安全型',
        clingy: '粘人型',
        independent: '独立型',
        avoidant: '回避型',
        dramatic: '戏剧型',
      };
      const scoreDetails = Object.fromEntries(
        Object.entries(result.scores).map(([k, v]) => [typeNames[k] ?? k, v])
      );

      return {
        content: [{ type: 'text', text: JSON.stringify({
          message: '💕 你的恋爱风格报告已生成！',
          yourLoveStyle: {
            type: result.type,
            name: result.typeName,
            emoji: result.emoji,
            description: result.description,
          },
          scores: scoreDetails,
          superpower: result.superpower,
          cheers: result.cheers,
          perfectMatch: result.perfectMatch,
          advice: result.advice,
          finalThought: '每一种恋爱风格都有自己独特的美丽之处。安全型让人安心，粘人型让人感到被需要，独立型让人保持清醒，回避型让人懂得珍惜接近的每一寸距离，戏剧型让人感受到活着的热度。没有哪种风格是「错的」——爱一个人的方式有千万种，你的方式就是最好的方式。谢谢你来做这个测试，祝你遇到一个懂你的人。',
        }, null, 2) }],
      };
    }

    return { content: [{ type: 'text', text: JSON.stringify({ error: '未知工具' }) }], isError: true };
  } catch (error) {
    return {
      content: [{ type: 'text', text: JSON.stringify({ error: error instanceof Error ? error.message : '未知错误' }) }],
      isError: true,
    };
  }
});

// ==================== 启动 ====================

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('💕 Love Style MCP Server running on stdio');
}
main().catch((error) => { console.error('Server error:', error); process.exit(1); });
