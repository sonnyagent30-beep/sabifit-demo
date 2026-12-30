import Link from "next/link";
import { counts, invoice, orders } from "@/data/demo";
import { Badge, Card, PageHead, StageTracker } from "@/components/ui";

export const metadata = { title: "Today" };

export default function Today() {
  // Sorted by what the workshop has to finish first.
  const workshop = [...orders]
    .filter((o) => o.stage !== "Delivered")
    .sort((a, b) => a.dueInDays - b.dueInDays);

  const kpis = [
    { label: "In the workshop", value: String(counts.open), delta: `${counts.dueSoon} due within the week` },
    { label: "Overdue", value: String(counts.overdue), delta: counts.overdue ? "chase the client" : "none" },
    { label: "Outstanding", value: String(counts.unpaid), delta: "invoices not settled" },
    { label: "Clients", value: String(counts.clients), delta: "on the books" },
  ];

  return (
    <>
      <PageHead
        kicker="Tuesday 29 December"
        title="Good morning, Ifeoma"
        lede={`${counts.open} orders in the workshop, ${counts.dueSoon} of them due within the week. ${counts.unpaid} are awaiting payment, and ${counts.overdue === 0 ? "nothing is past its date" : `${counts.overdue} ${counts.overdue === 1 ? "order is" : "orders are"} past due`}.`}
      />

      <div className="grid g-4">
        {kpis.map((k) => (
          <div className="card kpi" key={k.label}>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-value num">{k.value}</div>
            <div className="kpi-delta">{k.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid split section-gap">
        <Card
          title="In the workshop"
          action={
            <Link href="/orders" className="card-link">
              All orders →
            </Link>
          }
          pad={false}
        >
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Client</th>
                <th>Stage</th>
                <th>Due</th>
              </tr>
            </thead>
            <tbody>
              {workshop.map((o) => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.id}</strong>
                    <div className="mono">{o.garment}</div>
                  </td>
                  <td>{o.client}</td>
                  <td>
                    <div className="inline" style={{ gap: 10 }}>
                      <StageTracker stage={o.stage} />
                      <span style={{ fontSize: 11.5 }}>{o.stage}</span>
                    </div>
                  </td>
                  <td className="num" style={{ whiteSpace: "nowrap" }}>
                    {o.dueInDays < 0 ? (
                      <span style={{ color: "var(--bad)" }}>{Math.abs(o.dueInDays)}d overdue</span>
                    ) : o.dueInDays === 0 ? (
                      <span style={{ color: "var(--warn)" }}>today</span>
                    ) : (
                      `${o.dueInDays}d · ${o.due}`
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="stack">
          <Card
            title="Outstanding balance"
            action={
              <Link href="/invoice" className="card-link">
                Invoice →
              </Link>
            }
          >
            <div className="kpi-value num" style={{ marginTop: 0 }}>
              ₦{counts.outstanding.toLocaleString()}
            </div>
            <div className="kpi-delta" style={{ marginBottom: 12 }}>
              across {counts.unpaid} orders
            </div>
            <div className="note">
              <strong>Next to collect.</strong> {invoice.client} owes the balance on {invoice.id} —{" "}
              {invoice.balance}, due {invoice.due}. The payment link goes out with the invoice, so the
              chasing is one message rather than three.
            </div>
          </Card>

          <Card title="Due first">
            {workshop.slice(0, 3).map((o) => (
              <div className="row" key={o.id}>
                <div className="row-main">
                  <div className="row-title">{o.client}</div>
                  <div className="row-sub">{o.garment}</div>
                </div>
                <Badge tone={o.dueInDays < 0 ? "bad" : o.dueInDays <= 3 ? "warn" : "neutral"}>
                  {o.dueInDays < 0 ? "overdue" : o.dueInDays === 0 ? "today" : `${o.dueInDays}d`}
                </Badge>
              </div>
            ))}
          </Card>
        </div>
      </div>

      <div className="proto-callout section-gap">
        <strong>What you are looking at.</strong> This is a front-end demo of SabiFit — a design
        concept, not a live studio. Lace &amp; Loom, its clients, measurements, orders and figures are
        invented. No button here records or charges anything.
      </div>
    </>
  );
}
