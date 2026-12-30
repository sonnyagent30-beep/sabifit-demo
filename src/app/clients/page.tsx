import { clients, measurementFields } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Clients" };

export default function Clients() {
  const track = clients[0];

  return (
    <>
      <PageHead
        kicker="Record book"
        title="Clients"
        lede="Every client, their measurements and their history in one place. The measurement book is the thing a tailoring business actually runs on — and the thing most often written in pencil and lost."
      />

      <div className="grid split">
        <Card title="Client record" pad={false}>
          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>Orders</th>
                <th>Since</th>
                <th>Last visit</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c.name}>
                  <td>
                    <strong>{c.name}</strong>
                    <div className="mono">{c.phone}</div>
                  </td>
                  <td className="num">{c.orders}</td>
                  <td className="muted">{c.since}</td>
                  <td className="muted">{c.last}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="stack">
          <Card title={`Measurements · ${track.name}`}>
            <div className="mono" style={{ marginBottom: 12 }}>
              Taken 27 Dec 2026 · this is a record, not a live form
            </div>
            <div className="two-col" style={{ gap: 8 }}>
              {measurementFields.map((f) => (
                <div key={f} className="row" style={{ padding: "7px 0" }}>
                  <span className="row-sub" style={{ marginTop: 0 }}>
                    {f}
                  </span>
                  <span className="num" style={{ fontSize: 12, color: "var(--ink)" }}>
                    —
                  </span>
                </div>
              ))}
            </div>
            <div className="note" style={{ marginTop: 12 }}>
              <strong>Dashes are deliberate.</strong> This demo does not invent body measurements for a
              fictional person; it shows where they live and how the form is structured. In the real
              product these are filled in once and reused on every future order.
            </div>
          </Card>

          <Card title="Why the record matters">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              {track.note} Beyond the fit, a stored measurement is what makes a second order take half
              the time — and it is what lets a client who lives abroad order again without posting
              anything.
            </p>
          </Card>
        </div>
      </div>

      <div className="two-col section-gap">
        <Card title="Remote measurements">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            A client who cannot come to the studio fills in a shareable form instead. The measurements
            arrive already structured — the slowest part of a remote order is the back-and-forth to get
            them right, and this removes it. The diagram of where to measure ships with the form, so a
            client taking their own waist does not guess.
          </p>
          <Badge tone="info">In the product concept</Badge>
        </Card>
        <Card title="History">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            Every past order sits on the client record with its measurements, fabric and invoice. Seven
            orders for a long-standing client is the difference between starting from nothing and
            starting from &ldquo;same as last time, but a size down&rdquo;.
          </p>
        </Card>
      </div>

      <div className="proto-callout section-gap">
        <strong>Note.</strong> Names and order counts are invented; no real measurements appear anywhere
        in this demo.
      </div>
    </>
  );
}
