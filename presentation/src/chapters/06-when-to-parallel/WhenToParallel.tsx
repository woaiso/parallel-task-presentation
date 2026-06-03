import "./WhenToParallel.css";

interface Props { step: number; }

const FIT = [
  { label: "无共享状态", example: "不同业务域的 Bug Fix（支付模块 vs 物流模块）" },
  { label: "接口契约已固定", example: "前后端按接口文档并行实现" },
  { label: "结果可独立验证", example: "多个独立 Story 各自有单测" },
  { label: "探索性任务", example: "技术选型时同时调研 3 个方案" },
  { label: "读多写少", example: "Review 任务 + 实现任务同时进行" },
];

const NO_FIT = [
  { label: "共享核心数据结构", reason: "双方改动极易产生结构性冲突" },
  { label: "强依赖串行：B 的输入是 A 的输出", reason: "并行无意义，反而引入等待和同步成本" },
  { label: "任务粒度太小（< 1h 工作量）", reason: "编排和合并的固定成本 > 并行收益" },
  { label: "需要实时协商的创意类任务", reason: "架构设计并行讨论质量低于串行深度思考" },
];

export default function WhenToParallel({ step }: Props) {
  if (step === 0) {
    return (
      <div className="wp-stage">
        <div className="wp-section-wrap">
          <div className="wp-section-title">什么任务值得并发？</div>
          <div className="wp-section-sub">有了单任务质量底座，才有资格做这道判断题</div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="wp-stage">
        <div className="wp-list-wrap">
          <div className="wp-list-head wp-list-head--green">✓ 适合并发的 5 个特征</div>
          {FIT.map((item) => (
            <div key={item.label} className="wp-row wp-row--fit">
              <div className="wp-row-icon" style={{ color: "var(--accent)" }}>✓</div>
              <div className="wp-row-content">
                <div className="wp-row-label">{item.label}</div>
                <div className="wp-row-example">{item.example}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="wp-stage">
        <div className="wp-list-wrap">
          <div className="wp-list-head wp-list-head--red">✗ 强行并发反而坏事</div>
          {NO_FIT.map((item) => (
            <div key={item.label} className="wp-row wp-row--nofit">
              <div className="wp-row-icon" style={{ color: "#c0532a" }}>✗</div>
              <div className="wp-row-content">
                <div className="wp-row-label">{item.label}</div>
                <div className="wp-row-reason">{item.reason}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="wp-stage">
        <div className="wp-case-wrap">
          <div className="wp-case-title">郭繁华实验：串行居然比并行快</div>
          <div className="wp-case-cols">
            <div className="wp-case-col wp-case-col--serial">
              <div className="wp-case-col-badge">✓ 串行</div>
              <div className="wp-case-col-title">更快 · 更干净</div>
              <div className="wp-case-col-points">
                {["知道全部上下文", "相似功能只写一个组件", "代码行数更少、Token 消耗更低"].map(p => (
                  <div key={p} className="wp-case-col-point">{p}</div>
                ))}
              </div>
            </div>
            <div className="wp-case-col wp-case-col--parallel">
              <div className="wp-case-col-badge">✗ 并行</div>
              <div className="wp-case-col-title">更慢 · 更乱</div>
              <div className="wp-case-col-points">
                {["两个 Agent 各自缺少对方上下文", "相似功能各写各的，重复组件", "协调开销 + 冲突修复 = 额外时间"].map(p => (
                  <div key={p} className="wp-case-col-point">{p}</div>
                ))}
              </div>
            </div>
          </div>
          <div className="wp-case-source">团队看板系统开发实验 · 郭繁华 · 2026</div>
        </div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="wp-stage">
        <div className="wp-mantra-wrap">
          <div className="wp-mantra-label">判断口诀</div>
          <div className="wp-mantra-pills">
            <div className="wp-mantra-pill">无状态依赖</div>
            <div className="wp-mantra-plus">+</div>
            <div className="wp-mantra-pill">接口契约清晰</div>
            <div className="wp-mantra-plus">+</div>
            <div className="wp-mantra-pill">粒度足够大</div>
          </div>
          <div className="wp-mantra-result">
            <div className="wp-mantra-arrow">→</div>
            <div className="wp-mantra-verdict">值得并行</div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
