"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV } from "@/lib/nav";
import { APP_NAME } from "@/lib/brand";

export function IconRail({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="flex h-full w-[var(--ns-rail-width)] flex-col items-center gap-2 py-5"
    >
      <Link
        href="/today"
        onClick={onNavigate}
        className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl ns-frost-strong ns-display text-lg text-[var(--ns-navy)] transition hover:scale-[1.03]"
        aria-label={`${APP_NAME} home`}
        title={APP_NAME}
      >
        N
      </Link>
      <ul className="flex flex-1 flex-col items-center gap-1.5">
        {PRIMARY_NAV.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                title={item.label}
                aria-current={active ? "page" : undefined}
                className={`flex h-11 w-11 items-center justify-center rounded-2xl transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ns-navy)] ${
                  active
                    ? "bg-[var(--ns-navy)] text-white shadow-[var(--ns-shadow-out)]"
                    : "text-[var(--ns-muted)] hover:bg-white/45 hover:text-[var(--ns-navy)]"
                }`}
              >
                <Icon size={20} strokeWidth={1.6} aria-hidden />
                <span className="sr-only">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
