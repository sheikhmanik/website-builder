import MetaTags from "@/components/meta_tags";
import Referral from "@/components/referral-page/Referral";

export default function ReferralPage() {
  return (
    <>
      <MetaTags
        title="Restaurant Referral Program – Grow via Word of Mouth | Fuvii"
        descrition="Reward loyal guests, reduce ad spend & attract new diners with Fuvii’s referral program. Easy digital tracking & custom rewards."
        keywords=" restaurant referral program, customer referral rewards, restaurant word of mouth marketing, loyalty program referral, digital restaurant referral tracking"
      />

      <Referral />
    </>
  );
}
