import {
  BookOpen,
  Compass,
  Orbit,
  Sparkles,
  SunMedium,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
  /** Standalone — available without onboarding */
  standalone?: boolean;
}

export const PRIMARY_NAV: NavItem[] = [
  {
    href: "/today",
    label: "Today",
    description: "Daily sky and quiet focus",
    icon: SunMedium,
  },
  {
    href: "/chart",
    label: "Birth Chart",
    description: "Natal placements and aspects",
    icon: Orbit,
  },
  {
    href: "/explore",
    label: "Explore",
    description: "Signs, houses, and language",
    icon: Compass,
  },
  {
    href: "/journal",
    label: "Journal",
    description: "Private reflections",
    icon: BookOpen,
  },
  {
    href: "/transits",
    label: "Current Transits",
    description: "Live sky, no birth data needed",
    icon: Sparkles,
    standalone: true,
  },
  {
    href: "/profile",
    label: "Profile",
    description: "Birth data and privacy",
    icon: UserRound,
  },
];

export function secondaryFor(pathname: string): { title: string; blurb: string; links: { href: string; label: string }[] } {
  if (pathname.startsWith("/chart")) {
    return {
      title: "Birth Chart",
      blurb: "Wheel, planets, and aspects from your saved birth data.",
      links: [
        { href: "/chart", label: "Overview" },
        { href: "/chart#planets", label: "Planets" },
        { href: "/chart#aspects", label: "Aspects" },
        { href: "/chart#interpret", label: "Interpretation" },
      ],
    };
  }
  if (pathname.startsWith("/journal")) {
    return {
      title: "Journal",
      blurb: "Entries stay on this device. AI sharing is opt-in only.",
      links: [
        { href: "/journal", label: "All entries" },
        { href: "/journal#new", label: "New entry" },
      ],
    };
  }
  if (pathname.startsWith("/explore")) {
    return {
      title: "Explore",
      blurb: "A quiet glossary for reading your chart with less noise.",
      links: [
        { href: "/explore", label: "Overview" },
        { href: "/explore#signs", label: "Signs" },
        { href: "/explore#houses", label: "Houses" },
        { href: "/explore#aspects", label: "Aspects" },
      ],
    };
  }
  if (pathname.startsWith("/transits")) {
    return {
      title: "Current Transits",
      blurb: "Planetary positions for this moment — works without a profile.",
      links: [
        { href: "/transits", label: "Sky now" },
        { href: "/transits#natal", label: "To natal" },
      ],
    };
  }
  if (pathname.startsWith("/profile") || pathname.startsWith("/onboarding")) {
    return {
      title: "Profile",
      blurb: "Birth details power calculations. Nothing leaves this browser unless you opt in.",
      links: [
        { href: "/profile", label: "Settings" },
        { href: "/onboarding", label: "Redo setup" },
      ],
    };
  }
  return {
    title: "Today",
    blurb: "A spacious daily view of sky weather and personal anchors.",
    links: [
      { href: "/today", label: "Dashboard" },
      { href: "/transits", label: "Open transits" },
      { href: "/journal#new", label: "Write" },
    ],
  };
}
