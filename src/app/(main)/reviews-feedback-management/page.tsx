import MetaTags from "@/components/meta_tags";
import Reviewfeedback from "@/components/review-feedback/ReviewFeedback";

export default function ReviewFeedback() {
  return (
    <>
      <MetaTags
        title="Review & Feedback Management for Restaurants | Fuvii"
        descrition="Collect reviews, manage feedback & boost reputation with Fuvii. Respond faster, track guest satisfaction & publish top ratings"
        keywords="restaurant review management, feedback tool for restaurants, guest satisfaction tracking, manage google restaurant reviews, automated review responses"
      />

      <Reviewfeedback />
    </>
  );
}
