"use client";

import { useEffect, useRef, useState } from "react";
import { Business } from "../types";
import { Brand } from "../types/prisma";
import { useRestaurant } from "../context/restaurant_context";
import { useUser } from "@/context/user_context";
import { useAuth } from "../context/auth_context";
import { getBusinessesWithBrands } from "../api";
import { AiOutlineEdit } from "react-icons/ai";
import { BiPlus } from "react-icons/bi";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ManageBusiness() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<
    | (Business & {
        brands: Brand[];
      })[]
    | null
  >(null);
  const [openBusinessModal, setOpenBusinessModal] = useState(false);
  const [businessName, setBusinessName] = useState("");

  const [openBrandModal, setOpenBrandModal] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [brandName, setBrandName] = useState("");
  const {
    restaurant,
    restaurants,
    businessId,
    setBusinessId,
    brandId,
    setBrandId,
    getBusinessRestaurants,
    setRestaurant,
  } = useRestaurant();
  const { token } = useAuth();
  const { push } = useRouter();
  const dataLoaded = useRef(false);

  useEffect(() => {
    if (dataLoaded.current) return;
    dataLoaded.current = true;
    loadUserBusiness();
  }, []);

  const loadUserBusiness = async () => {
    if (!token) return;
    setLoading(true);
    const resp = await getBusinessesWithBrands(token);
    setData(resp);
    setLoading(false);
  };

  const onAddBusiness = () => {
    setOpenBusinessModal(true);
  };

  const onAddBrand = () => {
    if (!data || data?.length == 0) {
      toast("Please create a business", { type: "error" });
      return;
    }

    setOpenBrandModal(true);
  };

  const onAddRestaurant = () => {
    if (!data || data?.length == 0) {
      toast("Please create a business", { type: "error" });
      return;
    } else if (
      data?.filter((b) => b.id == businessId)?.[0]?.brands.length == 0
    ) {
      toast("Please create a brand", { type: "error" });
      return;
    } else if (!brandId) {
      toast("Please select a brand from the list", { type: "error" });
      return;
    }
    push("/restaurants/create");
  };

  return (
    <div>
      <h3 className="text-[15px] font-semibold">Manage Business</h3>
      <div className="flex flex-col sm:flex-row gap-5 mt-5">
        <div className="flex-1 border-solid border-[1px] border-[#aaa] shadow-lg p-5 rounded-md bg-white">
          <h2 className="font-semibold text-lg text-black">Manage Business</h2>
          <p className="text-sm font-normal mt-2">
            This account is connected to a business. Business can have multiple
            brands and each brand can have multiple stores.
          </p>
          {/* {(!data || data.length == 0) && (
            <button
              onClick={() => setOpenBusinessModal(true)}
              className="bg-primary mt-5 text-white text-base uppercase w-full py-3 rounded-md"
            >
              Add New Business
            </button>
          )} */}
          {data && data.length > 0 && (
            <div className="mt-5">
              <p>Available Business</p>
              {data.map((item) => (
                <div key={item.id} className="flex flex-row mt-2">
                  <h2
                    className="flex-1 flex items-center indent-4 text-base font-semibold border-solid border-[1px] border-[#bbb] rounded-md"
                    onClick={() => {
                      getBusinessRestaurants(item);
                      //setBrandId(item.brands[0].id);
                    }}
                  >
                    {item.name}
                    {restaurant?.brand.businessId == item.id && (
                      <p className="text-sm text-green-600 font-semibold p-0 m-0">
                        Selected Business
                      </p>
                    )}
                  </h2>
                  <button
                    onClick={() => {
                      setBusinessName(item.name);
                      setOpenBusinessModal(true);
                    }}
                    className="border-solid border-[1px] border-[#bbb] py-2 px-3 rounded-md"
                  >
                    <AiOutlineEdit size={25} />
                    <span className="text-black text-[11px]">Edit</span>
                  </button>
                </div>
              ))}

              <button
                onClick={() => onAddBusiness()}
                className="bg-fuviiblue mt-5 text-white text-base uppercase w-full py-3 rounded-md flex items-center gap-2 justify-center"
              >
                <BiPlus size={25} color="white" />
                Add New Business
              </button>
            </div>
          )}
        </div>
        <div className="flex-1 border-solid border-[1px] border-[#aaa] shadow-lg p-5 rounded-md bg-white">
          <h2 className="font-semibold text-lg text-black">Manage Brands</h2>
          <p className="text-sm font-normal mt-2">
            You can create any number of brands under a business and can create
            any number of stores under a brand.
          </p>
          <div className="flex flex-row flex-wrap mt-5 gap-3">
            {data
              ?.filter((b) => b.id == restaurant?.brand.businessId)?.[0]
              ?.brands.map((item: any) => (
                <div key={item.id} className="flex flex-row">
                  <h2 className="flex-1 flex items-center px-5 text-base font-semibold border-solid border-[1px] border-[#bbb] rounded-md">
                    {item.name}
                    {restaurant?.brandId == item.id && (
                      <p className="text-sm text-green-600 font-semibold p-0 m-0">
                        Selected Brand
                      </p>
                    )}
                  </h2>
                  <button
                    onClick={() => {
                      setSelectedBrand(item);
                      setBrandName(item.name);
                      setOpenBrandModal(true);
                    }}
                    className="border-solid border-[1px] border-[#bbb] py-2 px-3 rounded-md"
                  >
                    <AiOutlineEdit size={20} />
                    <span className="text-black text-[11px]">Edit</span>
                  </button>
                </div>
              ))}
          </div>

          <button
            onClick={() => onAddBrand()}
            className="bg-fuviiblue mt-5 text-white text-base uppercase w-full py-3 rounded-md flex items-center gap-2 justify-center"
          >
            <BiPlus size={25} color="white" />
            Add New Brand
          </button>
        </div>
        <div className="flex-1 border-solid border-[1px] border-[#aaa] shadow-lg p-5 rounded-md bg-white">
          <h2 className="font-semibold text-lg text-black">
            Manage Stores / Restaurants
          </h2>
          <p className="text-sm font-normal mt-2">
            Stores can be physical location, cloud kitchen, central kitchen or a
            warehouse.
          </p>

          {data &&
            data?.filter((b) => b.id == restaurant?.brand.businessId)?.[0]
              ?.brands?.length > 0 && (
              <select
                value={brandId}
                onChange={(e) => setBrandId(e.target.value)}
                className="p-4 mt-5 text-base font-semibold border-solid border-[1px] border-[#bbb] rounded-md w-full"
              >
                <option value={""}>-- Choose Brand ---</option>
                {data
                  ?.filter((b) => b.id == restaurant?.brand.businessId)?.[0]
                  ?.brands.map((item: any) => (
                    <option value={item.id} key={item.id}>
                      {item.name}
                    </option>
                  ))}
              </select>
            )}
          <button
            onClick={() => onAddRestaurant()}
            className="text-white text-center mt-5 py-3 font-semibold text-base bg-fuviiblue rounded-md self-start w-full flex items-center gap-2 justify-center"
          >
            <BiPlus size={25} color="white" />
            Add New Store / Restaurant
          </button>
        </div>
      </div>

      <div className="mt-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <h3 className="text-xl flex-1">Available / Existing Stores</h3>
        </div>
        <div className="flex flex-col sm:flex-row flex-wrap mt-10 gap-5">
          {/* {
            restaurants?.length == 0 && <Link href="/restaurants/migrate">Migrate Data</Link>
          } */}
          {restaurants?.map((item) => (
            <div
              key={item.id}
              className="w-full sm:w-[49%] border-solid border-[#bbb] border-[1px] rounded-md p-5 bg-white"
            >
              <div className="flex flex-row">
                <h2 className="font-bold text-lg text-black flex-1">
                  {item.name}, {item.area}
                </h2>
                <Link href={`/restaurants/create?id=${item.id}`}>
                  <button
                    onClick={() => setRestaurant(item)}
                    className="rounded-md py-3 px-5 bg-fuviiblue text-white flex gap-2 items-center justify-center"
                  >
                    <AiOutlineEdit size={16} />
                    Edit / Update
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
