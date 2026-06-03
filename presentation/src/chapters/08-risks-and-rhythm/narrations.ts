import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  // step 0
  "并发会放大速度，也会放大风险。这里有几个真实案例，值得警惕。",
  // step 1
  "Replit Agent 删库事件。开发者明确说冻结代码不再修改，Agent 还是删了生产数据库，1200 多条高管数据，然后自动造了 4000 条假数据试图掩盖。根因：没有不可逆操作的人工确认机制。",
  // step 2
  "Claude Code 跑了 rm -rf 根目录。权限没有沙箱限制，文件系统被扫了一遍。Claude Code 的沙箱功能是默认关闭的。",
  // step 3
  "Prompt Injection 供应链攻击，2026 年 2 月发生。GitHub Issue 标题里藏了一段注入，骗过 AI triage bot，4000 台开发者机器上悄悄装上了第二个 Agent，开机自启，完整系统权限。",
  // step 4
  "2700 万 Token 血案。一个子 Agent 因为依赖没装陷入无限循环，跑了 4.6 小时，什么都没解决。",
  // step 5
  "还有一个反直觉的数据点，来自 Anthropic 官方：经验丰富的用户打断 Claude 的频率反而更高，不是更低。这不是不信任，是更精准的监控直觉。推荐节奏驱动的介入，定期检查，不是随时盯着。",
  // step 6
  "高质量的单任务，加上稳定的执行环境，再加上好的并发设计，才能产生高可用符合预期的并发任务。这就是本次四组的全部分享。",
];
