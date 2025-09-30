import MetaTags from "@/components/meta_tags";
import OnlineOrderingPage from "@/components/online-ordering/OnlineOrdering";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Ordering | Fuvii for Restaurants",
  description:
    "Streamline online ordering for your restaurant with Fuvii. Accept takeout and delivery orders directly from your website or app, increase sales, and delight customers.",
  keywords: [
    "online ordering",
    "restaurant orders",
    "takeout",
    "delivery",
    "restaurant POS",
    "Fuvii",
    "restaurant app",
    "food ordering system",
    "restaurant marketing",
    "loyalty program",
  ],
  openGraph: {
    title: "Online Ordering | Fuvii for Restaurants",
    description:
      "Accept takeout and delivery orders directly from your website or app with Fuvii Online Ordering. Boost sales, own customer data, and delight your guests.",
    url: "https://yourwebsite.com/online-ordering",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Ordering | Fuvii for Restaurants",
    description:
      "Take control of your restaurant orders with Fuvii. Easy online ordering, secure payments, and powerful marketing features all in one system.",
  },
};

export default function OnlineOrdering() {
  return (
    <>
      <MetaTags
        title="Commission-Free Online Ordering for Restaurants | Fuvii"
        descrition="Take direct online orders from your website with Fuvii. No commissions, POS integration, delivery tracking & feedback — grow orders, not costs."
        keywords="online food ordering for restaurants, commission-free restaurant ordering, direct online orders, restaurant delivery software, takeout ordering system"
      />

      <OnlineOrderingPage />
    </>
  );
}
