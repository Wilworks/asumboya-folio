import { useMemo, useState } from "react";
import { crfFractions, crfGaps } from "@/content/crf-gaps";

const W = 640;
const H = 300;
const M = { l: 56, r: 16, t: 16, b: 44 };
const Y0 = -0.05;
const Y1 = 0.08;

function stats(xs: number[]) {
  const n = xs.length;
  const mean = xs.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
  return { mean, sd, pos: xs.filter((x) => x > 0).length };
}

/** Per-seed paired gaps for the learned CRF, with a slider for how many seeds are counted. */
export function SeedChart() {
  const [n, setN] = useState(3);
  const y = (v: number) => M.t + ((Y1 - v) / (Y1 - Y0)) * (H - M.t - M.b);
  const xw = (W - M.l - M.r) / crfFractions.length;
  const x = (i: number) => M.l + xw * (i + 0.5);

  const rows = useMemo(
    () => crfFractions.map((f) => ({ f, all: crfGaps[String(f)], ...stats(crfGaps[String(f)].slice(0, n)) })),
    [n],
  );
  const positive = rows.filter((r) => r.mean > 0).length;

  return (
    <figure className="seedchart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`CRF minus baseline AUROC by training fraction, first ${n} of 20 seeds`}>
        {[-0.04, -0.02, 0, 0.02, 0.04, 0.06].map((t) => (
          <g key={t}>
            <line x1={M.l} x2={W - M.r} y1={y(t)} y2={y(t)} className={t === 0 ? "zero" : "grid"} />
            <text x={M.l - 8} y={y(t) + 4} textAnchor="end" className="tick">
              {t > 0 ? "+" : ""}
              {t.toFixed(2)}
            </text>
          </g>
        ))}
        {rows.map((r, i) => (
          <g key={r.f}>
            {r.all.map((g, k) => (
              <circle
                key={k}
                cx={x(i) + (((k * 37) % 23) - 11) * 1.6}
                cy={y(g)}
                r={3.2}
                className={k < n ? "seed" : "seed off"}
              />
            ))}
            <line x1={x(i)} x2={x(i)} y1={y(r.mean - r.sd)} y2={y(r.mean + r.sd)} className="sd" />
            <line x1={x(i) - 16} x2={x(i) + 16} y1={y(r.mean)} y2={y(r.mean)} className={r.mean > 0 ? "mean up" : "mean down"} />
            <text x={x(i)} y={H - M.b + 20} textAnchor="middle" className="tick">
              {r.f}%
            </text>
          </g>
        ))}
        <text x={14} y={y(0.015)} className="axis" transform={`rotate(-90 14 ${y(0.015)})`} textAnchor="middle">
          CRF − baseline AUROC
        </text>
        <text x={(W + M.l) / 2} y={H - 6} textAnchor="middle" className="axis">
          training data used
        </text>
      </svg>
      <label className="seedslider">
        Seeds counted: <strong>{n}</strong>
        <input type="range" min={3} max={20} value={n} onChange={(e) => setN(Number(e.target.value))} />
      </label>
      <figcaption>
        Each dot is one seed: the learned CRF&apos;s macro AUROC minus the baseline&apos;s, same split and
        initialisation. The bar is the mean, the line one standard deviation. With the first {n} seeds, the
        mean is above zero at <strong>{positive} of 5</strong> training fractions. Drag to 20 to see what
        the full run showed. These are the June 2026 re-runs; the preprint&apos;s 7-seed numbers came from an
        earlier environment and differ slightly.
      </figcaption>
    </figure>
  );
}
