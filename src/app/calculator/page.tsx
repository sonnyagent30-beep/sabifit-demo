"use client";

import { useMemo, useState } from "react";
import { clothTypes, garments } from "@/data/demo";
import { Card, PageHead } from "@/components/ui";

const REFERENCE_WIDTH = 150; // cm — the width the base yardages assume
const ALLOWANCE = 0.1; // 10% for shrinkage, matching and mistakes

export default function Calculator() {
  const [clothIdx, setClothIdx] = useState(0);
  const [garmentIdx, setGarmentIdx] = useState(0);
  const [pieces, setPieces] = useState("2");

  const cloth = clothTypes[clothIdx];
  const garment = garments[garmentIdx];

  const result = useMemo(() => {
    const n = Math.max(1, Math.min(20, parseInt(pieces, 10) || 1));
    const base = garment.yardsPerPiece * n;
    // Narrower cloth needs more length to yield the same area.
    const widthFactor = REFERENCE_WIDTH / cloth.widthCm;
    const raw = base * widthFactor;
    const yards = Math.ceil(raw * (1 + ALLOWANCE) * 10) / 10;
    return { n, base, widthFactor, raw, yards };
  }, [garment, cloth, pieces]);

  return (
    <>
      <PageHead
        kicker="Cloth"
        title="Yardage calculator"
        lede="How much cloth to buy. The base yardages assume a 150 cm width; narrower cloth needs more length to yield the same area, and everything carries an allowance for shrinkage and matching."
      />

      <div className="grid split">
        <Card title="Calculate">
          <div className="two-col" style={{ gap: 14 }}>
            <label className="field">
              <span className="field-label">Cloth</span>
              <select value={clothIdx} onChange={(e) => setClothIdx(Number(e.target.value))}>
                {clothTypes.map((c, i) => (
                  <option key={c.name} value={i}>
                    {c.name} · {c.widthCm} cm
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span className="field-label">Garment</span>
              <select value={garmentIdx} onChange={(e) => setGarmentIdx(Number(e.target.value))}>
                {garments.map((g, i) => (
                  <option key={g.name} value={i}>
                    {g.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="field">
            <span className="field-label">Pieces</span>
            <input
              type="number"
              min={1}
              max={20}
              value={pieces}
              onChange={(e) => setPieces(e.target.value)}
            />
          </label>

          <div className="result">
            <div className="result-value num">{result.yards} yards</div>
            <div className="result-sub">
              {cloth.name} at {cloth.widthCm} cm · {garment.name} × {result.n} · including{" "}
              {Math.round(ALLOWANCE * 100)}% allowance
            </div>
          </div>

          <div className="note" style={{ marginTop: 14 }}>
            <strong>How it gets there.</strong> {garment.name} takes {garment.yardsPerPiece} yards at{" "}
            {REFERENCE_WIDTH} cm per piece, so {result.n} {result.n === 1 ? "piece" : "pieces"} is{" "}
            {result.base} yards. At {cloth.widthCm} cm the width factor is{" "}
            {result.widthFactor.toFixed(2)}×, giving {result.raw.toFixed(1)} yards. Adding the {Math.round(ALLOWANCE * 100)}% allowance gives{" "}{result.raw.toFixed(1)} × {(1 + ALLOWANCE).toFixed(1)} = {(result.raw * (1 + ALLOWANCE)).toFixed(1)}, which rounds up to {result.yards}.
          </div>
        </Card>

        <div className="stack">
          <Card title="The cloth book">
            {clothTypes.map((c, i) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setClothIdx(i)}
                className="row"
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  borderBottom: i === clothTypes.length - 1 ? "none" : "1px solid var(--line-2)",
                  textAlign: "left",
                  cursor: "pointer",
                  padding: "11px 0",
                }}
              >
                <span className="row-main">
                  <span className="row-title">{c.name}</span>
                  <span className="row-sub">{c.note}</span>
                </span>
                <span className="num" style={{ fontSize: 12, color: i === clothIdx ? "var(--brass-deep)" : "var(--text-3)" }}>
                  {c.widthCm} cm
                </span>
              </button>
            ))}
          </Card>

          <Card title="What the calculator is not">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              It does not replace the pattern. A gown with a train, a heavily gathered iro, or a cloth
              with a large patterned repeat will need more than the numbers here say — which is why the
              allowance exists, and why the figure it returns is a buying estimate rather than a
              instruction.
            </p>
          </Card>
        </div>
      </div>

      <div className="proto-callout section-gap">
        <strong>Note.</strong> This calculator actually computes — it is the one part of the demo that
        does something real. The yardages behind it are a reasonable model, not a professional pattern
        table.
      </div>
    </>
  );
}
