import TestimonialComponent from "..//components/testimonial/TestimonialCmp";
import { Metadata } from "next";
import { testimonialMetadata } from "../components/metadata/testimonial";

export const metadata: Metadata = testimonialMetadata;

export default function Testimonial() {
  return (
    <TestimonialComponent />
  )
}
