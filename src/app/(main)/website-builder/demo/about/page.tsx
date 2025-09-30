import { Metadata } from "next";
import AboutUs from "../components/about/AboutUs";

export const metadata: Metadata = {
  title: "About Us | My Restaurant",
  description: "Learn more about our restaurant’s journey and story.",
  keywords: ["restaurant", "our story", "culinary", "about us"],
  openGraph: {
    title: "About Us | My Restaurant",
    description: "Discover our journey and what makes our restaurant unique.",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | My Restaurant",
    description: "Discover our journey and what makes our restaurant unique.",
  },
};

export default function Contact() {
  return (
    <div className="">
      <AboutUs />
    </div>
  )
}
