import DineIn from "@/components/dine-in/DineIn";
import MetaTags from "@/components/meta_tags";

export default function DineInPage() {
  return (
    <>
      <MetaTags
        title="QR Code Table Ordering & Payments | Fuvii Interactive Dine-in"
        descrition="Let guests order, pay & call staff with QR codes. Fuvii’s interactive dine-in boosts efficiency, guest experience & smart insights"
        keywords="QR code ordering, contactless dining, restaurant QR menu, smart dine-in platform"
      />

      <DineIn />
    </>
  );
}
