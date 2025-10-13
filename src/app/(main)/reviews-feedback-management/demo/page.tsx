"use client";

import PostReview from "@/components/post_review";

export default function PostReviewDemo() {
  return (
    <>
      {/* <MetaTags
        title="Commission-Free Online Ordering for Restaurants | Fuvii"
        descrition="Take direct online orders from your website with Fuvii. No commissions, POS integration, delivery tracking & feedback — grow orders, not costs."
        keywords="online food ordering for restaurants, commission-free restaurant ordering, direct online orders, restaurant delivery software, takeout ordering system"
      /> */}

      <div className="bg-white w-[95%] sm:w-[90%] mx-auto h-full overflow-auto">
        <PostReview />
      </div>
    </>
  );
}
