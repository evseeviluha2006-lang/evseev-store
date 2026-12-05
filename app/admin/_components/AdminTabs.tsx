"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/admin", label: "Telegram" },
  { href: "/admin/threads", label: "Threads" },
] as const;

export default function AdminTabs() {
  const pathname = usePathname();

  return (
    <nav className="mb-8 flex gap-6" aria-label="Разделы админки">
      {TABS.map((tab) => {
        const active =
          tab.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(tab.href);

        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`border-b-2 pb-2 pt-1 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors ${
              active
                ? "border-ink text-ink"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
