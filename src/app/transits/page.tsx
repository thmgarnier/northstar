import type { Metadata } from "next";
import { TransitsView } from "@/components/transits/TransitsView";

export const metadata: Metadata = { title: "Current Transits" };

export default function TransitsPage() {
  return <TransitsView />;
}
