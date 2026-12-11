import Link from "next/link";

export function SiteLogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Two-tone ring: sky above, royal blue below. */}
      <path
        d="M5.07 25.66A19 19 0 1 1 42.93 25.66"
        stroke="#4DACDC"
        strokeWidth="2.7"
        strokeLinecap="round"
      />
      <path
        d="M5.07 22.34A19 19 0 1 0 42.93 22.34"
        stroke="#1373BF"
        strokeWidth="2.7"
        strokeLinecap="round"
      />

      {/* Ascending bars. */}
      <path
        d="M17.9 36.5v-4.84a1.2 1.2 0 0 1 1.2-1.2h1.8a1.2 1.2 0 0 1 1.2 1.2v4.84Z"
        fill="#1373BF"
      />
      <path
        d="M23.2 36.5v-8.34a1.2 1.2 0 0 1 1.2-1.2h1.8a1.2 1.2 0 0 1 1.2 1.2v8.34Z"
        fill="#1373BF"
      />
      <path
        d="M28.5 36.5v-11.8a1.2 1.2 0 0 1 1.2-1.2h1.8a1.2 1.2 0 0 1 1.2 1.2v11.8Z"
        fill="#1373BF"
      />

      {/* Rising trend arrow. */}
      <path
        d="M13.2 29.4l4.1-3.2 2.3 4 11.8-8"
        stroke="#4DACDC"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M35.6 19.2l-4.7.8 2.2 3.4Z" fill="#4DACDC" />
    </svg>
  );
}

export function SiteLogo() {
  return (
    <Link
      href="/"
      aria-label="FinWise home"
      className="group flex items-center gap-2 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <SiteLogoMark className="size-10 shrink-0" />
      <span className="font-heading text-[1.15rem] font-bold tracking-tight">
        FinWise<span className="text-brand-sky">.</span>
      </span>
    </Link>
  );
}
