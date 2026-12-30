type P = { className?: string };

const base = {
  width: 15,
  height: 15,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function GridIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

export function UsersIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16.5 5.5a3 3 0 0 1 0 5.6" />
    </svg>
  );
}

export function LayersIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </svg>
  );
}

export function FileIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  );
}

export function CalcIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <rect x="4" y="2.5" width="16" height="19" rx="2" />
      <path d="M8 7h8" />
      <path d="M8 12h.01M12 12h.01M16 12h.01M8 16.5h.01M12 16.5h.01M16 16.5h.01" />
    </svg>
  );
}

export function InfoIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

const map: Record<string, (p: P) => React.ReactElement> = {
  grid: GridIcon,
  users: UsersIcon,
  layers: LayersIcon,
  file: FileIcon,
  calc: CalcIcon,
  info: InfoIcon,
};

export function NavIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = map[name] ?? GridIcon;
  return <Cmp className={className} />;
}
