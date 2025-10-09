"use client";
import { use, useEffect, useState } from "react";
import MenuItemPage from "./MenuItemPage";
import { RestaurantItem } from "@/types";
import { getRestaurantBySlug } from "@/app/(brands)/[brandslug]/[city]/[slug]/order-online/api";
import { useWebsiteData } from "@/app/(location)/restaurant/components/WebsiteDataContext";
import Loading from "@/components/shimmer_loading";

export default function PopularItemPage({
  params,
}: {
  params: Promise<{
    brandslug: string;
    city: string;
    slug: string;
    itemslug: string;
  }>;
}) {
  const { brandslug, slug, itemslug } = use(params);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  const [jsonData, setJsonData] = useState<any>();
  const { data } = useWebsiteData();
  const navbarSection = data.find((s: any) => s.sectionName === "navbar")?.data
    ?.navbarData;
  const { layout, logo, callUs, navbarItems = [] } = navbarSection;

  useEffect(() => {
    loadRestaurant();
  }, [slug]);

  const loadRestaurant = async () => {
    const resp = await getRestaurantBySlug(slug);
    setRestaurant(resp);
    setJsonData(JSON.parse(resp.jsonData));
  };

  if (!restaurant) {
    return <Loading />;
  }

  return (
    <MenuItemPage
      logo={logo}
      restaurant={restaurant}
      jsonData={jsonData}
      itemslug={itemslug}
    />
  );
}
