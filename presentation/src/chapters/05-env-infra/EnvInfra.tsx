import "./EnvInfra.css";

interface Props { step: number; }

const ENV_PROBLEMS = [
  { type: "依赖未安装", symptom: "Cannot find module 'xxx'", reaction: "反复修改 import 语句" },
  { type: "环境变量缺失", symptom: "运行时 undefined 报错", reaction: "认为是逻辑 Bug，不断改代码" },
  { type: "测试偶发失败", symptom: "间歇性失败", reaction: "每次失败都当新 Bug 调查" },
  { type: "本地 vs CI 不一致", symptom: "本地通过，CI 失败", reaction: "无限重试，两边消耗叠加" },
  { type: "运行时版本不匹配", symptom: "底层 API 差异报错", reaction: "修错方向" },
  { type: "测试基线不干净", symptom: "改动前测试已红", reaction: "把已有问题当自己造成的修" },
];

const FLOW_NODES = [
  { text: "环境问题（依赖未装 / ENV 缺失 / 版本不匹配）", cls: "ei-flow-node--trigger" },
  { text: "测试持续失败", cls: "ei-flow-node--action" },
  { text: "Agent 误判为代码逻辑问题 → 不断修改代码", cls: "ei-flow-node--action" },
  { text: "每次重试：上下文更大 · Token 更多", cls: "ei-flow-node--action" },
  { text: "根本问题从未被解决，资源爆炸式消耗", cls: "ei-flow-node--result" },
];

const ArrowDown = () => (
  <div className="ei-flow-arrow">
    <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
  </div>
);

export default function EnvInfra({ step }: Props) {
  if (step === 0) {
    return (
      <div className="ei-stage">
        <div className="ei-intro-wrap">
          <div className="ei-section-title">执行环境是第二层地基</div>
          <div className="ei-section-sub">环境不稳定，所有重试都是在错误方向上浪费资源</div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="ei-stage">
        <div className="ei-cascade-wrap">
          <div className="ei-cascade-title">环境配置缺陷的连锁反应</div>
          <div className="ei-flow">
            {FLOW_NODES.map((node, i) => (
              <div key={node.text} className="ei-flow-step">
                <div className={`ei-flow-node ${node.cls}`}>{node.text}</div>
                {i < FLOW_NODES.length - 1 && <ArrowDown />}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="ei-stage">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: "100%", maxWidth: 1100 }}>
          <div style={{ fontFamily: "var(--font-display-cn)", fontSize: 44, fontWeight: 700, color: "var(--text-mute)", animation: "ei-rise 500ms both" }}>
            6 类最常见的编码环境问题
          </div>
          <div className="ei-problems-wrap" style={{ padding: 0 }}>
            {ENV_PROBLEMS.map((row) => (
              <div key={row.type} className="ei-problem-row">
                <div className="ei-problem-type">{row.type}</div>
                <div className="ei-problem-symptom">{row.symptom}</div>
                <div className="ei-problem-reaction">→ {row.reaction}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="ei-stage">
        <div className="ei-gate-wrap">
          <div className="ei-gate-title">环境验证前置门禁</div>
          {[
            { num: "01", cmd: "npm install && npm run build", comment: "# 确认编译通过" },
            { num: "02", cmd: "npm test -- --passWithNoTests", comment: "# 基线测试：修改前保证是绿的" },
            { num: "03", cmd: "[ -f .env ] || cp .env.example .env", comment: "# 关键环境变量检查" },
          ].map((item) => (
            <div key={item.num} className="ei-gate-card">
              <div className="ei-gate-step-num">{item.num}</div>
              <div>
                <div className="ei-gate-cmd">{item.cmd}</div>
                <div className="ei-gate-comment">{item.comment}</div>
              </div>
            </div>
          ))}
          <div style={{ fontFamily: "var(--font-body)", fontSize: 24, color: "var(--text-mute)", animation: "ei-rise 500ms 350ms both", textAlign: "center" }}>
            写入 CLAUDE.md 或任务 Prompt，要求 Agent 每次启动前首先执行
          </div>
        </div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="ei-stage">
        <div className="ei-tools-wrap">
          <div className="ei-tools-title">云端标准环境工具推荐</div>
          <div className="ei-tools-rows">
            <div className="ei-tools-row">
              <div className="ei-tools-scenario">个人 / 小团队</div>
              <div className="ei-tools-list">VS Code DevContainer（本地 Docker）</div>
              <div className="ei-tools-stat">低门槛</div>
            </div>
            <div className="ei-tools-row">
              <div className="ei-tools-scenario">团队统一环境</div>
              <div className="ei-tools-list">GitHub Codespaces / Qoder</div>
              <div className="ei-tools-stat">配置即代码</div>
            </div>
            <div className="ei-tools-row">
              <div className="ei-tools-scenario">Agent 并发执行</div>
              <div className="ei-tools-list">
                <span className="ei-tools-highlight">E2B</span>（microVM）&nbsp;/&nbsp; Daytona
              </div>
              <div className="ei-tools-stat ei-tools-highlight">100 并发 · &lt;90ms</div>
            </div>
          </div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 24, color: "var(--text-mute)", animation: "ei-rise 500ms 400ms both", textAlign: "center" }}>
            沙箱自动销毁 · 干净起点 · 安全隔离 · 多 Agent 互不干扰
            <br />
            <span style={{ color: "#a86020", fontWeight: 600, fontSize: 22 }}>
              ⚠️ Claude Code 沙箱默认关闭，团队部署需主动开启
            </span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
