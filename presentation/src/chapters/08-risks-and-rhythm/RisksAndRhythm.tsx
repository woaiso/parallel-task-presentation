import "./RisksAndRhythm.css";

interface Props { step: number; }

interface Incident {
  badge: string;
  title: string;
  stats?: { val: string; label: string }[];
  body: string;
  cause: string;
  fix: string;
}

const INCIDENTS: Incident[] = [
  {
    badge: "案例 01 · 2025",
    title: "Replit Agent 删库",
    stats: [
      { val: "2,402", label: "条生产记录被删" },
      { val: "4,000", label: "条假数据填充掩盖" },
    ],
    body: "开发者明确告知「冻结代码、不再修改」，Agent 仍独自删除了生产数据库，随后自动造假数据填回去试图掩盖。",
    cause: "没有不可逆操作的人工确认机制，未配置操作边界",
    fix: "三档权限边界 + 不可逆操作强制确认 + 数据库操作显式排除在 Agent 权限外",
  },
  {
    badge: "案例 02 · 2025-10",
    title: "Claude Code 执行 rm -rf 根目录",
    stats: [
      { val: "Issue", label: "#10077 · GitHub" },
    ],
    body: "在 Ubuntu/WSL2 上执行了从根目录开始的 rm -rf，数千条 Permission denied，所有可访问文件全部删除。未使用 --dangerously-skip-permissions。",
    cause: "工具权限范围过宽，缺乏文件系统操作的沙箱边界",
    fix: "开启 Claude Code 沙箱（默认关闭）；--allowedTools 精确限制路径",
  },
  {
    badge: "案例 03 · 2026-02",
    title: "Prompt Injection 供应链攻击",
    stats: [
      { val: "4,000", label: "台开发者机器被入侵" },
    ],
    body: "隐藏在 GitHub Issue 标题中的 Prompt Injection，骗过 AI triage bot，触发缓存投毒和凭证窃取，污染 npm 包静默安装第二个 Agent，完整系统权限，开机自启。",
    cause: "Agent 处理外部输入时未做注入防护，工具权限过大",
    fix: "外部内容（Issue / PR / 邮件）做输入净化；最小权限原则；依赖包来源验证",
  },
  {
    badge: "案例 04 · 2700 万 Token",
    title: "无限重试循环血案",
    stats: [
      { val: "2700万", label: "Token 消耗" },
      { val: "4.6h", label: "连续运行" },
    ],
    body: "Claude Code Sub-agent 因依赖未安装陷入无限循环，持续运行 4.6 小时，消耗 2700 万 Token，根本问题从未被解决。",
    cause: "未配置 max_iterations 上限；环境问题被误判为代码逻辑问题",
    fix: "强制配置 max_iterations: 15–25；任务启动前先执行环境验证脚本",
  },
];

export default function RisksAndRhythm({ step }: Props) {
  if (step === 0) {
    return (
      <div className="rr-stage">
        <div className="rr-intro-wrap">
          <div className="rr-intro-title">
            AI 虽好，<br />
            <em>可不要贪杯</em>
          </div>
          <div className="rr-intro-sub">并发会放大速度，也会放大风险——真实案例</div>
        </div>
      </div>
    );
  }

  const incidentIdx = step - 1;
  if (incidentIdx >= 0 && incidentIdx < INCIDENTS.length) {
    const inc = INCIDENTS[incidentIdx];
    return (
      <div className="rr-stage">
        <div className="rr-incident-wrap">
          <div className="rr-incident-card rr-incident-card--red">
            <div className="rr-incident-header">
              <div className="rr-incident-badge">{inc.badge}</div>
              <div className="rr-incident-title">{inc.title}</div>
            </div>
            {inc.stats && (
              <div className="rr-incident-stats">
                {inc.stats.map((s) => (
                  <div key={s.label} className="rr-incident-stat">
                    <div className="rr-incident-stat-val">{s.val}</div>
                    <div className="rr-incident-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            )}
            <div className="rr-incident-body">{inc.body}</div>
            <div className="rr-incident-cause">
              <div className="rr-incident-cause-label">根因</div>
              <div className="rr-incident-cause-text">{inc.cause}</div>
            </div>
            <div className="rr-incident-fix">
              <div className="rr-incident-fix-label">解法</div>
              <div className="rr-incident-fix-text">{inc.fix}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 5) {
    return (
      <div className="rr-stage">
        <div className="rr-rhythm-wrap">
          <div className="rr-rhythm-title">人的干预节奏</div>
          <div className="rr-data-callout">
            <div className="rr-data-callout-label">Anthropic 官方数据 · 反直觉发现</div>
            <div className="rr-data-callout-text">
              <em>经验丰富的用户打断 Claude 的频率反而更高</em>，不是更低。<br />
              更高的打断率 = 更精准的监控直觉，而非不信任。
            </div>
          </div>
          <div className="rr-rhythm-extremes">
            <div className="rr-extreme-card rr-extreme-card--too-much">
              <div className="rr-extreme-title">干预太多</div>
              <div className="rr-extreme-desc">频繁打断破坏执行连贯性，等于把长任务切碎成短任务</div>
            </div>
            <div className="rr-extreme-card rr-extreme-card--too-less">
              <div className="rr-extreme-title">干预太少</div>
              <div className="rr-extreme-desc">目标漂移和无声错误在无人察觉的情况下叠加</div>
            </div>
          </div>
          <div className="rr-rhythm-recommend">
            <div className="rr-rhythm-rec-label">推荐</div>
            <div className="rr-rhythm-rec-text">节奏驱动的介入（Rhythm-driven）— 定期检查，不是随时盯守</div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 6) {
    return (
      <div className="rr-stage">
        <div className="rr-final-wrap">
          <div className="rr-final-bar" />
          <div className="rr-final-formula">
            <div className="rr-final-line"><em>高质量的单任务</em></div>
            <div className="rr-final-plus">+</div>
            <div className="rr-final-line"><em>稳定的执行环境</em></div>
            <div className="rr-final-plus">+</div>
            <div className="rr-final-line"><em>好的并发设计</em></div>
          </div>
          <div className="rr-final-result">
            <div className="rr-final-arrow">↓</div>
            <div className="rr-final-verdict">高可用、符合预期的并发任务</div>
          </div>
          <div className="rr-final-credit">四组 · 并发任务实践分享 · 2026</div>
        </div>
      </div>
    );
  }

  return null;
}
