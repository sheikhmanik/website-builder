import LoyaltyProgram from "@/components/loyalty-program/LoyaltyProgram";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loyalty Program | Fuvii for Restaurants",
  description:
    "Boost repeat customers and increase revenue with Fuvii Loyalty Program. Run rewards, referrals, and automated campaigns tailored for restaurants.",
  keywords: [
    "loyalty program",
    "restaurant loyalty",
    "customer retention",
    "referral rewards",
    "automated campaigns",
    "repeat visits",
    "Fuvii",
    "restaurant marketing",
    "guest engagement",
    "restaurant software",
  ],
  openGraph: {
    title: "Loyalty Program | Fuvii for Restaurants",
    description:
      "Turn guests into regulars with Fuvii Loyalty Program. Create custom rewards, run referral campaigns, and re-engage diners with automated messages.",
    url: "https://yourwebsite.com/loyalty-program",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Loyalty Program | Fuvii for Restaurants",
    description:
      "Fuvii Loyalty Program helps restaurants increase repeat visits and revenue with rewards, referrals, and automated campaigns. Easy setup and fully branded.",
  },
};

export default function LoyaltyProgramPage() {
    return (
        <LoyaltyProgram/>
    )
}
