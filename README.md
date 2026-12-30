# SabiFit — studio demo

A front-end demo of a studio tool for a fashion designer, built as a portfolio piece.

**This is a concept, not a running system.** There is no database, no payment processing and no
authentication. The studio, its clients, measurements, orders and every naira figure are invented.

## What it demonstrates

| Screen | What it shows |
| --- | --- |
| Today | What the workshop has to finish, and what the studio is owed |
| Clients | The measurement book — where the records live and why they matter |
| Orders | Six stages with a tracker per garment, and the note the next person needs |
| Invoice | Generated from the order, with the balance shown separately from the total |
| Cloth | A working yardage calculator — the one part of the demo that computes |
| About | What the demo is and deliberately is not |

## Stack

Next.js 16 with `output: "export"` — fully static, no runtime. React 19, TypeScript, hand-written CSS
with an editorial serif display face on cream. Deployed to GitHub Pages.

## Develop

```bash
npm install
npm run dev
npm run build   # writes a static site to out/
```

**`basePath` must match the repository name the site is deployed under.** A mismatch returns HTTP 200
with no stylesheet — the page renders as raw HTML. `scripts/check-demos.sh` in the portfolio repo
catches this.

## Conventions

- **Counts are derived, never typed.** `src/data/demo.ts` computes every figure from the order array, so
  the KPI cards, the summary sentence and the tables cannot disagree.
- **Due dates are computed against the demo date.** Tue 29 Dec 2026 plus the stated offset.
- **The calculator actually computes.** Everything else in the demo is static; the yardage calculation
  is real arithmetic, and it explains each step rather than showing only the answer.
