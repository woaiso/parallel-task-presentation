import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  // step 0
  "怎么实际落地并发任务？三个层次的方案，按复杂度递进。",
  // step 1
  "最简单的：本地 Git worktree。每个任务一个分支、一个目录、一个 Agent。每个任务必须有明确的 Prompt，写清楚目标、范围、禁止修改哪里、验收命令是什么。",
  // step 2
  "中等方案：主 Agent 加子 Agent。主 Agent 拆任务，子 Agent 在独立上下文里执行，只回传结论和 patch，避免污染主上下文。子 Agent 角色专业化，reviewer 只读，implementer 可写。",
  // step 3
  "团队级方案：云端 Agent 队列。需要并发上限、资源隔离、密钥治理、日志审计、自动取消、结果去重这一整套能力。",
  // step 4
  "关于并发度，代码开发任务建议 2 到 4 个 Agent，I/O 密集型可以到 4 到 6 个。范喆跑 text-to-sql 的实验，3 个子 Agent 并行，51 秒完成，串行预估 105 秒，加速比约 2 倍。",
  // step 5
  "合流策略有四种：每 Agent 一个 PR 逐个 review；多个 patch 汇总成一个 PR；竞品式选最好的方案；分阶段先合接口再合实现。默认用第一种，最安全。",
];
