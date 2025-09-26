"use client";
import { Brand, Business } from "@/types/prisma";
import useForm from "../../context/useform";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRestaurant } from "../../context/restaurant_context";
import { useRouter, useSearchParams } from "next/navigation";
import { HourInput } from "../../types";
import Loading from "../../components/loading";
import { getRestaurant } from "../../api";

const allInput: {
  name: //| "code"
  | "address"
    | "area"
    | "city"
    | "pincode"
    //| "upi"
    | "name"
    | "fssai"
    | "gst"
    | "contact";
  type: string;
  number_string?: true;
  optional?: boolean;
}[] = [
  { type: "text", name: "name" },
  //{ type: "text", name: "code", optional: true },
  { type: "email", name: "address" },
  { type: "text", name: "area" },
  { type: "text", name: "city" },
  { type: "text", name: "pincode" },
  { type: "text", name: "fssai", number_string: true, optional: true },
  { type: "text", name: "gst", number_string: true, optional: true },
  { type: "text", name: "contact", number_string: true, optional: true },
  //{ type: "text", name: "upi", number_string: true, optional: true },
];

const initialState = {
  name: "",
  code: "",
  address: "",
  area: "",
  city: "",
  pincode: "",
  upi: "",
  gst: "",
  fssai: "",
  contact: "",
};

export type BusinessWithBrands = Business & {
  brands: Brand[];
};

const weekdays = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

export default function EditRestaurant() {
  const { inputs, handleInputChange, setInputs } = useForm(initialState);
  const [selectedBusiness, setSelectedBusiness] =
    useState<BusinessWithBrands | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(false);
  const [hours, setHours] = useState<HourInput[]>([]);
  const { setRestaurant, restaurants, restaurant } = useRestaurant();
  const query = useSearchParams();
  const { push, back } = useRouter();
  const initDataFetched = useRef(false);

  const storeId = query.get("id");
  //   const { businessId, businessName, brandId, brandName } = query;

  useEffect(() => {
    if (!storeId || !restaurant) return;
    //console.log("storeId == " + storeId);
    if (initDataFetched.current) return;
    initDataFetched.current = true;

    (async () => {
      const data: any = await getRestaurant({
        brandId: restaurant.brandId,
        restaurantId: storeId as string,
      });

      if (data) {
        setSelectedBusiness(data.brand.business);
        setSelectedBrand(data.brand);
        setInputs({
          name: data.name,
          code: "",
          address: data.address || "",
          area: data.area || "",
          city: data.city || "",
          pincode: "",
          upi: "",
          gst: "",
          fssai: "",
          contact: data.phone || "",
        });
      }
    })();
  }, [storeId, restaurant]);

  //   useEffect(() => {
  //     if (businessId && businessName) {
  //       setSelectedBusiness({
  //         id: businessId as string,
  //         name: businessName as string,
  //         address: "",
  //         country: "",
  //         city: "",
  //         zipcode: "",
  //         createdAt: new Date(),
  //         updatedAt: new Date(),
  //         emailCredits: 0,
  //         smsCredits: 0,
  //         brands: [
  //           {
  //             id: brandId as string,
  //             name: brandName as string,
  //             businessId: businessId as string,
  //             createdAt: new Date(),
  //             updatedAt: new Date(),
  //           },
  //         ],
  //       });
  //     }

  //     if (brandId && brandName) {
  //       setSelectedBrand({
  //         id: brandId as string,
  //         name: brandName as string,
  //         businessId: businessId as string,
  //         createdAt: new Date(),
  //         updatedAt: new Date(),
  //       });
  //     }
  //   }, [businessId, businessName, brandId, brandName]);

  const canSubmit = useMemo(() => {
    const { name, address } = inputs;

    return !!(name && address && selectedBrand);
  }, [inputs, selectedBrand]);

  const handleRestaurant = async () => {
    if (loading) return;
    if (!canSubmit || !selectedBrand) {
      return alert("Please fill up the form properly");
    }
    setLoading(true);

    const {
      upi,
      address,
      name,
      code,
      fssai,
      gst,
      contact,
      area,
      city,
      pincode,
    } = inputs;

    try {
      //   const data = await postRestaurant({
      //     input: {
      //       id: storeId as string,
      //       address,
      //       area,
      //       city,
      //       pincode,
      //       hours,
      //       name,
      //       code,
      //       contact,
      //       fssai,
      //       gst,
      //       upi,
      //     },
      //     brandId: selectedBrand.id,
      //   });
      //   if (!storeId) setRestaurants((p) => [data, ...p]);
      //   else
      //     setRestaurants(
      //       restaurants.map((p) => {
      //         if (p.id === data.id) return data;
      //         return p;
      //       })
      //     );
      //   setRestaurant(data);
      //   push("/restaurants");
      //   setInputs(initialState);
    } catch (error) {
      //   notify(error);
    }
    setLoading(false);
  };

  return (
    <div>
      <h3 className="text-[15px] font-semibold">Add Edit Restaurant</h3>

      <div className="h-full flex flex-col mt-5">
        {loading && <Loading loading={true} />}
        <div className="grid gap-4 overflow-auto">
          <div className="flex flex-row gap-5">
            <p className="font-normal text-lg text-black">Selected Brand:</p>
            <p className="font-bold text-lg text-black">
              {selectedBrand?.name}
            </p>
          </div>
          <div className="grid max-w-3xl">
            {allInput.map(({ name, type, optional }, i) => (
              <label htmlFor={name} key={i} className="mb-2">
                <p className="capitalize text-[15px] mb-1 mt-4 drop-shadow-sm font-semibold text-slate">
                  Restaurant {name}{" "}
                  {!optional && <span className="text-red-600">*</span>}
                  {optional && <span>(Optional)</span>}
                </p>
                <input
                  onChange={handleInputChange}
                  className={`w-full rounded-md placeholder:capitalize placeholder:text-base text-base p-4 ${
                    !selectedBusiness || !selectedBrand
                      ? "bg-slate-200"
                      : "bg-white"
                  } shadow-lg border-solid border-[1px] border-[#bbb]`}
                  type={type}
                  placeholder={"Restaurant " + name}
                  disabled={!selectedBusiness || !selectedBrand}
                  name={name}
                  value={inputs[name]}
                />
              </label>
            ))}
            {/* <div className="w-96 mt-5 grid bg-white border-2 p-4 border-blue-400 border-dotted rounded-lg">
              <div className="flex items-center mb-3 ">
                <p className="font-semibold ">Restaurant Timings</p>
              </div>
              {weekdays.map((day) => (
                <CreateItemSessions setHours={setHours} key={day} day={day} />
              ))}
            </div> */}
            <button
              onClick={handleRestaurant}
              className={`mt-4 text-white font-bold rounded-md text-lg uppercase py-4 shadow-lg ${
                canSubmit ? "bg-primary" : "bg-gray-400"
              }`}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
