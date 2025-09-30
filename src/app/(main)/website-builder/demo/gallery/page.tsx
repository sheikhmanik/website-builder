import Gallery from "../components/gallery/Galleries";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery & Hero | My Restaurant",
  description: "Explore our culinary delights and gallery of mouth-watering dishes. Discover exquisite cuisine and highlights from our restaurant.",
  keywords: [
    "hero section", 
    "photo gallery", 
    "restaurant gallery", 
    "culinary highlights", 
    "food photography", 
    "restaurant images", 
    "featured dishes"
  ],
  openGraph: {
    title: "Gallery & Hero | My Restaurant",
    description: "Check out our hero section and photo gallery showcasing delicious dishes and restaurant highlights.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c403455083d1429e8e3203cb7382dba9.jpg", // hero image
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery photo 1
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp", // gallery photo 2
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery & Hero | My Restaurant",
    description: "Explore our hero section and gallery, featuring delicious dishes and culinary highlights from our restaurant.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c403455083d1429e8e3203cb7382dba9.jpg", // hero image
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery photo 1
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp", // gallery photo 2
    ],
  },
};

export default function Contact() {
  return (
    <div className="">
      <Gallery />
    </div>
  )
}
