import { counts, orders } from "@/data/demo";
import { Badge, Card, PageHead, StageTracker } from "@/components/ui";

export const metadata = { title: "Orders" };

export default function Orders() {
  const byStage = ["Measured", "Cut", "Stitching", "Fitting", "Ready", "Delivered"];

  return (
    <>
      <PageHead
        kicker="Workshop"
        title="Orders"
        lede="Six stages, one tracker per garment. A fitting is not a guess about whether the sewing is nearly done — it is a state the order has actually reached."
      />

      <div className="grid g-4">
        {byStage.slice(0, 4).map((s) => {
          const n = orders.filter((o) => o.stage === s).length;
          return (
            <div className="card kpi" key={s}>
              <div className="kpi-label">{s}</div>
              <div className="kpi-value num">{n}</div>
              <div className="kpi-delta">{n === 1 ? "garment at this stage" : "garments at this stage"}</div>
            </div>
          );
        })}
      </div>

      <Card title={`All orders · ${counts.orders}`} pad={false}>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Client</th>
                <th>Garment</th>
                <th>Stage</th>
                <th>Due</th>
                <th>Balance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.id}</strong>
                  </td>
                  <td>{o.client}</td>
                  <td className="muted">{o.garment}</td>
                  <td>
                    <div className="inline" style={{ gap: 10 }}>
                      <StageTracker stage={o.stage} />
                      <span style={{ fontSize: 11.5 }}>{o.stage}</span>
                    </div>
                  </td>
                  <td className="num" style={{ whiteSpace: "nowrap" }}>
                    {o.due}
                  </td>
                  <td className="num">
                    {o.paid ? <span className="muted">—</span> : o.balance}
                  </td>
                  <td>
                    {o.paid ? (
                      <Badge tone="good">Paid</Badge>
                    ) : (
                      <Badge tone="warn">Deposit</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="two-col section-gap">
        <Card title="The stages mean something">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            Measured → cut → stitching → fitting → ready → delivered. The order only reaches{" "}
            <strong>ready</strong> when it has been through a fitting, and it only reaches{" "}
            <strong>delivered</strong> when it has been collected. Nothing is marked complete because
            someone remembered to update it — the stage is the record of work that happened.
          </p>
        </Card>
        <Card title="The note column is the workshop">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            Every order carries the thing the next person needs to know: the lace needs trimming at the
            shoulder, the client approved the change on WhatsApp, the sleeves need two centimetres off.
            Without that, each handover is a conversation and something is always mislaid.
          </p>
        </Card>
      </div>

      <Card title="Order notes" className="section-gap">
        {orders.slice(0, 4).map((o) => (
          <div className="row" key={o.id}>
            <div className="row-main">
              <div className="row-title">
                {o.id} · {o.client}
              </div>
              <div className="row-sub">{o.note}</div>
            </div>
            <Badge tone={o.tone}>{o.stage}</Badge>
          </div>
        ))}
      </Card>
    </>
  );
}
