import "./HowToParallel.css";

interface Props { step: number; }

const TIERS = [
  { label: "Level 01", name: "本地 Git Worktree", tool: "git worktree", desc: "个人 / 小团队快速落地，每任务一个独立目录和 Agent" },
  { label: "Level 02", name: "主 Agent + 子 Agent", tool: "subagent", desc: "调研、review、排障、生成测试，子 Agent 只回传结论" },
  { label: "Level 03", name: "云端 Agent 队列", tool: "Cloud / CI", desc: "团队级生产使用，需要完整的编排、隔离、审计能力" },
];

const CAPS = [
  { title: "并发上限", desc: "普通任务 5 个，关键仓库 2 个" },
  { title: "资源隔离", desc: "独立目录 / 端口 / 数据库 schema" },
  { title: "密钥治理", desc: "只发测试 token，限定权限和过期时间" },
  { title: "日志审计", desc: "保存 prompt、命令、diff、测试结果" },
  { title: "自动取消", desc: "任务过期或主分支变化太大时终止" },
  { title: "结果去重", desc: "避免多个 Agent 产出重复 PR" },
];

const CONCURRENCY = [
  { scenario: "代码开发任务", val: "2–4", note: "合并 Review 开销随 Agent 数增长" },
  { scenario: "I/O 密集型子任务", val: "4–6", note: "实测收益递减点" },
  { scenario: "大型代码库探索（只读）", val: "4–6", note: "无合并风险，可适当提高" },
];

const MERGES = [
  { name: "单 PR 合流（默认推荐）", desc: "每个 Agent 一个 PR，人工逐个 review，最安全" },
  { name: "汇总 PR", desc: "多个 patch 由主 Agent 整理成一个 PR" },
  { name: "竞品式合流", desc: "选最小、测试最好、风险最低的方案" },
  { name: "分阶段合流", desc: "先合接口 / 测试，再合实现，再合文档" },
];

export default function HowToParallel({ step }: Props) {
  if (step === 0) {
    return (
      <div className="hp-stage">
        <div className="hp-tiers-wrap">
          <div className="hp-tiers-title">三种落地方案，按复杂度递进</div>
          <div className="hp-tiers">
            {TIERS.map((t) => (
              <div key={t.name} className="hp-tier-card">
                <div className="hp-tier-label">{t.label}</div>
                <div className="hp-tier-name">{t.name}</div>
                <div className="hp-tier-tool">{t.tool}</div>
                <div className="hp-tier-desc">{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="hp-stage">
        <div className="hp-worktree-wrap">
          <div className="hp-step-title"><span>Level 01</span> · 本地 Git Worktree</div>
          <div className="hp-tree">
            <div className="hp-tree-line"><span className="hl">git worktree add</span> ../repo-task-a -b <span className="hl">task/issue-001</span> origin/main</div>
            <div className="hp-tree-line"><span className="hl">git worktree add</span> ../repo-task-b -b <span className="hl">task/issue-002</span> origin/main</div>
            <div className="hp-tree-line"><span className="hl">git worktree add</span> ../repo-task-c -b <span className="hl">task/issue-003</span> origin/main</div>
            <div className="hp-tree-line dim"># 每个目录启动一个 Agent，互不干扰</div>
          </div>
          <div className="hp-prompt-card">
            <div className="hp-prompt-head">每个任务的 Prompt 必须包含</div>
            <div className="hp-prompt-fields">
              {["目标", "范围", "禁止修改", "验收命令", "期望产物", "风险关注"].map(f => (
                <div key={f} className="hp-prompt-field">{f}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="hp-stage">
        <div className="hp-orch-wrap">
          <div className="hp-step-title" style={{ animation: "hp-rise 600ms both" }}>
            <span>Level 02</span> · 主 Agent + 子 Agent
          </div>
          <div className="hp-flow-row">
            <div className="hp-flow-node hp-flow-node--main">主 Agent<br /><span style={{ fontSize: 20, fontWeight: 500 }}>拆任务 · 汇总冲突</span></div>
            <div className="hp-flow-arrow">→</div>
            <div className="hp-flow-node hp-flow-node--sub">子 Agent A<br /><span style={{ fontSize: 20 }}>独立上下文执行</span></div>
            <div className="hp-flow-arrow">/</div>
            <div className="hp-flow-node hp-flow-node--sub">子 Agent B<br /><span style={{ fontSize: 20 }}>独立上下文执行</span></div>
          </div>
          <div className="hp-flow-row" style={{ animation: "hp-rise 500ms 200ms both" }}>
            <div style={{ flex: 1 }} />
            <div className="hp-flow-arrow">↓</div>
            <div className="hp-flow-node hp-flow-node--result" style={{ flex: 2 }}>
              只回传：结论 / patch / 测试结果 / 风险<br />不污染主上下文
            </div>
            <div style={{ flex: 0.5 }} />
          </div>
          <div className="hp-roles-row">
            <div className="hp-role-chip hp-role-chip--read">Reviewer · 只读权限</div>
            <div className="hp-role-chip hp-role-chip--write">Implementer · 可写权限</div>
            <div className="hp-role-chip hp-role-chip--test">Tester · 独立验证</div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="hp-stage">
        <div className="hp-queue-wrap">
          <div className="hp-queue-title"><span>Level 03</span> · 云端 Agent 队列</div>
          <div className="hp-capabilities">
            {CAPS.map((c) => (
              <div key={c.title} className="hp-cap-card">
                <div className="hp-cap-title">{c.title}</div>
                <div className="hp-cap-desc">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="hp-stage">
        <div className="hp-nums-wrap">
          <div className="hp-nums-title">最优并发度参考</div>
          <div className="hp-nums-rows">
            {CONCURRENCY.map((r) => (
              <div key={r.scenario} className="hp-num-row">
                <div className="hp-num-scenario">{r.scenario}</div>
                <div className="hp-num-val">{r.val}</div>
                <div className="hp-num-note">{r.note}</div>
              </div>
            ))}
          </div>
          <div className="hp-experiment-card">
            <div className="hp-exp-badge">实测 · 范喆</div>
            <div className="hp-exp-text">
              3 个子 Agent 并行探测 Schema：<strong>51s</strong> 完成，串行预估 <strong>105s</strong>，加速比 <strong>≈ 2×</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 5) {
    return (
      <div className="hp-stage">
        <div className="hp-merge-wrap">
          <div className="hp-merge-title">合流策略</div>
          {MERGES.map((m, i) => (
            <div key={m.name} className="hp-merge-row" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="hp-merge-num">0{i + 1}</div>
              <div>
                <div className="hp-merge-name">{m.name}</div>
                <div className="hp-merge-desc">{m.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
