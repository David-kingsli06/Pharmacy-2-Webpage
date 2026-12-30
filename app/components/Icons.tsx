type P = { className?: string };

const s = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const Chevron = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="m7 10 5 5 5-5" />
  </svg>
);

export const SearchIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <circle cx="11" cy="11" r="6" />
    <path d="m16 16 4 4" />
  </svg>
);

export const BasketIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="M4 9h16l-1.6 9a2 2 0 0 1-2 1.7H7.6a2 2 0 0 1-2-1.7L4 9Z" />
    <path d="m8.5 9 2.5-4.5M15.5 9 13 4.5" />
  </svg>
);

export const ArrowUpRight = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
);

export const MenuIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const CloseIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const CheckDot = ({ className }: P) => (
  <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
    <circle cx="10" cy="10" r="10" fill="#2c5a34" />
    <path d="m5.8 10.4 2.7 2.7 5.2-5.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Dot = ({ className }: P) => (
  <svg viewBox="0 0 10 10" className={className} aria-hidden="true">
    <circle cx="5" cy="5" r="2.4" fill="#2c5a34" opacity="0.75" />
  </svg>
);

export const Leaf = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M5 19c0-8 5-14 15-14 0 9-5 15-13 15-1 0-2-.4-2-1Z" fill="#2c5a34" />
    <path d="M5 19c3-5 6-8 10-10" fill="none" stroke="#d8f08a" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const Capsule = ({ className }: P) => (
  <svg viewBox="0 0 28 56" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="cap-g" x1="0" x2="1">
        <stop offset="0" stopColor="#dfe9d4" />
        <stop offset="0.5" stopColor="#ffffff" />
        <stop offset="1" stopColor="#cfdcc4" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="26" height="54" rx="13" fill="url(#cap-g)" stroke="#c4d3b6" />
    <rect x="4" y="22" width="20" height="30" rx="9" fill="#5f8f2a" opacity="0.85" />
    <path d="M7 40c3-4 6-6 10-7M9 47c3-3 5-4 9-5M8 30c3 1 7 0 11-3" stroke="#a8d15e" strokeWidth="1.4" fill="none" strokeLinecap="round" />
  </svg>
);

export const InstagramIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <rect x="5" y="5" width="14" height="14" rx="4" />
    <circle cx="12" cy="12" r="3.2" />
    <circle cx="16.2" cy="7.8" r="0.6" fill="currentColor" />
  </svg>
);

export const XIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M6 5h3.2l9 14H15L6 5Zm11.5 0L6.5 19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const PlayIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} {...s}>
    <path d="M10 6v9.5a2.5 2.5 0 1 1-2.5-2.5M10 6c.4 2.4 2 3.8 4.5 4" />
  </svg>
);
