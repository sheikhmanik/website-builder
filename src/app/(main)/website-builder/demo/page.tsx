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
  }, [restaurant]);

  return <Homepage />;
}
