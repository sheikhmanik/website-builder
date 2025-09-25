"use client";
import { use, useEffect, useState } from "react";
import BookaTable from "./components/book_table";
import { RestaurantItem } from "@/types";
import Loading from "./components/loading";
import { getRestaurantBySlug } from "./api";

export default function ReserveTableHomePage({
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
    <div className="w-full sm:max-w-[50%] mx-auto">
      <BookaTable restaurantId={restaurant.id} brandId={restaurant.brandId} />
    </div>
  );
}
