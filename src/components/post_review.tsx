"use client";

import {
  getPostReviewData,
  getRestaurantMenu,
  getUploadUrl,
  postReview,
} from "@/api";
import CapturePhoto from "@/components/capture_photo";
import StarRating from "@/components/star_rating";
import TakeVideo from "@/components/take_video";
import { useUser } from "@/context/user_context";
import {
  FeedbackInput,
  PostReviewData,
  RestaurantItem,
  RestaurantMenu,
} from "@/types";
import axios from "axios";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaCamera, FaCheck } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { MdVideoCameraFront } from "react-icons/md";
import { toast } from "react-toastify";
//import Logo from "@/assets/images/visesham_logo.png";
import moment from "moment";
import Loading from "./shimmer_loading";
import Auth from "./auth";
import { IoIosSearch } from "react-icons/io";
import ItemSearchPopup from "./item_search_popup";

export default function PostReview() {
  //const searchParams = useSearchParams();
  const restaurantId = "cm2yr7k0b05lzu078hao7ngxv";
  const brandId = "cm1wdlft100a5u0j8w7dke35y";
  const posId = "";
  const orderId = "";

  const [showSignup, setShowSignup] = useState(false);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  const [items, setItems] = useState<
    {
      id: string;
      name: string;
      erpId?: string;
      posId?: string;
    }[]
  >([]);
  const [overallRatings, setOverallRatings] = useState(0);
  const [showItemSearch, setShowItemSearch] = useState(false);
  const [selectedItems, setSelectedItems] = useState<
    { id: string; name: string }[]
  >([]);
  const [itemRatings, setItemRatings] = useState<Record<string, number>>({});
  const [posSaleId, setPosSaleId] = useState<string | null>(null);
  const [orderedAt, setOrderedAt] = useState<string | null>(null);
  const [capturedImages, setCapturedImages] = useState<
    {
      type: string;
      itemId?: string;
      photo: any;
    }[]
  >([]);
  const [capturedVideos, setCapturedVideos] = useState<any[]>([]);

  const [postText, setPostText] = useState("");
  const [service, setService] = useState<number | null>(null);
  const [ambience, setAmbience] = useState<number | null>(null);
  const [valueForMoney, setValueForMoney] = useState<number | null>(null);
  const [parking, setParking] = useState<string | null>(null);
  const [pricePerPerson, setPricePerPerson] = useState<number | null>(null);
  const [reviewData, setReviewData] = useState<PostReviewData | null>(null);
  const [capturePhoto, setCapturePhoto] = useState(false);
  const [captureVideo, setCaptureVideo] = useState(false);
  const [loading, setLoading] = useState(true);
  const { userId, userName, setPopupLogin } = useUser();
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    loadMenu();
  }, [restaurantId, brandId]);

  useEffect(() => {
    if (!restaurant) return;

    const getReviewData = async () => {
      const resp = await getPostReviewData();
      setReviewData(resp);
    };

    getReviewData();
  }, [restaurant]);

  useEffect(() => {
    if (items.length === 0 || !orderId) return;

    const loadOrderDetails = async () => {
      //   const sale = await axios.get(
      //     `https://cloudposapi.possier.com/einvoice/get/${orderId}`
      //   );

      //   if (sale && sale.data && sale.data?.id) {
      const resp = await axios.get(
        `https://cloudposapi.possier.com/restaurants/${restaurantId}/orders/${orderId}`
      );

      if (resp?.data?.id) {
        setPosSaleId(resp.data.id);
        setOrderedAt(moment(resp.data.createdAt).format("DD-MM-YYYY, h:mm a"));
        const orderedItems: { id: string; name: string }[] = [];
        resp.data.items.forEach((item: any) => {
          const mi = items.find(
            (fi) => fi.posId == item.item.id || fi.erpId == item.item.id
          );
          if (mi && !mi.name.toLowerCase().includes("water")) {
            orderedItems.push({
              id: mi.id,
              name: mi.name,
            });
          }
        });
        setSelectedItems(orderedItems);
      }
      //}
    };

    loadOrderDetails();
  }, [items, orderId]);

  const loadMenu = async () => {
    const resp: {
      restaurant: RestaurantItem;
      items: RestaurantMenu[];
    } = await getRestaurantMenu(restaurantId, brandId);
    if (resp?.items?.length) {
      const menuItems: {
        id: string;
        name: string;
        erpId?: string;
        posId?: string;
      }[] = [];
      resp.items.forEach((item) => {
        item.items.forEach((menuItem) => {
          menuItems.push({
            id: menuItem.id,
            name: menuItem.name,
            //erpId: menuItem.erpId,
            //posId: menuItem.posId,
          });
        });
      });
      setItems(menuItems);
      setRestaurant(resp.restaurant);
    }
    setLoading(false);
  };

  if (loading) {
    return <Loading />;
  }

  // if (showSuccess) {
  //   return (
  //     <div className="w-full p-4 bg-fuviigreen/50">
  //       <div className="w-full max-w-3xl mx-auto">
  //         <h2 className="text-xl font-semibold text-black">
  //           Give Your Feedback / Review
  //         </h2>
  //         <div className="flex flex-col gap-5 mt-3">
  //           <div className="bg-white rounded-xl p-4">
  //             <img
  //               src={"/images/fuvii.png"}
  //               alt={restaurant?.name || "Logo"}
  //               width={100}
  //               height={100}
  //               className="h-[50px] w-auto mx-auto"
  //             />
  //             <h2 className="text-xl font-bold text-center mt-3">
  //               {restaurant?.name}
  //             </h2>
  //             <p className="text-sm font-normal text-center">
  //               {restaurant?.location}
  //             </p>
  //           </div>

  //           <div className="bg-white rounded-xl p-4">
  //             <h3 className="text-lg font-semibold">Thank you</h3>
  //             <p className="text-base">
  //               Thank you for your feedback. Your review has been submitted
  //               successfully.
  //             </p>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <>
      {userId ? (
        <>
          <div className="flex flex-col sm:flex-row items-center bg-black rounded-md px-5 py-3.5 mb-5">
            <div className="flex flex-col flex-1">
              <p className="text-lg font-medium text-white">
                You are in demo mode
              </p>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row items-center bg-black rounded-md px-5 py-3.5 mb-5">
            <div className="flex flex-col flex-1">
              <p className="text-lg font-medium text-white">
                You are in preview mode
              </p>
              <p className="text-sm text-white">
                Signup now to save your changes instantly
              </p>
            </div>
            <div className="flex flex-row items-center mt-2">
              <button
                onClick={() => setShowSignup(true)}
                className="bg-fuviiblue text-sm sm:text-lg text-white rounded-md font-medium px-5 py-2.5 cursor-pointer"
              >
                Free Signup
              </button>
              {/* <IoClose
                size={27}
                color="#fff"
                className="ml-5"
                onClick={() => onClose()}
              /> */}
            </div>
          </div>
        </>
      )}
      <div className="w-full p-4 bg-[#bad341]/50">
        <div className="w-full max-w-3xl mx-auto">
          <h2 className="text-xl font-semibold text-black">
            Give Your Feedback / Review
          </h2>
          <div className="flex flex-col gap-5 mt-3">
            <div className="bg-white rounded-xl p-4">
              <img
                src={"/images/fuvii.png"}
                alt={restaurant?.name || "Logo"}
                width={100}
                height={100}
                className="h-[50px] w-auto mx-auto"
              />
              <h2 className="text-xl font-bold text-center mt-3">
                Demo Restaurant
              </h2>
              <p className="text-sm font-normal text-center">Chennai</p>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h3 className="text-lg font-semibold">
                Overall rating of the store
              </h3>
              <div className="mt-1">
                <StarRating
                  size={34}
                  value={overallRatings}
                  enableRating={true}
                  onChangeRating={(newRating) => {
                    setOverallRatings(newRating);
                  }}
                />
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h3 className="text-lg font-semibold">
                Select your recommeded dishes here
              </h3>
              <button
                onClick={() => setShowItemSearch(true)}
                className="flex flex-row items-center mt-2 border-solid border-[1px] border-black/40 rounded-lg w-full py-3 text-left px-3"
              >
                <p className="text-sm text-[#999] flex-1">
                  Search & select menu items
                </p>
                <IoIosSearch size={20} color="#999" />
              </button>

              {selectedItems.length > 0 && (
                <div className="flex flex-col mt-2">
                  {selectedItems.map((si) => (
                    <div
                      className="flex flex-row items-center py-3 border-solid border-b-[1px] border-b-black/30"
                      key={si.id}
                    >
                      <p className="text-base font-semibold flex-1">
                        {si.name}
                      </p>
                      <StarRating
                        size={22}
                        value={itemRatings[si.id] || 0}
                        enableRating={true}
                        onChangeRating={(newRating) => {
                          setItemRatings((prev) => ({
                            ...prev,
                            [si.id]: newRating,
                          }));
                        }}
                      />
                      <IoClose
                        size={22}
                        color="#000"
                        className="ml-3"
                        onClick={() => {
                          setSelectedItems(
                            selectedItems.filter((mi) => mi.id != si.id)
                          );
                          setItemRatings((prev) => {
                            delete prev[si.id];
                            return prev;
                          });
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl p-4">
              <h3 className="text-lg font-semibold">Write your short review</h3>
              <p className="text-xs text-black/50">
                Max 2000 characters allowed
              </p>
              <textarea
                onChange={(e) => setPostText(e.target.value)}
                className="mt-2 border-solid border-[1px] border-black/40 rounded-md w-full py-3 text-left px-3 text-sm text-black"
                placeholder="Write your short review"
                rows={5}
              ></textarea>
            </div>

            <div className="flex flex-row items-center gap-5">
              <button
                className="flex-1 flex flex-col items-center bg-white cursor-pointer rounded-lg p-4"
                onClick={() => setCapturePhoto(true)}
              >
                <FaCamera size={35} color="#000" />
                <p className="text-sm font-semibold mt-1">Add Photo</p>
              </button>
              <button
                className="flex-1 flex flex-col items-center bg-white cursor-pointer rounded-lg p-4"
                onClick={() => setCaptureVideo(true)}
              >
                <MdVideoCameraFront size={35} color="#000" />
                <p className="text-sm font-semibold mt-1">Add Video</p>
              </button>
            </div>

            {capturedImages.length > 0 && (
              <div className="grid grid-cols-2 gap-5 bg-white rounded-lg p-5">
                {capturedImages.map((item, idx) => (
                  <div className="w-full aspect-[16/9]" key={idx}>
                    <Image
                      src={URL.createObjectURL(item.photo)}
                      alt=""
                      className="w-full h-full object-cover"
                      width={100}
                      height={100}
                    />
                    <button
                      className="text-xs text-fuviiblue underline"
                      onClick={() =>
                        setCapturedImages(
                          capturedImages.filter((ci, ciIdx) => ciIdx != idx)
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}

            {capturedVideos.length > 0 && (
              <div className="flex flex-col gap-3 bg-white rounded-lg p-5">
                {capturedVideos.map((item, idx) => (
                  <div className="w-full aspect-[16/9]" key={idx}>
                    <video
                      src={URL.createObjectURL(item)}
                      className="w-full h-auto"
                      muted
                      controls
                    />
                    <button
                      className="text-xs text-fuviiblue underline"
                      onClick={() =>
                        setCapturedVideos(
                          capturedVideos.filter((ci, ciIdx) => ciIdx != idx)
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="bg-white rounded-xl p-4">
              <h3 className="text-lg font-semibold">
                How is the service here?
              </h3>
              <p className="text-xs">Select an option below</p>
              <div className="mt-3 flex flex-col gap-3">
                {reviewData?.service?.map((item) => (
                  <button
                    onClick={() => setService(item.id)}
                    className={`border-solid border-[1px] border-black/40 rounded-md px-3 py-3 text-sm text-left ${
                      service == item.id
                        ? "bg-fuviiblue/20 font-semibold"
                        : "bg-white"
                    }`}
                    key={item.id}
                  >
                    {service == item.id && (
                      <FaCheck
                        size={15}
                        color="#000"
                        className="inline-block mr-2"
                      />
                    )}
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h3 className="text-lg font-semibold">
                How is the ambience here?
              </h3>
              <p className="text-xs">Select an option below</p>
              <div className="mt-3 flex flex-col gap-3">
                {reviewData?.ambience?.map((item) => (
                  <button
                    onClick={() => setAmbience(item.id)}
                    className={`border-solid border-[1px] border-black/40 rounded-md px-3 py-3 text-sm text-left ${
                      ambience == item.id
                        ? "bg-fuviiblue/20 font-semibold"
                        : "bg-white"
                    }`}
                    key={item.id}
                  >
                    {ambience == item.id && (
                      <FaCheck
                        size={15}
                        color="#000"
                        className="inline-block mr-2"
                      />
                    )}
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h3 className="text-lg font-semibold">Is it value for money?</h3>
              <p className="text-xs">Select an option below</p>
              <div className="mt-3 flex flex-col gap-3">
                {reviewData?.value_for_money?.map((item) => (
                  <button
                    onClick={() => setValueForMoney(item.id)}
                    className={`border-solid border-[1px] border-black/40 rounded-md px-3 py-3 text-sm text-left ${
                      valueForMoney == item.id
                        ? "bg-fuviiblue/20 font-semibold"
                        : "bg-white"
                    }`}
                    key={item.id}
                  >
                    {valueForMoney == item.id && (
                      <FaCheck
                        size={15}
                        color="#000"
                        className="inline-block mr-2"
                      />
                    )}
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h3 className="text-lg font-semibold">Parking availability</h3>
              <p className="text-xs">Select an option below</p>
              <div className="mt-3 flex flex-col gap-3">
                {reviewData?.parking?.map((item) => (
                  <button
                    onClick={() => setParking(item.id)}
                    className={`border-solid border-[1px] border-black/40 rounded-md px-3 py-3 text-sm text-left ${
                      parking == item.id
                        ? "bg-fuviiblue/20 font-semibold"
                        : "bg-white"
                    }`}
                    key={item.id}
                  >
                    {parking == item.id && (
                      <FaCheck
                        size={15}
                        color="#000"
                        className="inline-block mr-2"
                      />
                    )}
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* <div className="bg-white rounded-xl p-4">
            <h3 className="text-lg font-semibold">
              How much did you spend per person?
            </h3>
            <p className="text-xs">Select an option below</p>
            <div className="mt-3 flex flex-rpw flex-wrap gap-3">
              {reviewData?.pricing?.map((item) => (
                <button
                  onClick={() => setPricePerPerson(item.id)}
                  className={`border-solid border-[1px] border-black/40 rounded-md px-3 py-3 text-sm text-left ${
                    pricePerPerson == item.id
                      ? "bg-fuviiblue/20 font-semibold"
                      : "bg-white"
                  }`}
                  key={item.id}
                >
                  {pricePerPerson == item.id && (
                    <FaCheck
                      size={15}
                      color="#000"
                      className="inline-block mr-2"
                    />
                  )}
                  ₹{item.name}
                </button>
              ))}
            </div>
          </div> */}

            <button
              onClick={() => setShowSignup(true)}
              className="bg-green-700 py-3.5 text-base font-semibold text-white rounded-md"
            >
              Submit Review
            </button>
          </div>
        </div>

        {showItemSearch && (
          <ItemSearchPopup
            onClose={() => setShowItemSearch(false)}
            onSelectItem={(item) => {
              const ex = selectedItems.find((si) => si.id == item.id);
              if (!ex) {
                setSelectedItems([
                  ...selectedItems,
                  { id: item.id, name: item.name },
                ]);
              }
              setShowItemSearch(false);
            }}
          />
        )}

        {capturePhoto && (
          <CapturePhoto
            onClose={() => setCapturePhoto(false)}
            onCapturePhoto={(type, imageUrl) => {
              setCapturePhoto(false);
              // Set preview
              setCapturedImages([
                ...capturedImages,
                {
                  type,
                  photo: imageUrl,
                },
              ]);
            }}
          />
        )}

        {captureVideo && (
          <TakeVideo
            onClose={() => setCaptureVideo(false)}
            onCaptureVideo={(videoUrl) => {
              setCaptureVideo(false);
              // Set preview
              setCapturedVideos([...capturedVideos, videoUrl]);
            }}
          />
        )}
      </div>

      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </>
  );
}
