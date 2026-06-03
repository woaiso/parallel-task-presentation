import "./SingleTaskFoundation.css";

interface Props { step: number; }

const COURSES = [
  { num: "课题 01", title: "Skill 实战", ability: "AI 按规范做事", tag: "规范化", tagClass: "sf-course-tag--base", cardClass: "sf-course-card--dim" },
  { num: "课题 02", title: "Skill + MCP", ability: "AI 连接外部能力", tag: "工具化", tagClass: "sf-course-tag--base", cardClass: "sf-course-card--dim" },
  { num: "课题 03", title: "长程任务", ability: "AI 独立完成复杂多步骤", tag: "深度", tagClass: "sf-course-tag--depth", cardClass: "sf-course-card--depth" },
  { num: "课题 04", title: "并发任务", ability: "AI 同时推进多条任务", tag: "广度", tagClass: "sf-course-tag--width", cardClass: "sf-course-card--width" },
];

export default function SingleTaskFoundation({ step }: Props) {
  if (step === 0) {
    return (
      <div className="sf-stage">
        <div className="sf-quote-wrap">
          <div className="sf-eyebrow">四组核心发现</div>
          <div className="sf-quote-text">
            并发放大的是<em>单任务的质量</em>，<br />
            不是弥补它。
          </div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="sf-stage">
        <div className="sf-cascade-wrap">
          <div className="sf-cascade-title">单任务质量差时，并发 × N 得到的是……</div>
          <div className="sf-cascade">
            <div className="sf-cascade-row">
              <div className="sf-cascade-node sf-cascade-node--trigger">单任务质量差</div>
              <div style={{ padding: "0 20px", fontSize: 36, color: "var(--text-faint)" }}>×</div>
              <div className="sf-cascade-node sf-cascade-node--trigger">并发 N 个任务</div>
            </div>
            <div className="sf-cascade-arrow">
              <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
            </div>
            <div className="sf-cascade-row">
              <div className="sf-cascade-node sf-cascade-node--result" style={{ fontSize: 24 }}>
                N 倍错误 &nbsp;+&nbsp; N 倍重试 &nbsp;+&nbsp; N 倍 Token 浪费<br />
                合并冲突 &nbsp;+&nbsp; 级联失败 &nbsp;+&nbsp; 协调开销
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="sf-stage">
        <div className="sf-good-wrap">
          <div className="sf-cascade-title" style={{ color: "var(--accent)" }}>反过来——</div>
          <div className="sf-path">
            <div className="sf-path-row">
              <div className="sf-path-node sf-path-node--good">单任务质量稳定、可预期</div>
            </div>
            <div className="sf-path-arrow">
              <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
            </div>
            <div className="sf-path-row">
              <div className="sf-path-node sf-path-node--good">并发才真正带来吞吐收益</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="sf-stage">
        <div className="sf-coursemap">
          <div className="sf-coursemap-title">少先队课题递进关系</div>
          <div className="sf-courses">
            {COURSES.map((c) => (
              <div key={c.num} className={`sf-course-card ${c.cardClass}`}>
                <div className="sf-course-num">{c.num}</div>
                <div className="sf-course-title">{c.title}</div>
                <div className="sf-course-ability">{c.ability}</div>
                <div className={`sf-course-tag ${c.tagClass}`}>{c.tag}</div>
              </div>
            ))}
          </div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: 22, color: "var(--text-mute)", textAlign: "center" }}>
            课题 3 解决<strong style={{ color: "var(--accent)" }}>深度</strong>，课题 4 解决<strong style={{ color: "var(--accent)" }}>广度</strong>，共用同一底座：单任务质量
          </div>
        </div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="sf-stage">
        <div className="sf-warning-wrap">
          <div className="sf-warning-icon">
            <svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div className="sf-warning-text">
            跳过单任务质量<em>直接上并发</em>，<br />
            是大多数团队演示成功后<br />
            生产翻车的根本原因。
          </div>
        </div>
      </div>
    );
  }

  return null;
}
