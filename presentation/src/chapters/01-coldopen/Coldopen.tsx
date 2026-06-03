import { useEffect, useRef, useState } from "react";
import "./Coldopen.css";

interface Props { step: number; }

/* Animated counter: counts from 0 up to `target` over `duration` ms */
function Counter({ target, duration = 1200, suffix = "" }: { target: number; duration?: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(ease * target));
      if (t < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, duration]);

  return <span className="co-counter">{val.toLocaleString()}{suffix}</span>;
}

const ROADMAP_NODES = [
  { label: "为什么\n并发" },
  { label: "单任务\n质量" },
  { label: "执行\n环境" },
  { label: "何时\n并发" },
  { label: "怎么\n落地" },
  { label: "风险\n案例" },
];

export default function Coldopen({ step }: Props) {
  // step 0 — big question
  if (step === 0) {
    return (
      <div className="co-stage">
        <div className="co-question-wrap">
          <div className="co-question">
            多开几个 Agent，速度就翻倍了<span className="co-question-mark">？</span>
          </div>
          <div className="co-sub">— 四组并发任务实践分享</div>
        </div>
      </div>
    );
  }

  // step 1 — contrast: 2x good vs 2700万 wasted
  if (step === 1) {
    return (
      <div className="co-stage">
        <div className="co-contrast">
          <div className="co-card co-card--good">
            <div className="co-card-badge">✓ 理想情况</div>
            <div className="co-card-num"><Counter target={2} duration={600} suffix="×" /></div>
            <div className="co-card-label">加速比<br />并行 3 个 Agent，51s 完成<br />串行预估需要 105s</div>
            <div className="co-card-detail">范喆 · text-to-sql · schema 探查实验</div>
          </div>
          <div className="co-card co-card--bad">
            <div className="co-card-badge">✗ 真实案例</div>
            <div className="co-card-num"><Counter target={2700} duration={1000} suffix="万" /></div>
            <div className="co-card-label">Token 浪费<br />连续运行 4.6 小时<br />根本问题从未被解决</div>
            <div className="co-card-detail">Claude Code Sub-agent · 无限重试循环 · 依赖未安装</div>
          </div>
        </div>
      </div>
    );
  }

  // step 2 — core quote
  if (step === 2) {
    return (
      <div className="co-stage">
        <div className="co-quote-wrap">
          <div className="co-quote-bar" />
          <div className="co-quote-text">
            并发放大的是<em>单任务的质量</em>，<br />不是弥补它。
          </div>
          <div className="co-quote-source">— 四组核心发现 · 整个研究框架的起点</div>
        </div>
      </div>
    );
  }

  // step 3 — team intro
  if (step === 3) {
    const members = ["郭繁华", "张哲祺", "郁文荣", "晚进军", "王健", "刘浩", "范喆", "范小霞"];
    return (
      <div className="co-stage">
        <div className="co-team-wrap">
          <div className="co-team-title">8 位成员 · 8 种真实实践</div>
          <div className="co-team-grid">
            {members.map((name) => (
              <div key={name} className="co-member">{name}</div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // step 4 — roadmap
  if (step === 4) {
    return (
      <div className="co-stage">
        <div className="co-roadmap-wrap">
          <div className="co-roadmap-title">今天要走的路</div>
          <div className="co-roadmap">
            {ROADMAP_NODES.map((node, i) => (
              <>
                <div
                  key={node.label}
                  className="co-node"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <div className="co-node-dot co-node-dot--active">{i + 1}</div>
                  <div className="co-node-label co-node-label--active">
                    {node.label.split("\n").map((line, j) => (
                      <span key={j}>{line}<br /></span>
                    ))}
                  </div>
                </div>
                {i < ROADMAP_NODES.length - 1 && (
                  <div
                    key={`conn-${i}`}
                    className="co-connector"
                    style={{ animationDelay: `${i * 80 + 200}ms` }}
                  />
                )}
              </>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
