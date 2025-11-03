"use client";
import axios from "axios";
import Link from "next/link";
import { use, useEffect, useState } from "react";

export default function BrandDiningPage({
  params,
}: {
  params: Promise<{ brandslug: string }>;
}) {
  //const userId = "cm2vy84o100018mxubwmdsy03";
  const [query, setQuery] = useState("");
  const [restaurants, setRestaurants] = useState<
    {
      id: string;
      name: string;
      area: string;
      city: string;
      slug: string;
    }[]
  >([]);
  const payload = use(params);

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    const { data } = await axios.post(
      "https://api.fuvii.com/brand/slug/restaurants",
      {
        slug: payload.brandslug.includes("demo-")
          ? "zwarma-brand"
          : payload.brandslug,
      }
    );
    setRestaurants(data);
  };

  return (
    <div className="bg-[var(--background)]">
      <div className="w-full sm:max-w-[80%] mx-auto py-8 px-10">
        <h1 className="text-2xl font-semibold text-[var(--text)] flex-[1.5]">
          Interactive Ordering & Dinin
        </h1>
        <p className="text-base mt-3">
          With interactive dining, customers can view and order from digital
          menu by scanning the QR code plced on the table. Both customers and
          staff can add, edit & remove items in real-time, and orders are sent
          to the kitchen only after staff approval. Please use interactive
          ordering only when you are at the restaurant.
        </p>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full mt-5">
          <h3 className="text-xl font-semibold text-[var(--text)] flex-[1.5]">
            Choose an outlet to start order
          </h3>
          <div className="flex-1 w-full">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Searh restaurant by name / location"
              className="bg-white p-3 text-base font-medium rounded-md w-full"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full mt-8">
          {restaurants
            //?.filter((r) => r.name.toLowerCase().includes("haven"))
            .filter(
              (r) =>
                !query ||
                query.length < 2 ||
                r.name.toLowerCase().includes(query.toLowerCase()) ||
                r.area.toLowerCase().includes(query.toLowerCase())
            )
            .map((r) => (
              <div
                key={r.id}
                className="border-solid border-[1px] border-[#ccc] bg-white p-5 rounded-md"
              >
                <h2 className="text-lg font-medium">{r.name}</h2>
                <p className="text-sm">{r.area}</p>
                <Link
                  href={`/${payload.brandslug}/${r.city.toLowerCase()}/${
                    r.slug
                  }/interactive-dining`}
                  className="block text-center bg-[var(--button-bg)] text-[var(--button-text)] text-base font-medium mt-3 py-2 rounded-md hover:bg-black hover:text-white"
                >
                  Start Order
                </Link>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
