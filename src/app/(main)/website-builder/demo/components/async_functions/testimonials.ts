import Testimonials from "../testimonial/data/testimonial.json";
import Reviews from "../testimonial/data/review.json";

export async function sendTestimonialsHeroData(updateSection: any) {

  const data = {
    layout: 1,
    header: "Customer testimonials",
    subHeader: "Happy Customer Speak",
  };

  updateSection("testimonial", "heroSection", data);
}

export async function sendTestimonialsData(updateSection: any) {

  const data = {
    layout: 1,
    headline: "What Our Customers Say",
    testimonialsData: Testimonials,
  };

  updateSection("testimonial", "testimonialsSection", data);
}

export async function sendTestimonialsReviewsData(updateSection: any) {

  const data = {
    layout: 1,
    headline1: "Reviews",
    headline2:
      "Welcome to Your Ultimate Destination for Delectable Dining Experiences!",
    headline3: "Creating Memorable Moments, One Bite at a Time",
    reviewsData: Reviews,
  };

  updateSection("testimonial", "reviewsSection", data);
}
