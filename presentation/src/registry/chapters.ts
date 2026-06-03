import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";
import WhyConcurrent from "../chapters/02-why-concurrent/WhyConcurrent";
import { narrations as whyConcurrentNarrations } from "../chapters/02-why-concurrent/narrations";
import SingleTaskFoundation from "../chapters/03-single-task-foundation/SingleTaskFoundation";
import { narrations as singleTaskNarrations } from "../chapters/03-single-task-foundation/narrations";
import TaskQuality from "../chapters/04-task-quality/TaskQuality";
import { narrations as taskQualityNarrations } from "../chapters/04-task-quality/narrations";
import EnvInfra from "../chapters/05-env-infra/EnvInfra";
import { narrations as envInfraNarrations } from "../chapters/05-env-infra/narrations";
import WhenToParallel from "../chapters/06-when-to-parallel/WhenToParallel";
import { narrations as whenToParallelNarrations } from "../chapters/06-when-to-parallel/narrations";
import HowToParallel from "../chapters/07-how-to-parallel/HowToParallel";
import { narrations as howToParallelNarrations } from "../chapters/07-how-to-parallel/narrations";
import RisksAndRhythm from "../chapters/08-risks-and-rhythm/RisksAndRhythm";
import { narrations as risksAndRhythmNarrations } from "../chapters/08-risks-and-rhythm/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "coldopen",
    title: "开场钩子",
    narrations: coldopenNarrations,
    Component: Coldopen,
  },
  {
    id: "why-concurrent",
    title: "为什么谈并发",
    narrations: whyConcurrentNarrations,
    Component: WhyConcurrent,
  },
  {
    id: "single-task-foundation",
    title: "单任务是底座",
    narrations: singleTaskNarrations,
    Component: SingleTaskFoundation,
  },
  {
    id: "task-quality",
    title: "单任务质量问题",
    narrations: taskQualityNarrations,
    Component: TaskQuality,
  },
  {
    id: "env-infra",
    title: "执行环境基础设施",
    narrations: envInfraNarrations,
    Component: EnvInfra,
  },
  {
    id: "when-to-parallel",
    title: "什么任务值得并发",
    narrations: whenToParallelNarrations,
    Component: WhenToParallel,
  },
  {
    id: "how-to-parallel",
    title: "三种落地方案",
    narrations: howToParallelNarrations,
    Component: HowToParallel,
  },
  {
    id: "risks-and-rhythm",
    title: "风险案例与收尾",
    narrations: risksAndRhythmNarrations,
    Component: RisksAndRhythm,
  },
];
