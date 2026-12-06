"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { secondaryFor } from "@/lib/nav";

export function SecondaryNav() {
  const pathname = usePathname();
  const secondary = secondaryFor(pathname);

  return (
    <aside
      className="hidden h-full w-[var(--ns-side-width)] shrink-0 flex-col px-2 py-5 md:flex"
      aria-label="Section"
    >
      <div className="ns-frost flex h-full flex-col rounded-[1.75rem] px-5 py-6">
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--ns-muted)]">
          Section
        </p>
        <h2 className="ns-display mt-2 text-2xl text-[var(--ns-navy)]">
          {secondary.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ns-text-soft)]">
          {secondary.blurb}
        </p>
        <ul className="mt-8 flex flex-col gap-1">
          {secondary.links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href + link.label}>
                <Link
                  href={link.href}
                  className={`block rounded-xl px-3 py-2.5 text-sm transition ${
                    active
                      ? "bg-[var(--ns-navy)] !text-[#f5f7fa] font-medium"
                      : "text-[var(--ns-text-soft)] hover:bg-white/50"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto pt-8">
          <div className="ns-inset rounded-2xl px-3 py-3">
            <p className="text-xs leading-relaxed text-[var(--ns-muted)]">
              Positions come from a real ephemeris library. AI copy never invents
              the sky.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
