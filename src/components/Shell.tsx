"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand, counts, nav, footerNote } from "@/data/demo";
import { NavIcon } from "./Icons";

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const current = pathname.replace(/\/$/, "") || "/";

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-name">SabiFit</div>
          <div className="brand-sub">Studio management</div>
        </div>

        <div className="nav-label">Workspace</div>
        <nav>
          {nav.slice(0, 5).map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <NavIcon name={item.icon} className="nav-icon" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-label" style={{ marginTop: 18 }}>
          Demo
        </div>
        {nav.slice(5).map((item) => {
          const active = current === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item${active ? " active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <NavIcon name={item.icon} className="nav-icon" />
              {item.label}
            </Link>
          );
        })}

        <div className="sidebar-foot">
          <strong>{brand.studio}</strong>
          {brand.studioMeta}
          <br />
          {counts.open} orders in the workshop
        </div>
      </aside>

      <div className="main">
        <div className="prototype-strip">
          <b>Prototype</b>
          <span>
            Front-end concept of the studio tool. No database, no payments, no login. Every client,
            measurement and naira figure is invented.
          </span>
        </div>

        <div className="topbar">
          <div className="studio">
            <span className="studio-name">{brand.studio}</span>
            <span className="studio-meta">{brand.studioMeta}</span>
          </div>

          <div className="topbar-right">
            <span className="chip">Tue 29 Dec · 10:15</span>
            <span className="chip">{counts.dueSoon} due within the week</span>
            <div className="monogram">ID</div>
          </div>
        </div>

        <div className="content">{children}</div>

        <div className="page-foot">{footerNote}</div>
      </div>
    </div>
  );
}
