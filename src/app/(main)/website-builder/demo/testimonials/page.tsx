import TestimonialComponent from "..//components/testimonial/TestimonialCmp";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials & Reviews | My Restaurant",
  description: "Read what our happy customers say! Explore testimonials, reviews, and ratings from our delighted guests. See their experiences and feedback.",
  keywords: [
    "customer testimonials",
    "reviews",
    "ratings",
    "customer feedback",
    "happy customers",
    "restaurant reviews",
    "restaurant testimonials",
  ],
  openGraph: {
    title: "Testimonials & Reviews | My Restaurant",
    description: "Discover customer experiences through testimonials and reviews. Learn why guests love dining with us!",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/e4f77db143e643d08ae983f2874dabe4.jpg", // default testimonial/hero image
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Testimonials & Reviews | My Restaurant",
    description: "Check out testimonials and reviews from our satisfied customers. Their feedback highlights our great service and food.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/e4f77db143e643d08ae983f2874dabe4.jpg",
    ],
  },
};

export default function Testimonial() {
  return (
    <div className="">
      <TestimonialComponent />
    </div>
  )
}
