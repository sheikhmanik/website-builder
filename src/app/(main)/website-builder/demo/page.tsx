"use client";
import Loading from "@/components/shimmer_loading";
import Homepage from "./components/home/Homepage";
//import { Metadata } from "next";
//import { homepageMetadata } from "./components/metadata/homepage";
import { useRestaurant } from "@/context/restaurant_context";
import { useEffect, useState } from "react";
import { useUser } from "@/context/user_context";

//export const metadata: Metadata = homepageMetadata;

export default function Home() {
  const [loading, setLoading] = useState(true);
  const { userId } = useUser();
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant && userId) return;
    //alert(restaurant?.brand?.websiteSlug);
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

    setLoading(false);
  }, [restaurant, userId]);

  if (loading) {
    return <Loading />;
  }

  return <Homepage />;
}
