import "./WhyConcurrent.css";

interface Props { step: number; }

const BOTTLENECKS = [
  {
    label: "上下文窗口有限",
    desc: "200K token，但有效注意力会衰减",
    icon: (
      <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
    ),
  },
  {
    label: "串行耗时长",
    desc: "多步链路，用户等待以分钟计",
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
    ),
  },
  {
    label: "单点失败代价高",
    desc: "一个步骤出错，整条链路重跑",
    icon: (
      <svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
    ),
  },
];

const DRIVERS = [
  "Agent 框架成熟了",
  "模型能力达到「可信任子任务拆解」的临界点",
  "API 成本下降，并发变得经济可行",
  "真实业务需求推动",
  "Cloud Agents 托管环境成熟",
];

const BENEFITS = [
  { title: "提升速度", desc: "无依赖子任务同时开始，不必排队" },
  { title: "提升吞吐", desc: "批量生成、检索、校验、重构" },
  { title: "专长分工", desc: "不同 Agent 各司其职" },
  { title: "降低上下文压力", desc: "每个 Agent 只处理自己那部分" },
  { title: "失败隔离", desc: "子任务失败只重跑该部分" },
  { title: "提高覆盖面", desc: "同时关注正确性、安全、性能" },
  { title: "输出质量升级", desc: "多维度并发分析同一问题" },
];

export default function WhyConcurrent({ step }: Props) {
  if (step === 0) {
    return (
      <div className="wc-stage">
        <div className="wc-section-title">
          为什么<span>现在</span>开始谈并发任务？
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="wc-stage">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24, width: "100%", maxWidth: 1000, padding: "0 var(--stage-pad-x)", boxSizing: "border-box" }}>
          <div className="wc-drivers-head" style={{ marginBottom: 0 }}>单次 LLM 调用的三大瓶颈</div>
          <div className="wc-bottlenecks" style={{ padding: 0 }}>
            {BOTTLENECKS.map((b) => (
              <div key={b.label} className="wc-bottleneck-row">
                <div className="wc-bottleneck-icon">{b.icon}</div>
                <div className="wc-bottleneck-label">{b.label}</div>
                <div className="wc-bottleneck-desc">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="wc-stage">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0, width: "100%", maxWidth: 880 }}>
          <div className="wc-drivers-head">5 个驱动原因，时机已到</div>
          <div className="wc-drivers">
            {DRIVERS.map((d, i) => (
              <div key={d} className="wc-driver-row">
                <div className="wc-driver-num">0{i + 1}</div>
                <div className="wc-driver-text">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="wc-stage">
        <div className="wc-benefits-wrap">
          <div className="wc-benefits-head">并发能带来什么？</div>
          <div className="wc-benefits-grid">
            {BENEFITS.map((b) => (
              <div key={b.title} className="wc-benefit-card">
                <div className="wc-benefit-title">{b.title}</div>
                <div className="wc-benefit-desc">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="wc-stage">
        <div className="wc-hook-wrap">
          <div className="wc-hook-main">
            但在打开第二个 Agent 之前，
            <em>有一件事必须先搞清楚</em>
          </div>
          <div className="wc-hook-sub">→ 单任务质量</div>
        </div>
      </div>
    );
  }

  return null;
}
