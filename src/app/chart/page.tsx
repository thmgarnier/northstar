import type { Metadata } from "next";
import { ChartView } from "@/components/chart/ChartView";

export const metadata: Metadata = { title: "Birth Chart" };

export default function ChartPage() {
  return <ChartView />;
}
