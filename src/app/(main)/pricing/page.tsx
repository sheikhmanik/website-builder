import PricingPage from "@/components/pricing/Pricing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Fuvii for Restaurants",
  description:
    "Explore Fuvii’s simple, transparent pricing for restaurants. Start free, scale as you grow, and access all essential tools in one platform.",
  keywords: [
    "restaurant pricing",
    "restaurant software plans",
    "Fuvii pricing",
    "restaurant tools",
    "online ordering pricing",
    "loyalty program pricing",
    "referral rewards pricing",
    "transparent pricing",
    "restaurant growth",
    "restaurant marketing",
  ],
  openGraph: {
    title: "Pricing | Fuvii for Restaurants",
    description:
      "Check out Fuvii’s transparent pricing plans. Start free, upgrade to Pro, and get all essential tools for your restaurant in one platform.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing | Fuvii for Restaurants",
    description:
      "Fuvii offers simple, transparent pricing for restaurants. Start free, scale when ready, and access all tools in one powerful platform.",
  },
};

export default function Pricing() {
  return (
    <PricingPage />
  );
}
