import BillUpsell from "@/components/bill-upsell/BillUpsell";
import MetaTags from "@/components/meta_tags";

export default function BillUpsellPage() {
  return (
    <>
      <MetaTags
        title="Smart Upsell & Bill Boost – Increase Order Value | Fuvii"
        descrition="Fuvii upsell module boosts revenue by suggesting sides, drinks & desserts. Automatically increase average order value at checkout."
        keywords="restaurant upsell software, increase order value, smart upsell tools"
      />

      <BillUpsell />
    </>
  );
}
