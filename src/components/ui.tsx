import type { Tone } from "@/data/demo";

export function Badge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

const STAGES = ["Measured", "Cut", "Stitching", "Fitting", "Ready", "Delivered"] as const;

/** A six-step tracker showing where a garment is in the workshop. */
export function StageTracker({ stage }: { stage: string }) {
  const index = STAGES.indexOf(stage as (typeof STAGES)[number]);
  return (
    <div className="stages" role="img" aria-label={`Stage: ${stage}`}>
      {STAGES.map((s, i) => (
        <span key={s}>
          {i > 0 && <span className="stage-line" />}
          <span
            className={`stage-dot${i < index ? " done" : i === index ? " now" : ""}`}
            title={s}
          />
        </span>
      ))}
    </div>
  );
}

export function PageHead({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="page-head">
      <div className="page-kicker">{kicker}</div>
      <h1 className="page-title">{title}</h1>
      {lede && <p className="page-lede">{lede}</p>}
    </div>
  );
}

export function Card({
  title,
  action,
  children,
  pad = true,
  className = "",
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  pad?: boolean;
  className?: string;
}) {
  return (
    <section className={`card${className ? ` ${className}` : ""}`}>
      {title && (
        <div className="card-head">
          <div className="card-title">{title}</div>
          {action}
        </div>
      )}
      <div className={pad ? "card-body" : ""}>{children}</div>
    </section>
  );
}
