import MetaTags from "@/components/meta_tags";
import OnlineOrderingPage from "@/components/online-ordering/OnlineOrdering";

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
