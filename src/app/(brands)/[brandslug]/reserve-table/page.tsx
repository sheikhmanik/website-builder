"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function BrandOrderPage({
  params,
}: {
  params: {
    brandslug: string;
  };
}) {
  const userId = "cm2vy84o100018mxubwmdsy03";
  const [restaurants, setRestaurants] = useState<
    {
      id: string;
      name: string;
      area: string;
      city: string;
      slug: string;
    }[]
  >([]);

  useEffect(() => {
    if (!userId) return;
    loadRestaurants();
  }, [userId]);

  const loadRestaurants = async () => {
    const {
      data,
    }: {
      data: {
        businesses: {
          id: string;
          brands: {
            id: string;
            restaurants: {
              id: string;
              name: string;
              area: string;
              city: string;
              slug: string;
            }[];
          }[];
        }[];
      };
    } = await axios.post("https://api.fuvii.com/merchant/business", {
      userId,
    });

    if (data && data.businesses) {
      const tmpData: {
        id: string;
        name: string;
        area: string;
        city: string;
        slug: string;
      }[] = [];

      data.businesses.forEach((b) => {
        b.brands.forEach((br) => {
          br.restaurants.forEach((r) => {
            tmpData.push({
              id: r.id,
              name: r.name,
              area: r.area,
              city: r.city,
              slug: r.slug,
            });
          });
        });
      });

      setRestaurants(tmpData);
    }
  };

  return (
    <>
      <div className="w-full sm:max-w-[80%] mx-auto my-8">
        <h1 className="text-2xl font-semibold">Choose an outlet to order</h1>
        <div className="grid grid-cols-3 gap-5 w-full mt-8">
          {restaurants?.map((r) => (
            <div
              key={r.id}
              className="border-solid border-[1px] border-[#ccc] bg-white p-5 rounded-md"
            >
              <h2 className="text-lg font-medium">{r.name}</h2>
              <p className="text-sm">{r.area}</p>
              <Link
                href={`/${params.brandslug}/${r.city.toLowerCase()}/${
                  r.slug
                }/reserve-table`}
                className="block text-center bg-fuviiblue text-white text-base font-medium mt-3 py-2 rounded-md hover:bg-black"
              >
                Book a Table
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
