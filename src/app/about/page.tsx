import Link from "next/link";
import { brand } from "@/data/demo";
import { Card, PageHead } from "@/components/ui";

export const metadata = { title: "About this demo" };

const screens = [
  ["Today", "What the workshop has to finish, and what the studio is owed."],
  ["Clients", "The measurement book — where the records live and why they matter."],
  ["Orders", "Six stages with a tracker per garment, and the note the next person needs."],
  ["Invoice", "Generated from the order, with the balance shown separately from the total."],
  ["Cloth", "A working yardage calculator — the one part of the demo that computes."],
];

const missing = [
  ["No database", "Every client, order and invoice is a constant in a file."],
  ["No payments", "The paystack link is printed as text. Nothing is charged or reconciled."],
  ["No login", "No accounts, no permissions, no way in or out."],
  ["No printing", "Invoices are shown on screen, not produced as PDFs."],
  ["No client portal", "Clients cannot see their own order status or pay from here."],
];

export default function About() {
  return (
    <>
      <PageHead
        kicker="Demo"
        title="About this demo"
        lede="A front-end concept of a studio tool for a fashion designer. It exists to show how the screens fit together — not to represent a system anyone is running."
      />

      <div className="proto-callout" style={{ marginBottom: 18 }}>
        <strong>Read this first.</strong> {brand.prototypeNote} There is no database and no way to
        change anything.
      </div>

      <Card title="What is in the demo" pad={false}>
        <table>
          <thead>
            <tr>
              <th>Screen</th>
              <th>What it demonstrates</th>
            </tr>
          </thead>
          <tbody>
            {screens.map(([name, desc]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid g-2 section-gap">
        <Card title="What is deliberately not in it">
          <ul>
            {missing.map(([name, desc]) => (
              <li key={name} className="row" style={{ alignItems: "flex-start" }}>
                <div className="row-main">
                  <div className="row-title">{name}</div>
                  <div className="row-sub" style={{ lineHeight: 1.6, marginTop: 3 }}>
                    {desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <div className="stack">
          <Card title="The design position">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              A tailoring studio runs on two things that are easy to lose: the measurement book, and the
              thread of an order from conversation to collection. This is built around both — the client
              record is the anchor, and every garment has a stage it can only reach by doing the work.
              The note on each order exists because the next person at the machine is not the person who
              took the order.
            </p>
          </Card>
          <Card title="Why an invoice is its own screen">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              Money is where these systems usually fail. An invoice that has to be retyped from the
              order is an invoice that disagrees with the order — and the argument that follows is
              always the client&apos;s word against the studio&apos;s. Generating it from the same record
              removes the argument.
            </p>
          </Card>
          <Card title="Built by">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              Designed and built as a portfolio piece. Front end only: React, Next.js, static export.
              <br />
              <Link href="/" className="card-link" style={{ display: "inline-block", marginTop: 8 }}>
                ← Back to today
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
