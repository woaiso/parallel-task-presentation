import type { Narration } from "../../registry/types";

export const narrations: Narration[] = [
  // step 0
  "环境是任务质量的地基。环境不稳定，所有重试都是在错误方向上浪费资源。",
  // step 1
  "环境有问题，比如依赖没装、环境变量缺失，测试就会持续失败。Agent 会认为是代码逻辑有问题，然后不停改代码。每次重试上下文更大，Token 更多。根本问题从来没被解决。",
  // step 2
  "所以在 Agent 开始写代码之前，先跑一遍环境验证脚本，确认基线是干净的。",
  // step 3
  "沙箱能让每次任务从全新状态开始，Claude Code 的沙箱功能是默认关闭的，团队部署时需要主动开启。",
  // step 4
  "云端标准环境能彻底消灭「在我机器上能跑」的问题。E2B 支持 100 个 microVM 并发，冷启动不到 90ms，多 Agent 并行时各有独立环境，不互相干扰。",
];
