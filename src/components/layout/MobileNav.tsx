"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV } from "@/lib/nav";

const MOBILE_ITEMS = PRIMARY_NAV.filter((i) =>
  ["/today", "/chart", "/transits", "/journal", "/profile"].includes(i.href)
);

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/60 bg-[rgba(236,238,242,0.92)] px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl md:hidden"
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-between gap-1">
        {MOBILE_ITEMS.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[10px] ${
                  active
                    ? "bg-[var(--ns-navy)] text-white"
                    : "text-[var(--ns-muted)]"
                }`}
              >
                <Icon size={18} strokeWidth={1.6} aria-hidden />
                <span>{item.label.replace("Current ", "")}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
