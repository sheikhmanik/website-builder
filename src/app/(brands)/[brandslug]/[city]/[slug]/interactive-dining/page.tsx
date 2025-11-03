"use client";
import { RestaurantItem } from "@/types";
import { FC, use, useEffect, useState } from "react";
import { getRestaurantBySlug } from "../order-online/api";
import Loading from "../order-online/components/loading";
import InteractiveDining from "./components/interactive_dining";

export default function InteractiveDiningHomePage({
  params,
}: {
  params: Promise<{ brandSlug: string; city: string; slug: string }>;
}) {
  //const Home: FC<Props> = () => {
  const { slug, brandSlug } = use(params);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);

  useEffect(() => {
    loadRestaurant();
  }, [slug]);

  const loadRestaurant = async () => {
    const resp = await getRestaurantBySlug(slug);
    setRestaurant(resp);
  };

  if (!restaurant) {
    return <Loading />;
  }

  return (
    <>
      <InteractiveDining
        restaurantId={restaurant.id}
        brandId={restaurant.brandId}
        brandSlug={brandSlug}
      />
    </>
  );
}
