"use client";
import {
  createOffer,
  getS3UploadUrl,
  listOffers,
  uploadFileToS3,
} from "../../../api";
import DiscountSetup from "../../../components/discount_setup";
import Loading from "../../../components/loading";
import LocationCard from "../../../components/location_card";
import { useRestaurant } from "../../../context/restaurant_context";
import { DiscountSetupData, OfferData } from "../../../types";
import { useSearchParams } from "next/navigation";
import { FC, useEffect, useState } from "react";
import { IoCheckmark } from "react-icons/io5";
import { toast } from "react-toastify";

type Props = {};

const ManageOffer_OrderDiscount: FC<Props> = () => {
  const [loading, setLoading] = useState(false);
  const [getDiscountProps, setGetDicountProps] = useState(false);
  const [offers, setOffers] = useState<OfferData[]>([]);
  const { restaurant } = useRestaurant();
  const qyeryParams = useSearchParams();

  // Offer attributes
  const [id, setId] = useState(qyeryParams.get("id"));
  const [amountBasedDiscountId, setAmountBasedDiscountId] = useState("");
  const [referralLoyaltyId, setReferralLoyaltyId] = useState("");
  const [name, setName] = useState("");
  const [description, setDesciption] = useState("");
  const [minOrderValue, setMinOrderValue] = useState(0);
  const [discountType, setDiscountType] = useState<"percentage" | "flat">(
    "percentage"
  );
  const [capping, setCapping] = useState(0);
  const [discountValue, setDiscountValue] = useState(0);
  const [setupInitValues, setSetupInitValues] = useState<DiscountSetupData>({
    noOrderLimit: true,
    maxOrderLimit: 0,
    resetMaxOrders: false,
    enableForAllTypes: true,
    enableForAllDays: true,
    enableHappyHours: false,
    enableNeverExpire: true,
    allowMultiDiscount: false,
    discountStatus: false,
    isForNewCustomers: false,
    isForRepeatedCustomers: true,
    selectedOrderTypes: [],
    selectedWeekDays: [],
    allowReferral: false,
    referralType: "default",
  });

  useEffect(() => {
    if (id && restaurant) {
      // Get specific offer details
      (async () => {
        setLoading(true);
        const resp = await listOffers({
          restaurantId: restaurant.id,
          groupDiscount: false,
          id: id as string,
        });
        if (resp.item?.offers) {
          setOffers(resp.item.offers);
        }
        setLoading(false);
      })();
    }
  }, [id, restaurant]);

  useEffect(() => {
    if (offers.length > 0) {
      offers.forEach((item) => {
        setId(item.offer.id || "");
        setName(item.offer.name);
        setDesciption(item.offer.description ?? "");

        setSetupInitValues({
          noOrderLimit: !item.offer.maxOrderLimit,
          maxOrderLimit: item.offer.maxOrderLimit,
          resetMaxOrders: false,
          enableForAllTypes: true,
          enableForAllDays: item.offer.allDays,
          enableHappyHours: false,
          enableNeverExpire: item.offer.neverExpire,
          allowMultiDiscount: item.offer.allowMultiDiscount,
          discountStatus: item.offer.isOn,
          isForNewCustomers: item.offer.isForNewCustomers,
          isForRepeatedCustomers: item.offer.isForRepeatedCustomers,
          allowReferral: item.offer.allowReferral ?? false,
          referralType: item.offer.referralRewardType ?? "custom",
          ReferralLoyalty: {
            rewardType: item.offer.ReferralLoyalty?.[0]?.rewardType || null,
            loyalty: {
              spendAmount: item.offer.ReferralLoyalty?.[0]?.spendAmount ?? 0,
              loyaltyPoints:
                item.offer.ReferralLoyalty?.[0]?.loyaltyPoints ?? 0,
            },
            discountType:
              item.offer.ReferralLoyalty?.[0]?.discountType ?? "percentage",
            discountValue: item.offer.ReferralLoyalty?.[0]?.discountValue ?? 0,
            cashbackType:
              item.offer.ReferralLoyalty?.[0]?.cashbackType ?? "percentage",
            cashbackValue: item.offer.ReferralLoyalty?.[0]?.cashbackValue ?? 0,
            freeItem: item.offer.ReferralLoyalty?.[0]?.item
              ? [item.offer.ReferralLoyalty?.[0]?.item]
              : [],
          },
          selectedOrderTypes: [],
          selectedWeekDays: [],
        });

        if (item.offer.offerType == "amountBasedDiscount") {
          setAmountBasedDiscountId(
            item.offer.amountBasedDiscount?.[0]?.id || ""
          );
          setMinOrderValue(
            item.offer.amountBasedDiscount?.[0]?.minOrderValue || 0
          );
          setDiscountType(
            item.offer.amountBasedDiscount?.[0]?.discountType || "percentage"
          );
          setDiscountValue(
            item.offer.amountBasedDiscount?.[0]?.discountValue || 0
          );
          setCapping(item.offer.amountBasedDiscount?.[0]?.capping || 0);
        }

        if (item.offer.ReferralLoyalty) {
          setReferralLoyaltyId(item.offer.ReferralLoyalty?.[0]?.id || "");
        }
      });
    }
  }, [offers]);

  const handleDiscountProps = async (payload: DiscountSetupData) => {
    //console.log(payload);
    setGetDicountProps(false);
    if (!restaurant) return;

    // Upload photos
    const offerPhotos: string[] = [];
    if ((payload.photos?.length ?? 0) > 0) {
      const ext = ".jpg";
      for (let i = 0; i < (payload.photos?.length ?? 0); i++) {
        const uploadUrl = await getS3UploadUrl(ext ? ext : ".jpg");
        if (uploadUrl.url) {
          const imageUrl = await uploadFileToS3(
            uploadUrl.url,
            `${uploadUrl.fileName}${ext}`,
            payload.photos?.[i] ?? null
          );
          if (imageUrl) {
            offerPhotos.push(imageUrl);
          }
        }
      }
    }

    // Upload videos
    const offerVideos: string[] = [];
    if ((payload.videos?.length ?? 0) > 0) {
      const ext = ".mp4";
      for (let i = 0; i < (payload.videos?.length ?? 0); i++) {
        const uploadUrl = await getS3UploadUrl(ext ? ext : ".mp4");
        if (uploadUrl.url) {
          const imageUrl = await uploadFileToS3(
            uploadUrl.url,
            `${uploadUrl.fileName}${ext}`,
            payload.videos?.[i] ?? null
          );
          if (imageUrl) {
            offerVideos.push(imageUrl);
          }
        }
      }
    }

    // Youtybe or instagram videos
    if ((payload.embeds?.length ?? 0) > 0) {
      payload.embeds?.forEach((video) => {
        offerVideos.push(video.replace("watch?v=", "embed/"));
      });
    }

    const postPayload: OfferData["offer"] = {
      id: id ? (id as string) : undefined,
      name,
      description,
      brandId: restaurant?.brandId,
      isOn: payload.discountStatus,
      isForNewCustomers: payload.isForNewCustomers,
      isForRepeatedCustomers: payload.isForRepeatedCustomers,
      orderTypes: payload.selectedOrderTypes,
      restaurants: [
        {
          restaurantId: restaurant.id,
        },
      ],
      photos: offerPhotos,
      videos: offerVideos,
      offerType: "amountBasedDiscount",
      neverExpire: payload.enableNeverExpire,
      maxOrderLimit: payload.maxOrderLimit,
      allDays: payload.enableForAllDays,
      allowMultiDiscount: payload.allowMultiDiscount,
      allowReferral: payload.allowReferral,
      referralRewardType: payload.referralType,
      groupDiscount: false,
      offerWeekDays: payload.selectedWeekDays.map((e) => {
        if (e == "Sunday") {
          return 0;
        } else if (e == "Monday") {
          return 1;
        } else if (e == "Tuesday") {
          return 2;
        } else if (e == "Wednesday") {
          return 3;
        } else if (e == "Thursday") {
          return 4;
        } else if (e == "Friday") {
          return 5;
        } else {
          return 6;
        }
      }),
      amountBasedDiscount: [
        {
          id: amountBasedDiscountId,
          minOrderValue,
          discountType,
          discountValue,
          capping,
          groupDisocunt: false,
        },
      ],
      ReferralLoyalty: [
        {
          id: referralLoyaltyId ? (referralLoyaltyId as string) : undefined,
          loyaltyFor: "referrer",
          rewardType: payload.ReferralLoyalty?.rewardType,
          loyaltyPoints: payload.ReferralLoyalty?.loyalty.loyaltyPoints ?? 0,
          spendAmount: payload.ReferralLoyalty?.loyalty.spendAmount ?? 0,
          discountType: payload.ReferralLoyalty?.discountType,
          discountValue: payload.ReferralLoyalty?.discountValue ?? 0,
          cashbackType: payload.ReferralLoyalty?.cashbackType,
          cashbackValue: payload.ReferralLoyalty?.cashbackValue ?? 0,
          freeItemId: payload.ReferralLoyalty?.freeItem?.[0]?.id,
        },
      ],
    };

    setLoading(true);
    const resp = await createOffer(postPayload);
    if (resp["message"] == "failed") {
      toast("Request failed. Please try again.", { type: "error" });
    } else {
      setId(resp["id"]);
      toast("Changes successfully updated", { type: "success" });
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="w-full">
        <div className="flex flex-row gap-5 w-full">
          <div className="flex-1">
            <div className="flex flex-row gap-3 items-center">
              <h2 className="text-xl font-bold flex-1">
                <span>Order value based discounts</span>
                <p className="font-normal text-xs mt-1">
                  Setup flat or percentage discounts based on the order value.
                </p>
              </h2>
              <LocationCard />
            </div>
            <form
              method="post"
              action=""
              onSubmit={(e) => {
                e.preventDefault();
                setGetDicountProps(true);
              }}
            >
              <div className="flex flex-col max-w-[450px] gap-5 mt-7">
                <div>
                  <p className="font-semibold text-sm">
                    Discount / Offer Title
                  </p>
                  <input
                    type="text"
                    value={name}
                    required
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Set discount / offer title"
                    className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                  />
                </div>
                <div>
                  <p className="font-semibold text-sm">
                    Discount / Offer Description (optional)
                  </p>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDesciption(e.target.value)}
                    placeholder="Set discount / offer description"
                    className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                  />
                </div>
                <div>
                  <p className="font-semibold text-sm">Minimum Order Value</p>
                  <input
                    type="number"
                    value={minOrderValue || ""}
                    onChange={(e) => setMinOrderValue(+e.target.value)}
                    placeholder="Set min. order value"
                    className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                  />
                </div>
                <div>
                  <p className="font-semibold text-sm">Discount Value Type</p>
                  <div className="flex flex-row gap-3 mt-3">
                    <button
                      type="button"
                      onClick={() => setDiscountType("percentage")}
                      className={`flex flex-row gap-3 items-center ${
                        discountType == "percentage"
                          ? "bg-fuviiblue text-white"
                          : "bg-white text-black"
                      } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                    >
                      {discountType == "percentage" && (
                        <IoCheckmark size={23} color="#fff" />
                      )}
                      <span>Percentage</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDiscountType("flat")}
                      className={`flex flex-row gap-3 items-center ${
                        discountType == "flat"
                          ? "bg-fuviiblue text-white"
                          : "bg-white text-black"
                      } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
                    >
                      {discountType == "flat" && (
                        <IoCheckmark size={23} color="#fff" />
                      )}
                      <span>Flat Amount</span>
                    </button>
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-sm">Set Discount Value</p>
                  <input
                    type="number"
                    value={discountValue || ""}
                    required
                    onChange={(e) => setDiscountValue(+e.target.value)}
                    placeholder="Set Discount Value"
                    className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                  />
                </div>
                <div>
                  <p className="font-semibold text-sm">
                    Set cap value for this discount / offer
                  </p>
                  <input
                    type="number"
                    value={capping || ""}
                    onChange={(e) => setCapping(+e.target.value)}
                    placeholder="Set max. discount value"
                    className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                  />
                </div>
                <DiscountSetup
                  {...{
                    offerId: id ?? undefined,
                    initValues: setupInitValues,
                    returnValues: getDiscountProps,
                    onReturnValueCallback: handleDiscountProps,
                  }}
                />
                <button
                  type="submit"
                  className="w-full text-sm font-semibold text-white bg-fuviiblue rounded-md py-4"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Loading loading={loading} />
    </div>
  );
};

export default ManageOffer_OrderDiscount;
