import type { ReactNode } from "react";

const shapes: Record<string, ReactNode> = {
  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  diagonal: (
    <>
      <path d="M6 18 18 6M8 6h10v10" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  pin: (
    <>
      <path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  phone: (
    <path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.6 17.8 17.8 0 0 0 19.4 21a1.5 1.5 0 0 0 1.6-1.5V16l-5-2-1.7 2.2a12.7 12.7 0 0 1-6.5-6.5L10 8 8 3Z" />
  ),
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  menu: <path d="M3 7h18M3 12h18M3 17h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  family: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M2.5 20v-2.2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5V20M16 4.2a3 3 0 0 1 0 5.6M17.5 13a4.6 4.6 0 0 1 4 4.6V20" />
    </>
  ),
  property: (
    <>
      <path d="M3 21h18M5 21V9l7-5 7 5v12M9.5 21v-6h5v6M2 11l10-7 10 7" />
    </>
  ),
  business: (
    <>
      <rect x="3" y="7.5" width="18" height="12.5" rx="1.3" />
      <path d="M8.5 7.5V5A1.5 1.5 0 0 1 10 3.5h4A1.5 1.5 0 0 1 15.5 5v2.5M3 12.5a23 23 0 0 0 18 0M12 13v3" />
    </>
  ),
  disputes: (
    <>
      <path d="M4 4.5h16v11H10l-4.5 4v-4H4zM8 9h8M8 12h5" />
    </>
  ),
  banking: (
    <>
      <path d="M3 8h18L12 3 3 8ZM5 19h14M3 21h18M7 10.5v6M12 10.5v6M17 10.5v6" />
    </>
  ),
  immigration: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </>
  ),
  document: (
    <>
      <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
};

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {shapes[name]}
    </svg>
  );
}
