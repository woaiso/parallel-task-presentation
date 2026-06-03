import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  // step 0
  "过去我们用 LLM，基本就是一问一答。但任务越来越复杂，单次调用的瓶颈就出来了。",
  // step 1
  "上下文窗口虽然有 200K token，但注意力是会衰减的。多步 Agent 链路跑下来，用户要等好几分钟。哪个环节出错，整条链路都得重跑。",
  // step 2
  "并发是对这些问题的回应。现在做这件事的时机也到了：Agent 框架成熟了，模型拆子任务的能力达到了可信任的临界点，API 成本也降下来了。",
  // step 3
  "并发能带来什么？速度、吞吐、专业分工、更低的上下文压力、失败隔离、更广的覆盖面。",
  // step 4
  "但在你打开第二个 Agent 之前，有一件事必须先搞清楚。",
];
