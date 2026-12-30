/**
 * Demo data for the SabiFit studio prototype.
 *
 * Every client, measurement, order, invoice and figure is invented. It exists so
 * the screens have something believable to render. Nothing here comes from a
 * real studio, and none of it should be read as real measurements or money.
 *
 * Counts are derived from the order and invoice arrays, never typed, so no
 * screen can contradict another.
 */

export const brand = {
  product: "SabiFit",
  tagline: "The studio, in order.",
  studio: "Lace & Loom",
  studioMeta: "Demo studio · Ifeoma Duru",
  prototypeNote:
    "Prototype — a front-end concept of the studio tool. No database, no payments, no login. Every client, measurement and naira figure is invented.",
};

export const nav = [
  { href: "/", label: "Today", icon: "grid" },
  { href: "/clients", label: "Clients", icon: "users" },
  { href: "/orders", label: "Orders", icon: "layers" },
  { href: "/invoice", label: "Invoice", icon: "file" },
  { href: "/calculator", label: "Cloth", icon: "calc" },
  { href: "/about", label: "About this demo", icon: "info" },
];

export type Tone = "neutral" | "good" | "warn" | "bad" | "info" | "live";

/* ── Orders ─────────────────────────────────────────────── */

export type Stage = "Measured" | "Cut" | "Stitching" | "Fitting" | "Ready" | "Delivered";

export interface Order {
  id: string;
  client: string;
  garment: string;
  stage: Stage;
  tone: Tone;
  due: string;
  dueInDays: number;
  balance: string;
  balanceNum: number;
  paid: boolean;
  note: string;
}

export const orders: Order[] = [
  {
    id: "ORD-218",
    client: "Chinelo Adeyemi",
    garment: "Aso-ebi set · 6 pieces",
    stage: "Stitching",
    tone: "info",
    due: "02 Jan",
    dueInDays: 4,
    balance: "₦84,000",
    balanceNum: 84000,
    paid: false,
    note: "Lace overload needs trimming at the shoulder. Client approved the change by WhatsApp.",
  },
  {
    id: "ORD-219",
    client: "Bisi Lawal",
    garment: "Bridal agbada",
    stage: "Fitting",
    tone: "warn",
    due: "04 Jan",
    dueInDays: 6,
    balance: "₦120,000",
    balanceNum: 120000,
    paid: false,
    note: "Second fitting. Sleeves need two centimetres off the width.",
  },
  {
    id: "ORD-220",
    client: "Nkechi Obi",
    garment: "Evening gown",
    stage: "Cut",
    tone: "neutral",
    due: "07 Jan",
    dueInDays: 9,
    balance: "₦45,000",
    balanceNum: 45000,
    paid: false,
    note: "Fabric sourced. Cut on the bias per the sketch.",
  },
  {
    id: "ORD-217",
    client: "Adaeze Nwosu",
    garment: "Ankara shirt · 4 pieces",
    stage: "Ready",
    tone: "good",
    due: "29 Dec",
    dueInDays: 0,
    balance: "₦0",
    balanceNum: 0,
    paid: true,
    note: "Paid in full. Waiting collection.",
  },
  {
    id: "ORD-216",
    client: "Folake Sanmi",
    garment: "Iro and buba",
    stage: "Delivered",
    tone: "good",
    due: "24 Dec",
    dueInDays: -5,
    balance: "₦0",
    balanceNum: 0,
    paid: true,
    note: "Collected 24 Dec. Measurement on file for future orders.",
  },
  {
    id: "ORD-221",
    client: "Tega Aluko",
    garment: "Wedding gown · 3 fittings",
    stage: "Measured",
    tone: "neutral",
    due: "18 Jan",
    dueInDays: 20,
    balance: "₦250,000",
    balanceNum: 250000,
    paid: false,
    note: "Deposit paid. First fitting scheduled after the cut.",
  },
];

/* ── Clients ────────────────────────────────────────────── */

export const clients = [
  { name: "Chinelo Adeyemi", phone: "080… 4412", orders: 3, since: "Mar 2025", last: "27 Dec", note: "Lace specialist. Prefers a fitted shoulder." },
  { name: "Bisi Lawal", phone: "081… 9077", orders: 5, since: "Nov 2023", last: "28 Dec", note: "Bridal. Always two fittings, never one." },
  { name: "Nkechi Obi", phone: "080… 2288", orders: 1, since: "Dec 2026", last: "29 Dec", note: "First order. Referred by Bisi." },
  { name: "Adaeze Nwosu", phone: "081… 6630", orders: 7, since: "Feb 2023", last: "26 Dec", note: "Long-standing. Ankara and native wear." },
  { name: "Folake Sanmi", phone: "080… 1145", orders: 2, since: "Jun 2025", last: "24 Dec", note: "Diaspora client — measurements sent remotely." },
  { name: "Tega Aluko", phone: "081… 3320", orders: 1, since: "Dec 2026", last: "29 Dec", note: "Wedding gown. Deposit received." },
];

export const measurementFields = [
  "Bust", "Underbust", "Waist", "Hips", "Shoulder to shoulder",
  "Sleeve length", "Bicep", "Wrist", "Length (front)", "Length (back)",
];

/* ── Invoices ───────────────────────────────────────────── */

export const invoice = {
  id: "INV-0412",
  client: "Bisi Lawal",
  issued: "28 December 2026",
  due: "04 January 2027",
  status: "Awaiting payment" as const,
  tone: "warn" as Tone,
  lines: [
    { item: "Bridal agbada · hand embroidery", qty: 1, rate: "₦320,000", total: "₦320,000" },
    { item: "Lace and lining", qty: 1, rate: "₦68,000", total: "₦68,000" },
    { item: "Second fitting", qty: 1, rate: "₦12,000", total: "₦12,000" },
  ],
  subtotal: "₦400,000",
  deposit: "₦280,000",
  balance: "₦120,000",
  paystackLink: "paystack.com/pay/inv-0412",
};

/* ── Cloth calculator ───────────────────────────────────── */

export const clothTypes = [
  { name: "Ankara", widthCm: 150, note: "Standard 6-yard yield" },
  { name: "Lace", widthCm: 90, note: "Narrower — needs more length" },
  { name: "Aso oke", widthCm: 110, note: "Handwoven, patterned repeat" },
  { name: "Adire", widthCm: 100, note: "Allow extra for shrinkage" },
  { name: "Silk", widthCm: 140, note: "Light, drapes longer" },
];

export const garments = [
  { name: "Buba (top)", yardsPerPiece: 1.5 },
  { name: "Iro (wrapper)", yardsPerPiece: 2.0 },
  { name: "Agbada", yardsPerPiece: 6.0 },
  { name: "Gown", yardsPerPiece: 4.0 },
  { name: "Shirt", yardsPerPiece: 2.0 },
];

/* ── Derived counts ─────────────────────────────────────── */

const open = orders.filter((o) => o.stage !== "Delivered");
const overdue = open.filter((o) => o.dueInDays < 0);
const dueSoon = open.filter((o) => o.dueInDays >= 0 && o.dueInDays <= 7);
const unpaid = orders.filter((o) => !o.paid);

export const counts = {
  orders: orders.length,
  open: open.length,
  dueSoon: dueSoon.length,
  overdue: overdue.length,
  clients: clients.length,
  unpaid: unpaid.length,
  outstanding: unpaid.reduce((n, o) => n + o.balanceNum, 0),
};

export const footerNote =
  "SabiFit demo — a design concept. Lace & Loom, its clients, orders and figures are fictional.";
