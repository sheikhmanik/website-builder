"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Business } from "../types";
import { Brand } from "../types/prisma";
import { useRestaurant } from "../context/restaurant_context";
import { useUser } from "@/context/user_context";
import { useAuth } from "../context/auth_context";
import { getBusinessesWithBrands, postBrand, postBusiness } from "../api";
import { AiOutlineEdit } from "react-icons/ai";
import { BiPlus } from "react-icons/bi";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Modal from "../components/modal";
import axios from "axios";
import { image } from "html2canvas/dist/types/css/types/image";
import { getS3UploadUrl } from "../../website-builder/demo/components/utils/s3Upload";

export default function ManageBusiness() {
  const [loading, setLoading] = useState(false);
  const [loadText, setLoadText] = useState("Loading...");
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
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [showCreatePage, setShowCreatePage] = useState(false);

  const [query, setQuery] = useState("");
  const [description, setDescription] = useState("");
  const [place, setPlace] = useState<{
    description: string;
    place_id: string;
  } | null>(null);

  const [results, setResults] = useState<
    Array<{ description: string; place_id: string }>
  >([]);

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

  useEffect(() => {
    // Search via API with debounce
    const delayDebounceFn = setTimeout(() => {
      if (query.length > 2) {
        doAutoComplete(query);
      } else {
        doAutoComplete(null);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const doAutoComplete = async (input: string | null) => {
    if (!input) {
      setResults([]);
      return;
    }

    try {
      const { data } = await axios.get(
        `https://aiagent.fuvii.com/autocomplete?input_text=${input}`,
        {
          headers: { "ngrok-skip-browser-warning": "1" },
        }
      );
      if (data) {
        setResults(data);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.error("Error fetching autocomplete results:", error);
    }
  };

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

  const onPostBusiness = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!businessName.trim()) {
      toast("Please enter valid business name", { type: "error" });
      return;
    }

    setLoading(true);
    await postBusiness({
      id: data?.[0]?.id || null,
      name: businessName,
      userId: token!,
    });
    setOpenBusinessModal(false);
    loadUserBusiness();
  };

  const onPostBrand = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!brandName.trim()) {
      toast("Please enter valid brand name", { type: "error" });
      return;
    }

    setLoading(true);
    await postBrand({
      id: selectedBrand?.id || "",
      businessId: data?.[0]?.id || "",
      name: brandName,
    });
    setOpenBrandModal(false);
    loadUserBusiness();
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
    push(
      `/dashboard/business/restaurant?businessId=${
        data?.filter((b) => b.id == businessId)?.[0].id
      }&businessName=${
        data?.filter((b) => b.id == businessId)?.[0].name
      }&brandId=${brandId}&brandName=${
        data
          ?.filter((b) => b.id == businessId)?.[0]
          ?.brands.filter((item: any) => item.id === brandId)[0].name
      }`
    );
  };

  const uploadImageToS3 = async (photoUrl: string) => {
    const pts = photoUrl.split("=");
    const resp = await axios
      .post("https://api.fuvii.com/image/download", {
        image: `${pts[0]}=w800-h800`,
      })
      .catch((err) => {
        console.log("error in getting image from Google");
      });

    return resp?.data?.message;
  };

  // Upload base64 image to S3
  const uploadBase64Image = async (base64Data: string) => {
    try {
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: "image/jpeg" });
      const uploadUrl = await getS3UploadUrl(".jpg");

      if (uploadUrl.url) {
        // Convert to Blob
        const filename = `${uploadUrl.fileName}.jpg`;

        // Upload via PUT request
        const response = await fetch(uploadUrl.url, {
          method: "PUT",
          headers: {
            "Content-Type": "image/jpeg",
          },
          body: blob,
        });

        return `https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/${filename}`;
      }
    } catch (e) {}

    return null;
  };

  const generatedSlug = (name: string) => {
    const trash = /[^0-9a-z]/gi;
    return name.replace(trash, " ").trim().replace(/\s+/g, "-").toLowerCase();
  };

  const getRestaurantDetails = async () => {
    setLoading(true);
    setLoadText("Getting restaurant details...");
    const { data } = await axios.get(
      `https://aiagent.fuvii.com/restaurant-details?place_id=${place?.place_id}`
    );

    setLoadText("Getting location details..");
    const imgResp = await axios.post(
      `https://aiagent.fuvii.com/competition/placedetails`,
      {
        place_id: place?.place_id,
      }
    );

    if (data.additional_info) {
      // Get restaurant details json
      // Update to S3
      let mainImage = null;
      if (imgResp?.data?.mainImage) {
        mainImage = await uploadImageToS3(imgResp?.data?.mainImage);
      }

      let otherImages = [];
      if (imgResp?.data?.otherImages) {
        otherImages = await Promise.all(
          imgResp?.data?.otherImages.map((p: string) => uploadImageToS3(p))
        );
      }

      const jsonData = {
        aboutus: data.additional_info.what_we_stand_for,
        contactus: {
          address: data.additional_info.formatted_address,
          number: data.additional_info.formatted_phone_number,
        },
        banner: mainImage,
        otherImages: otherImages,
        header: `Welcome to ${data.additional_info?.name}!`,
        subHeader: data.additional_info?.tagline,
        faqs: data.additional_info?.faq?.map((f: any) => ({
          question: f.question,
          answer: f.answer,
        })),
        reviews: data.additional_info?.reviews?.map((r: any, idx: number) => ({
          id: idx + 1,
          rating: r.rating,
          title: r.author_name,
          review: r.text,
        })),
        topDishes: data.additional_info?.dishes_list
          ?.filter((d: any) => !d.dish.toLowerCase().includes("chef"))
          .map((d: any, idx: number) => ({
            id: idx + 1,
            name: d.dish,
            description: d.description,
          })),
        dishProfiles: [],
      };

      /**
       * dishProfiles = {
       * slug, dishName, overview, cookingStyleAndUniqueness, pairingSuggestions, customerFavoritesAndRecognition, ingredients
       * }
       */

      setLoadText("Generating top items profile...");
      const selected = restaurants.find((r) => r.id == restaurantId);
      if (selected) {
        const resp = await axios.post(
          "https:/aiagent.fuvii.com/generate-dish-profiles",
          {
            restaurant: {
              id: selected.id,
              name: selected.name,
              area: selected.area,
              city: selected.city,
            },
            menuHighlights: jsonData.topDishes.map((d: any) => d.name),
          }
        );

        if (resp?.data?.dishProfiles) {
          jsonData.dishProfiles = resp?.data?.dishProfiles.map((item: any) => ({
            ...item,
            slug: generatedSlug(item.dishName),
            images: [],
          }));

          // Gerenare images
          for (let i = 0; i < jsonData.topDishes.length; i++) {
            const dishName = jsonData.topDishes[i].name;
            const ex = jsonData.dishProfiles.findIndex(
              (p: any) => p.slug == generatedSlug(dishName)
            );
            if (ex >= 0) {
              setLoadText(`Getting images for ${dishName}...`);
              const imgresp = await axios.post(
                "https:/aiagent.fuvii.com/generate-dish-images",
                {
                  dish_name: dishName,
                  num_images: 3,
                }
              );

              if (imgresp?.data?.generated_images?.length > 0) {
                // (jsonData.dishProfiles[ex] as any).images =
                //   imgresp?.data?.generated_images;
                const s3Images = [];
                for (let j = 0; j < imgresp.data.generated_images.length; j++) {
                  const imgUrl = await uploadBase64Image(
                    imgresp.data.generated_images[i]
                  );
                  s3Images.push(imgUrl);
                }

                (jsonData.dishProfiles[ex] as any).images = s3Images;
              }
            }
          }
        }
      }

      // Save places_info
      await axios.post("https://api.fuvii.com/restaurant/page/json/update", {
        restaurantId,
        jsonData: jsonData,
      });
      //setShowDemo(true);
      toast.success("Restaurant page sucessfully created");
      setRestaurantId(null);
      setShowCreatePage(false);
    } else {
      alert("Something went wrong. Please try again.");
      setPlace(null);
    }
    setLoading(false);
  };

  return (
    <div>
      <h3 className="text-[15px] font-semibold">Manage Business</h3>
      <div className="flex flex-col sm:flex-row gap-5 mt-5">
        <div className="flex-1 border-solid border-[1px] border-[#aaa] shadow-lg p-5 rounded-md bg-white max-h-[300px] overflow-auto">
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
        <div className="flex-1 border-solid border-[1px] border-[#aaa] shadow-lg p-5 rounded-md bg-white max-h-[300px] overflow-auto">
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
        <div className="flex-1 border-solid border-[1px] border-[#aaa] shadow-lg p-5 rounded-md bg-white max-h-[300px] overflow-auto">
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

      <div className="mt-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <h3 className="text-xl flex-1">Available / Existing Stores</h3>
        </div>
        <div className="grid grid-cols-2 mt-5 gap-5">
          {/* {
            restaurants?.length == 0 && <Link href="/restaurants/migrate">Migrate Data</Link>
          } */}
          {restaurants?.map((item) => (
            <div
              key={item.id}
              className="w-full border-solid border-[#bbb] border-[1px] rounded-md p-5 bg-white"
            >
              <div className="flex flex-row">
                <div className="flex-1">
                  <h2 className="font-bold text-lg text-black">{item.name}</h2>
                  <p>{item.area}</p>
                </div>
                <Link href={`/dashboard/business/restaurant/?id=${item.id}`}>
                  <button
                    onClick={() => setRestaurant(item)}
                    className="rounded-md py-3 px-5 bg-fuviiblue text-white flex gap-2 items-center justify-center"
                  >
                    <AiOutlineEdit size={16} />
                    Edit / Update
                  </button>
                </Link>
              </div>
              <button
                onClick={() => {
                  setRestaurantId(item.id);
                  setShowCreatePage(true);
                }}
                className="text-xs text-fuviiblue underline mt-1.5"
              >
                Click to Create Restaurant Page
              </button>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={showCreatePage}
        onClose={() => {
          setRestaurantId(null);
          setShowCreatePage(false);
        }}
      >
        <div className="p-10">
          <h2 className="text-lg text-black font-bold">
            Create Restaurant Page for{" "}
            {restaurants.find((r) => r.id == restaurantId)?.name}
          </h2>
          <p className="text-base">
            {restaurants.find((r) => r.id == restaurantId)?.area}
          </p>

          <div className="flex flex-col items-center justify-center w-full max-w-2xl gap-5 p-7 rounded-2xl shadow-2xl mt-5">
            {place ? (
              <div>
                <p className="text-left text-base font-medium">
                  Selected Restaurant:
                </p>
                <p className="text-left text-base">{place.description}</p>
                <button
                  onClick={() => setPlace(null)}
                  className="text-sm text-fuviiblue underline text-left block mt-2"
                >
                  Change Restaurant
                </button>
              </div>
            ) : (
              <input
                type="text"
                placeholder="Enter Your Restaurant Name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="px-4 py-3 rounded-xl border outline-0 w-full"
              />
            )}
            {results.length > 0 && (
              <div className="w-full max-h-72 overflow-y-auto border border-[#999999] rounded-xl">
                {results.map((item) => (
                  <div
                    key={item.place_id}
                    onClick={async () => {
                      setQuery("");
                      setPlace(item);
                    }}
                    className="p-4 border-b border-[#999999] cursor-pointer hover:bg-gray-300 "
                  >
                    {item.description}
                  </div>
                ))}
              </div>
            )}
            {/* <textarea
            placeholder="Describe Your Restaurant e.g. Fine dining restaurant, Casual dining restaurant, Cloud Kitchen etc."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="px-4 py-2 rounded-xl border outline-0 w-full resize-none h-32"
          /> */}
            <button
              //href="/website-builder/demo"
              onClick={() => {
                if (loading) return;
                getRestaurantDetails();
              }}
              className="flex items-center justify-center w-full py-3 bg-[#7061F0] text-white rounded-xl font-bold text-xl"
            >
              {loading ? loadText ?? "Loading..." : "Create Page Now"}
            </button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={openBusinessModal} onClose={setOpenBusinessModal}>
        <div className="p-10">
          <h2 className="text-lg text-black font-bold">
            Create / Update Business
          </h2>

          <div className="mt-10">
            <form
              method="post"
              action=""
              autoComplete="off"
              onSubmit={(e) => onPostBusiness(e)}
            >
              <p className="font-normal text-base">Enter Business Name</p>
              <input
                type="text"
                placeholder="Business Name"
                className="border-solid border-[1px] border-[#bbb] rounded-md text-lg p-4 w-[60%] mt-2"
                autoFocus
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
              />
              <button
                type="submit"
                className="bg-primary text-white uppercase text-base px-5 py-5 rounded-md"
              >
                {data && data.length > 0 ? "Save Changes" : "Create Business"}
              </button>
            </form>
          </div>
        </div>
      </Modal>

      <Modal isOpen={openBrandModal} onClose={setOpenBrandModal}>
        <div className="p-10">
          <h2 className="text-lg text-black font-bold">
            Create / Update Brand
          </h2>

          <div className="mt-10">
            <form
              method="post"
              action=""
              autoComplete="off"
              onSubmit={(e) => onPostBrand(e)}
            >
              <p className="font-normal text-base">Enter Brand Name</p>
              <input
                type="text"
                placeholder="Brand Name"
                className="border-solid border-[1px] border-[#bbb] rounded-md text-lg p-4 w-[60%] mt-2"
                autoFocus
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
              />
              <button
                type="submit"
                className="bg-primary text-white uppercase text-base px-5 py-5 rounded-md"
              >
                {selectedBrand ? "Save Changes" : "Create Brand"}
              </button>
            </form>
          </div>
        </div>
      </Modal>
    </div>
  );
}
