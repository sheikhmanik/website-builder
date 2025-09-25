"use client";
import { RestaurantItem } from "@/types";
import { getRestaurantBySlug } from "./api";
import HomePage from "./components/home_page";
import { FC, use, useEffect, useState } from "react";
import Loading from "./components/loading";

export default function OrderOnlineHomePage({
  params,
}: {
  params: Promise<{ city: string; slug: string }>;
}) {
  //const Home: FC<Props> = () => {
  const { slug } = use(params);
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
      <HomePage
        restaurantId={restaurant.id}
        brandId={restaurant.brandId}
        orderTypeId={"takeout"}
      />
    </>
  );
}
