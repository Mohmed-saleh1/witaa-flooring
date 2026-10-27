import { cn } from "@/lib/cn";

function Glyph({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("size-[1.15rem] shrink-0", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function IconDashboard({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="4" rx="1" />
      <rect x="13" y="10" width="7" height="10" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
    </Glyph>
  );
}

export function IconProducts({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
      <path d="M12 12 4 7.5" />
      <path d="m12 12 8-4.5" />
      <path d="M12 12v9" />
    </Glyph>
  );
}

export function IconCategories({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </Glyph>
  );
}

export function IconSolutions({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <rect x="4" y="4" width="16" height="6.5" rx="1" />
      <rect x="4" y="13.5" width="7" height="6.5" rx="1" />
      <rect x="13" y="13.5" width="7" height="6.5" rx="1" />
    </Glyph>
  );
}

export function IconProjects({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M4 20V10.5L12 4l8 6.5V20" />
      <path d="M9 20v-6h6v6" />
    </Glyph>
  );
}

export function IconInquiries({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <rect x="3.5" y="5" width="17" height="14" rx="1.5" />
      <path d="m4 7 8 6 8-6" />
    </Glyph>
  );
}

export function IconSettings({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18" />
    </Glyph>
  );
}

export function IconExternal({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M14 5h5v5" />
      <path d="M19 5 10 14" />
      <path d="M10 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19h11a1.5 1.5 0 0 0 1.5-1.5V14" />
    </Glyph>
  );
}

export function IconLogout({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M15 6.5h2.5A1.5 1.5 0 0 1 19 8v8a1.5 1.5 0 0 1-1.5 1.5H15" />
      <path d="M10 16.5 5.5 12 10 7.5" />
      <path d="M6 12h9" />
    </Glyph>
  );
}

export function IconChevron({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="m14 6-6 6 6 6" />
    </Glyph>
  );
}

export function IconPlus({ className }: { className?: string }) {
  return (
    <Glyph className={className}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Glyph>
  );
}
