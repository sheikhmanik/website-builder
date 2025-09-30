import Menus from "../components/menu/Menus";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu | My Restaurant",
  description: "Explore our tantalizing menu featuring a variety of dishes crafted to delight your taste buds. Check out prices, descriptions, and images of our specialties.",
  keywords: [
    "restaurant menu",
    "dishes",
    "food",
    "menu items",
    "menu prices",
    "restaurant specialties",
    "menu images",
  ],
  openGraph: {
    title: "Menu | My Restaurant",
    description: "Browse our menu with detailed descriptions, prices, and images of each dish. Discover your next favorite meal with us.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg", // menu hero image
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Menu | My Restaurant",
    description: "Browse our menu with detailed descriptions, prices, and images of each dish. Discover your next favorite meal with us.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg",
    ],
  },
};

export default function Contact() {
  return (
    <div>
      <Menus />
    </div>
  );
}
