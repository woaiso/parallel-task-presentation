import "./TaskQuality.css";

interface Props { step: number; }

const VERIFIABILITY = [
  { task: "Bug Fix（有可复现步骤）",   level: "高", levelClass: "tq-table-level--high", result: "✅ 表现好", rowClass: "tq-table-row--good" },
  { task: "功能开发（有验收测试）",     level: "高", levelClass: "tq-table-level--high", result: "✅ 表现好", rowClass: "tq-table-row--good" },
  { task: "性能优化（有量化指标）",     level: "高", levelClass: "tq-table-level--high", result: "✅ 表现好", rowClass: "tq-table-row--good" },
  { task: "代码重构（无明确标准）",     level: "低", levelClass: "tq-table-level--low",  result: "⚠️ 容易过度优化", rowClass: "tq-table-row--warn" },
  { task: "架构设计（需要主观判断）",   level: "低", levelClass: "tq-table-level--low",  result: "❌ 不适合独立执行", rowClass: "tq-table-row--bad" },
  { task: "安全敏感代码",              level: "低", levelClass: "tq-table-level--low",  result: "❌ 需要对抗性思维", rowClass: "tq-table-row--bad" },
];

const OVERVIEW_ITEMS = [
  { label: "任务说明质量", covered: true },
  { label: "上下文腐化", covered: true },
  { label: "信息沉底", covered: true },
  { label: "知识检索质量", covered: false },
  { label: "失败熔断机制", covered: true },
  { label: "任务可验证性", covered: true },
  { label: "代码安全质量", covered: false },
  { label: "上下文工程", covered: true },
];

export default function TaskQuality({ step }: Props) {
  // step 0 — 82%
  if (step === 0) {
    return (
      <div className="tq-stage">
        <div className="tq-stat-wrap">
          <div className="tq-big-num">82%</div>
          <div className="tq-stat-label">的 Agent 失败发生在第一行代码之前</div>
          <div className="tq-stat-sub">根因：任务说明不够清楚，不是模型能力不足 — Spec Quality 是最高优先级</div>
        </div>
      </div>
    );
  }

  // step 1 — context rot chart
  if (step === 1) {
    return (
      <div className="tq-stage">
        <div className="tq-rot-wrap">
          <div className="tq-header">
            <div className="tq-eyebrow">Context Rot · 上下文腐化</div>
            <div className="tq-title">正确率从 32K token 就开始下滑</div>
          </div>
          <div className="tq-chart-area">
            <svg viewBox="0 0 800 240" preserveAspectRatio="none">
              {/* grid lines */}
              {[0.25, 0.5, 0.75, 1].map((t) => (
                <line key={t} x1="60" y1={200 - t * 160} x2="780" y2={200 - t * 160}
                  stroke="var(--rule)" strokeWidth="1" />
              ))}
              {/* y axis labels */}
              {[25, 50, 75, 100].map((v) => (
                <text key={v} x="48" y={204 - (v / 100) * 160}
                  textAnchor="end" fill="var(--text-faint)" fontSize="18" fontFamily="var(--font-mono)" dominantBaseline="middle">
                  {v}%
                </text>
              ))}
              {/* x axis labels */}
              {["0", "32K", "64K", "128K", "200K"].map((label, i) => (
                <text key={label} x={60 + i * 180} y="228"
                  textAnchor="middle" fill="var(--text-faint)" fontSize="16" fontFamily="var(--font-mono)">
                  {label}
                </text>
              ))}
              {/* performance curve */}
              <path
                className="tq-line-path"
                d="M60,40 C120,40 200,42 240,50 C280,60 300,80 340,110 C380,140 420,165 500,180 C580,192 680,196 780,198"
                stroke="var(--accent)" strokeWidth="3.5" fill="none" strokeLinecap="round"
              />
              {/* drop zone shading */}
              <path
                d="M240,50 C280,60 300,80 340,110 C380,140 420,165 500,180 C580,192 680,196 780,198 L780,200 L240,200 Z"
                fill="rgba(220,100,60,0.07)"
                style={{ animation: "tq-pop 800ms 600ms both" }}
              />
              {/* 32K marker */}
              <line x1="240" y1="20" x2="240" y2="200" stroke="#c0532a" strokeWidth="2" strokeDasharray="6 4"
                style={{ animation: "tq-draw 600ms 800ms forwards", strokeDashoffset: 180 }} />
              <text x="244" y="30" fill="#c0532a" fontSize="18" fontFamily="var(--font-mono)" fontWeight="700">
                32K token · 开始下滑
              </text>
            </svg>
          </div>
          <div className="tq-rot-stats">
            <div className="tq-rot-stat">
              <div className="tq-rot-stat-num">65%</div>
              <div className="tq-rot-stat-label">企业 AI 失败归因<br />上下文漂移</div>
            </div>
            <div className="tq-rot-stat">
              <div className="tq-rot-stat-num" style={{ color: "var(--accent)" }}>≠</div>
              <div className="tq-rot-stat-label">撑爆了 Token 上限<br />是两件事</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // step 2 — strategies
  if (step === 2) {
    return (
      <div className="tq-stage">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%", maxWidth: 900 }}>
          <div className="tq-header">
            <div className="tq-eyebrow">应对策略</div>
            <div className="tq-title">管理上下文腐化 + 信息沉底</div>
          </div>
          <div className="tq-strategies-wrap" style={{ padding: 0 }}>
            {[
              "定期压缩上下文（Anthropic API: compact-2026-01-12）",
              "将完成的阶段总结写入外部文件，开启新的干净上下文",
              "设置强制 Context Reset 检查点",
              "用 todo.md 目标文件持续重申当前目标，不要让目标沉底",
            ].map((s) => (
              <div key={s} className="tq-strategy-row">
                <div className="tq-strategy-dot" />
                <div className="tq-strategy-text"
                  dangerouslySetInnerHTML={{ __html: s.replace(/compact-2026-01-12/, '<code>compact-2026-01-12</code>').replace(/todo\.md/, '<code>todo.md</code>') }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // step 3 — lost in middle
  if (step === 3) {
    return (
      <div className="tq-stage">
        <div className="tq-middle-wrap">
          <div className="tq-header">
            <div className="tq-eyebrow">Lost-in-the-Middle · 信息沉底</div>
            <div className="tq-title">关键信息放中间，性能显著下降</div>
          </div>
          <div className="tq-context-bar">
            <div className="tq-ctx-start">重要指令 ✓</div>
            <div className="tq-ctx-middle">关键信息被埋在中间 ✗</div>
            <div className="tq-ctx-end">重要指令 ✓</div>
          </div>
          <div className="tq-middle-rules">
            {[
              "重要指令放在开头和结尾，不要埋在中间",
              "用 todo.md 不断重申当前目标，保持目标在近端注意力范围内",
              "规则用 bullet list，需要解释的用简短散文，代码示例用 preferred / avoid 对比块",
            ].map((r) => (
              <div key={r} className="tq-middle-rule">
                <div className="tq-middle-rule-dot" />
                <span>{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // step 4 — verifiability
  if (step === 4) {
    return (
      <div className="tq-stage">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%", maxWidth: 1060 }}>
          <div className="tq-header">
            <div className="tq-eyebrow">Verifiability · 任务可验证性</div>
            <div className="tq-title">没有客观验证标准，Agent 无法判断自己完成得好不好</div>
          </div>
          <div className="tq-table-wrap" style={{ padding: 0 }}>
            {VERIFIABILITY.map((row) => (
              <div key={row.task} className={`tq-table-row ${row.rowClass}`}>
                <div className="tq-table-task">{row.task}</div>
                <div className={`tq-table-level ${row.levelClass}`}>{row.level}可验证</div>
                <div className="tq-table-result">{row.result}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // step 5 — circuit breaker
  if (step === 5) {
    return (
      <div className="tq-stage">
        <div className="tq-breaker-wrap">
          <div className="tq-eyebrow">Circuit Breaker · 失败熔断</div>
          <div className="tq-breaker-val">15–25</div>
          <div className="tq-breaker-label">max_iterations 上限（必须配置）</div>
          <div className="tq-breaker-code">max_iterations: 15  # 推荐范围 15–25</div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 26, color: "var(--text-mute)", animation: "tq-rise 600ms 300ms both" }}>
            无限重试循环是消耗最惨的失败模式，并发会将它放大 N 倍
          </div>
        </div>
      </div>
    );
  }

  // step 6 — overview
  if (step === 6) {
    return (
      <div className="tq-stage">
        <div className="tq-overview-wrap">
          <div className="tq-overview-title">8 类单任务质量问题全景</div>
          <div className="tq-overview-grid">
            {OVERVIEW_ITEMS.map((item) => (
              <div key={item.label} className={`tq-overview-chip ${item.covered ? "tq-overview-chip--covered" : ""}`}>
                {item.label}
              </div>
            ))}
          </div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 26, color: "var(--text-mute)" }}>
            先把这些搞清楚，才有资格谈并发
          </div>
        </div>
      </div>
    );
  }

  return null;
}
