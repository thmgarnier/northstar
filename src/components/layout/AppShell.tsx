"use client";

import { usePathname } from "next/navigation";
import { IconRail } from "./IconRail";
import { SecondaryNav } from "./SecondaryNav";
import { MobileNav } from "./MobileNav";
import { APP_NAME } from "@/lib/brand";
import { useAppState } from "@/context/AppStateContext";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { ready } = useAppState();
  const bare = pathname.startsWith("/onboarding");

  if (bare) {
    return <div className="min-h-screen">{children}</div>;
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-[1600px]">
      <div className="sticky top-0 hidden h-screen shrink-0 md:flex">
        <IconRail />
        <SecondaryNav />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-3 px-4 pb-2 pt-4 md:hidden">
          <div>
            <p className="ns-display text-xl text-[var(--ns-navy)]">{APP_NAME}</p>
            <p className="text-xs text-[var(--ns-muted)]">Personal sky workspace</p>
          </div>
          {!ready ? (
            <span className="ns-pulse-dot h-2 w-2 rounded-full bg-[var(--ns-gold)]" />
          ) : null}
        </header>

        <main className="flex-1 px-4 pb-28 pt-2 md:px-8 md:pb-10 md:pt-6">
          {children}
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
