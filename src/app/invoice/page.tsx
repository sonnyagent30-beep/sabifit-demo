import { invoice } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Invoice" };

export default function Invoice() {
  return (
    <>
      <PageHead
        kicker="Documents"
        title="Invoices"
        lede="An invoice is generated from the order, not retyped. The balance is shown separately from the total, and the payment link travels with the document."
      />

      <div className="grid split">
        <div className="doc">
          <div className="doc-head">
            <div>
              <div className="doc-title">Invoice {invoice.id}</div>
              <div className="doc-meta">
                {invoice.client}
                <br />
                Issued {invoice.issued}
                <br />
                Due {invoice.due}
              </div>
            </div>
            <Badge tone={invoice.tone}>{invoice.status}</Badge>
          </div>

          <table style={{ marginTop: 8 }}>
            <thead>
              <tr>
                <th>Item</th>
                <th style={{ textAlign: "center" }}>Qty</th>
                <th style={{ textAlign: "right" }}>Rate</th>
                <th style={{ textAlign: "right" }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.lines.map((l) => (
                <tr key={l.item}>
                  <td>{l.item}</td>
                  <td className="num" style={{ textAlign: "center" }}>
                    {l.qty}
                  </td>
                  <td className="num" style={{ textAlign: "right" }}>
                    {l.rate}
                  </td>
                  <td className="num" style={{ textAlign: "right" }}>
                    <strong>{l.total}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="doc-total">
            <div>
              <div className="doc-total-value num">{invoice.balance}</div>
              <div className="doc-meta" style={{ marginTop: 4 }}>
                Balance due
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="doc-meta">
                Subtotal {invoice.subtotal}
                <br />
                Deposit received {invoice.deposit}
              </div>
            </div>
          </div>

          <div className="note" style={{ marginTop: 18 }}>
            <strong>Payment link.</strong> {invoice.paystackLink} — generated per invoice, so the
            deposit and the balance can be collected separately without a second document.
          </div>
        </div>

        <div className="stack">
          <Card title="Why the balance is on its own line">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              A bridal order rarely runs to one payment. Showing the subtotal, the deposit already
              received, and the balance still owed means neither side has to reconstruct the arithmetic
              from a chat history. The number the client pays is the number at the top.
            </p>
          </Card>
          <Card title="What this demo does not do">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              It does not charge anyone. There is no Paystack integration here, no webhook, no
              reconciliation of a payment to an invoice — the link is printed as text. In the product,
              payment confirmation is what moves an invoice from awaiting payment to settled
              automatically.
            </p>
          </Card>
          <Card title="Generated, not assembled">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              The line items come from the order, so the invoice cannot drift from what was quoted.
              Retyping a total is how a studio ends up arguing about money in February.
            </p>
          </Card>
        </div>
      </div>

      <div className="proto-callout section-gap">
        <strong>Note.</strong> Every figure on this page is invented. No payment is processed and no
        paystack.com link here resolves to anything.
      </div>
    </>
  );
}
