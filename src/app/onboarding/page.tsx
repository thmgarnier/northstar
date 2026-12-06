import type { Metadata } from "next";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";

export const metadata: Metadata = { title: "Setup" };

export default function OnboardingPage() {
  return <OnboardingWizard />;
}
