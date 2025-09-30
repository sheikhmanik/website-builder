import Blogs from "../components/blog/Blogs";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Restaurant Blog | My Restaurant",
  description: "Read the latest news, articles, and culinary tips from our restaurant.",
  keywords: ["restaurant blog", "news", "articles", "culinary tips", "updates"],
  openGraph: {
    title: "Restaurant Blog | My Restaurant",
    description: "Stay updated with our latest news, articles, and culinary insights.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Blog | My Restaurant",
    description: "Stay updated with our latest news, articles, and culinary insights.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp",
    ],
  },
};

export default function BlogPage() {
  return (
    <Blogs />
  )
}
