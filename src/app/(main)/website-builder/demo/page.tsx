"use client";
import Homepage from "./components/home/Homepage";
//import { Metadata } from "next";
//import { homepageMetadata } from "./components/metadata/homepage";
import { useRestaurant } from "@/context/restaurant_context";
import { useEffect } from "react";

//export const metadata: Metadata = homepageMetadata;

export default function Home() {
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (restaurant && restaurant.brand.websiteSlug) {
      window.localStorage.setItem("website_slug", restaurant.brand.websiteSlug);
    }

    const slug = window.localStorage.getItem("website_slug");
    if (!slug) {
      window.localStorage.setItem(
        "website_slug",
        `website-${new Date().getTime()}`
      );
    }
  }, [restaurant]);

  return <Homepage />;
}
