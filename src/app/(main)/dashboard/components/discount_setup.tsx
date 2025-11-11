"use client";
import { FC, useEffect, useMemo, useRef, useState } from "react";
import Switch from "./switch";
import { useRestaurant } from "../context/restaurant_context";
import { getOrderTypes, getRestaurantMenu, listReferralProgram } from "../api";
import {
  DiscountSetupData,
  LoyaltyData,
  OrderTypeData,
  ReferralProgramData,
  RestaurantMenu,
} from "../types";
import { IoCheckmark } from "react-icons/io5";
import { AiOutlineDelete } from "react-icons/ai";
import Image from "next/image";
//import ReferralProgramItem from "../referralprogram/referral_item";

type Props = {
  offerId?: string;
  initValues?: DiscountSetupData;
  returnValues: boolean;
  onReturnValueCallback: (payload: DiscountSetupData) => void;
};

const DiscountSetup: FC<Props> = ({
  offerId,
  returnValues,
  initValues,
  onReturnValueCallback,
}) => {
  const [noOrderLimit, setNoOrderLimit] = useState(true);
  const [maxOrderLimit, setMaxOrderLimit] = useState(0);
  const [resetMaxOrders, setResetMaxOrders] = useState(false);
  const [orderTypes, setOrderTypes] = useState<OrderTypeData[]>([]);
  const [enableForAllTypes, setEnableForAllTypes] = useState(true);
  const [enableForAllDays, setEnableForAllDays] = useState(true);
  const [enableHappyHours, setEnableHappyHours] = useState(false);
  const [enableNeverExpire, setEnableNeverExpire] = useState(true);
  const [allowMultiDiscount, setAllowMultiDiscount] = useState(false);
  const [discountStatus, setDiscountStatus] = useState(false);
  const [isForNewCustomers, setIsForNewCustomers] = useState(false);
  const [isForRepeatedCustomers, setIsForRepeatedCustomers] = useState(true);
  const [isForInactiveCustomers, setIsForInactiveCustomers] = useState(false);
  const [inactiveFor, setInactiveFor] = useState(0);
  const [allowReferral, setAllowReferral] = useState(false);
  const [referralType, setReferralType] = useState<"default" | "custom">(
    "default"
  );
  // const [referReward, setReferReward] = useState<{
  //   referrer: LoyaltyData;
  // }>({
  //   referrer: {
  //     discountType: "percentage",
  //     cashbackType: "percentage",
  //     loyalty: {
  //       spendAmount: 0,
  //       loyaltyPoints: 0,
  //     },
  //     rewardType: null,
  //     showItems: false,
  //   },
  // });
  const [referRewards, setReferRewards] = useState<
    {
      referrer: LoyaltyData;
    }[]
  >([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [fromTime, setFromTime] = useState("");
  const [toTime, setToTime] = useState("");
  const [selectedOrderTypes, setSelectedOrderTypes] = useState<string[]>([]);
  const [selectedWeekDays, setSelectedWeekDays] = useState<string[]>([]);
  const [menuItems, setMenuItems] = useState<RestaurantMenu[]>([]);
  const [banner, setBanner] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
  const [videoLink, setVideoLink] = useState("");
  const [defaultReferral, setDefaultReferral] = useState<ReferralProgramData[]>(
    []
  );
  const dataFetched = useRef(false);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;

    (async () => {
      const resp = await getOrderTypes(restaurant.brandId);
      setOrderTypes(resp);

      const menu = await getRestaurantMenu(restaurant.brandId, restaurant.id);
      setMenuItems(menu.items);

      // Load store level referral program
      const referralPros: ReferralProgramData[] = await listReferralProgram({
        restaurantId: restaurant.id,
      });

      const tmpDefaultPros: ReferralProgramData[] = [];
      const offerPros: ReferralProgramData[] = [];
      referralPros?.forEach((rp) => {
        if (!rp.offerId) {
          tmpDefaultPros.push(rp);
        } else if (offerId && rp.offerId == offerId) {
          offerPros.push(rp);
        }
      });

      setDefaultReferral(tmpDefaultPros);
      setReferRewards(
        offerPros.map((rp) => ({
          referrer: {
            id: rp.id,
            offerId: rp.offerId,
            title: rp.title,
            rewardType: rp.rewardType,
            discountType: rp.discountType,
            discountValue: rp.discountValue,
            cashbackType: rp.cashbackType,
            cashbackValue: rp.cashbackValue,
            loyalty: {
              spendAmount: rp.spendAmount,
              loyaltyPoints: rp.loyaltyPoints,
            },
            targetAmount: rp.targetAmount,
            freeItem: rp.item ? [rp.item] : [],
            showItems: false,
          },
        }))
      );
      // setOfferReferral(offerPros);
    })();
  }, [restaurant]);

  useEffect(() => {
    if (initValues) {
      setNoOrderLimit(initValues.noOrderLimit);
      setMaxOrderLimit(initValues.maxOrderLimit || 0);
      setResetMaxOrders(initValues.resetMaxOrders);
      setEnableForAllDays(initValues.enableForAllDays);
      setEnableForAllTypes(initValues.enableForAllTypes);
      setEnableHappyHours(initValues.enableHappyHours);
      setEnableNeverExpire(initValues.enableNeverExpire);
      setAllowMultiDiscount(initValues.allowMultiDiscount);
      setDiscountStatus(initValues.discountStatus);
      setIsForNewCustomers(initValues.isForNewCustomers);
      setIsForRepeatedCustomers(initValues.isForRepeatedCustomers);
      setIsForInactiveCustomers(initValues.isForInactiveCustomers ?? false);
      setInactiveFor(initValues.inactiveFor ?? 0);
      setSelectedWeekDays(initValues.selectedWeekDays);
      setSelectedOrderTypes(initValues.selectedOrderTypes);
      setAllowReferral(initValues.allowReferral ?? false);
      setReferralType(initValues.referralType ?? "default");
      // if (initValues.ReferralLoyalty) {
      //   setReferReward({
      //     referrer: initValues.ReferralLoyalty,
      //   });
      // }
    }
  }, [initValues]);

  useEffect(() => {
    if (!returnValues) return;
    onReturnValueCallback({
      noOrderLimit,
      maxOrderLimit,
      resetMaxOrders,
      enableForAllTypes,
      enableForAllDays,
      enableHappyHours,
      enableNeverExpire,
      allowMultiDiscount,
      discountStatus,
      isForNewCustomers,
      isForRepeatedCustomers,
      isForInactiveCustomers,
      inactiveFor,
      fromDate,
      toDate,
      fromTime,
      toTime,
      selectedOrderTypes,
      selectedWeekDays,
      allowReferral,
      referralType,
      // ReferralLoyalty: referReward.referrer,
      photos: banner,
      videos,
      embeds: videoLink ? [videoLink] : [],
    });
  }, [returnValues]);

  const imageURL = useMemo(
    // () => (banner ? URL.createObjectURL(banner) : null),
    () => banner?.map((b) => URL.createObjectURL(b)) || [],
    [banner]
  );

  const videoURL = useMemo(
    // () => (banner ? URL.createObjectURL(banner) : null),
    () => videos?.map((b) => URL.createObjectURL(b)) || [],
    [videos]
  );

  const defaultReferralDescriptions = useMemo(() => {
    return defaultReferral.map((rp) => {
      let referralText = "";

      if (rp.rewardType == "cashback") {
        if (rp.cashbackType == "flat") {
          referralText = `Give flat ₹${rp.cashbackValue} cashback to referrer when total order value crosses ₹${rp.targetAmount} via their unique referral link`;
        } else {
          referralText = `Give ${rp.cashbackValue}% cashback to referrer when total order value crosses ₹${rp.targetAmount} via their unique referral link`;
        }
      } else if (rp.rewardType == "bonus_points") {
        referralText = `Give ${rp.loyaltyPoints} loyalty points for every ₹${rp.spendAmount} to referrer when total order value crosses ₹${rp.targetAmount} via their unique referral link`;
      } else if (rp.rewardType == "free_item") {
        referralText = `Give ${rp.item?.name} for FREE to referrer when total order value crosses ₹${rp.targetAmount} via their unique referral link`;
      }
      return referralText;
    });
  }, [defaultReferral]);

  return (
    <>
      {/* <div>
        <p className="font-semibold text-sm">
          Upload banner for this offer (optional)
        </p>
        <input
          type="file"
          accept="image/png, image/gif, image/jpeg"
          multiple={true}
          onChange={(e) => {
            if (e.target.files) {
              setBanner([...banner, ...e.target.files]);
            }
          }}
          placeholder="Upload banner"
          className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
        />
      </div>
      {imageURL.length > 0 && (
        <div className="w-full overflow-auto flex flex-row gap-3">
          {imageURL.map((offImage, index) => (
            <div key={index} className="flex-1 w-[250px] relative">
              <button
                onClick={() => {
                  setBanner(banner.filter((img, idx) => idx != index));
                }}
                className="absolute bg-blue-600/20 rounded-full p-2 right-4 top-2 z-10"
              >
                <AiOutlineDelete className="text-red-600" size={24} />
              </button>
              <Image
                src={offImage}
                alt=""
                width={250}
                height={300}
                className="w-[250px] object-cover"
              />
            </div>
          ))}
        </div>
      )}
      <div>
        <p className="font-semibold text-sm">
          Upload promo video for this offer (optional)
        </p>
        <input
          type="file"
          accept="video/mp4"
          multiple={true}
          onChange={(e) => {
            if (e.target.files) {
              setVideos([...videos, ...e.target.files]);
            }
          }}
          placeholder="Upload banner"
          className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
        />
      </div>
      {videoURL.length > 0 && (
        <div>
          {videoURL.map((video, idx) => (
            <video
              src={video}
              width={"100%"}
              key={idx}
              autoPlay={false}
              controls={true}
            />
          ))}
        </div>
      )}
      <div>
        <p className="font-semibold text-sm">
          Share youtube or instagram promo video for this offer (optional)
        </p>
        <input
          type="text"
          value={videoLink}
          onChange={(e) => setVideoLink(e.target.value)}
          placeholder="Youtube / Instagram video url"
          className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
        />
      </div>
      {videoLink && (
        <iframe
          width="100%"
          height="315"
          src={videoLink.replace("watch?v=", "embed/")}
          title="YouTube video"
          frameBorder="0"
          allowFullScreen
        />
      )}
      <div className="flex flex-row gap-5">
        <div className="flex-1">
          <p className="font-semibold text-sm flex-1">
            Allow users to refer this offer and earn
          </p>
          <p className="font-normal text-xs"></p>
        </div>
        <Switch
          value={allowReferral}
          onChange={(status) => {
            setAllowReferral(status);
          }}
        />
      </div> */}

      {/*allowReferral && (
        <>
          <div>
            <p className="font-normal text-sm">Choose Referral Program Setup</p>
            <div className="flex flex-row gap-3 mt-3">
              <button
                type="button"
                onClick={() => setReferralType("default")}
                className={`flex flex-row gap-3 items-center ${
                  referralType == "default"
                    ? "bg-fuviiblue text-white"
                    : "bg-white text-black"
                } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
              >
                {referralType == "default" && (
                  <IoCheckmark size={23} color="#fff" />
                )}
                <span className="flex-1">
                  Use your restaurant referral program
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (referRewards.length == 0) {
                    setReferRewards([
                      ...referRewards,
                      {
                        referrer: {
                          offerId,
                          discountType: "percentage",
                          cashbackType: "percentage",
                          loyalty: {
                            spendAmount: 0,
                            loyaltyPoints: 0,
                          },
                          rewardType: null,
                          showItems: false,
                        },
                      },
                    ]);
                  }
                  setReferralType("custom");
                }}
                className={`flex flex-row gap-3 items-center ${
                  referralType == "custom"
                    ? "bg-fuviiblue text-white"
                    : "bg-white text-black"
                } border border-[#999] text-sm px-5 py-3 rounded-md flex-1`}
              >
                {referralType == "custom" && (
                  <IoCheckmark size={23} color="#fff" />
                )}
                <span className="flex-1">
                  Create a custom referral program for this offer
                </span>
              </button>
            </div>
          </div>

          {referralType == "default" && (
            <div className="border-solid border-[1px] border-[#ccc] rounded-md p-5">
              <h3 className="text-sm font-bold">
                Your Restaurant Referral Program
              </h3>
              {defaultReferralDescriptions.length == 0 ? (
                <button type="button">
                  Setup your restaurant referral program
                </button>
              ) : (
                <div className="flex flex-col gap-2 mt-2">
                  {defaultReferralDescriptions.map((desc, idx) => (
                    <p key={idx}>
                      {idx + 1}. {desc}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )*/}

      {/*allowReferral && referralType == "custom" && (
        <>
          <div className="flex flex-col gap-2">
            {referRewards.map((item, idx) => (
              <div key={item?.referrer?.id ?? idx} className="mt-5">
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setReferRewards([
                ...referRewards,
                {
                  referrer: {
                    offerId,
                    discountType: "percentage",
                    cashbackType: "percentage",
                    loyalty: {
                      spendAmount: 0,
                      loyaltyPoints: 0,
                    },
                    rewardType: null,
                    showItems: false,
                  },
                },
              ]);
            }}
            className="text-sm text-blue-500 underline text-left mt-5"
          >
            Add one more slab
          </button>
        </>
      )*/}
      <div className="flex flex-row gap-5">
        <div className="flex flex-col flex-1">
          <p className="font-semibold text-sm text-black">
            Enable &lsquo;NO&rsquo; order limit
          </p>
          <p className="text-xs font-normal">
            If this option is enabled, then this discount / offer will be
            applied for every order until the discount / offer gets disabled or
            expired.
          </p>
        </div>
        <Switch
          value={noOrderLimit}
          onChange={(status) => setNoOrderLimit(status)}
        />
      </div>
      {noOrderLimit ? null : (
        <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
          <p className="text-xs font-normal">
            Set maximum number of orders you want to apply this offer /
            discount. After specified number orders, offer / discount will be
            disabled automatically.
          </p>
          <input
            type="number"
            value={maxOrderLimit}
            onChange={(e) => setMaxOrderLimit(+e.target.value)}
            placeholder="Set max. number of orders"
            className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
          />
          <div className="flex flex-row gap-5">
            <div className="flex flex-col flex-1">
              <p className="font-normal text-sm text-black">
                Reset maximum number of orders on a daily basis
              </p>
              <p className="text-xs font-normal mt-1">
                If this option is enabled then offer will be reset on daily
                basis. Otherwise the offer will be deacticated once crosses the
                maximum limit until it manually updated.
              </p>
            </div>
            <Switch
              value={resetMaxOrders}
              onChange={(status) => setResetMaxOrders(status)}
            />
          </div>
        </div>
      )}

      <div className="flex flex-row gap-5">
        <p className="font-semibold text-sm flex-1">
          Enable this discount / offer for all order types
        </p>
        <Switch
          value={enableForAllTypes}
          onChange={(status) => setEnableForAllTypes(status)}
        />
      </div>
      {enableForAllTypes ? null : (
        <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
          <p className="font-normal text-xs">
            Select the order types you want to apply this offer / discount.
          </p>
          <div className="flex flex-row gap-3">
            {orderTypes.map((item) => (
              <button
                key={item.id}
                className={`bg-white border border-[#999] text-sm px-5 py-3 rounded-md ${
                  selectedOrderTypes.includes(item.id)
                    ? "bg-fuviiblue text-white"
                    : ""
                }`}
                onClick={() => {
                  setSelectedOrderTypes((prev) =>
                    prev.includes(item.id)
                      ? prev.filter((x) => x !== item.id)
                      : [...prev, item.id]
                  );
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-row gap-5">
        <p className="font-semibold text-sm flex-1">
          Enable this discount / offer for all days
        </p>
        <Switch
          value={enableForAllDays}
          onChange={(status) => setEnableForAllDays(status)}
        />
      </div>
      {enableForAllDays ? null : (
        <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
          <p className="font-normal text-xs">
            Select the week days you want to apply this offer / discount.
          </p>
          <div className="flex flex-row flex-wrap gap-3">
            {[
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setSelectedWeekDays((prev) =>
                    prev.includes(item)
                      ? prev.filter((x) => x !== item)
                      : [...prev, item]
                  );
                }}
                className={`bg-white border border-[#999] text-sm px-5 py-3 rounded-md ${
                  selectedWeekDays.includes(item)
                    ? "bg-fuviiblue text-white"
                    : ""
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-row gap-5">
        <p className="font-semibold text-sm flex-1">
          Never expire this discount / offer
        </p>
        <Switch
          value={enableNeverExpire}
          onChange={(status) => setEnableNeverExpire(status)}
        />
      </div>
      {enableNeverExpire ? null : (
        <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
          <p className="font-normal text-xs">
            Choose start & end date for this discount / offer.
          </p>
          <div className="flex flex-row flex-wrap gap-3">
            <input
              type="date"
              onChange={(e) =>
                setFromDate(new Date(e.target.value).toISOString())
              }
              placeholder="Set max. discount value"
              className="border border-[#999] rounded-md p-3 flex-1 text-sm mt-1"
            />
            <input
              type="date"
              onChange={(e) =>
                setToDate(new Date(e.target.value).toISOString())
              }
              placeholder="Set max. discount value"
              className="border border-[#999] rounded-md p-3 flex-1 text-sm mt-1"
            />
          </div>
        </div>
      )}

      <div className="flex flex-row gap-5">
        <p className="font-semibold text-sm flex-1">
          Enable happy hours for this discount / offer
        </p>
        <Switch
          value={enableHappyHours}
          onChange={(status) => setEnableHappyHours(status)}
        />
      </div>
      {enableHappyHours && (
        <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
          <p className="font-normal text-xs">
            Choose start & end time for this discount / offer.
          </p>
          <div className="flex flex-row flex-wrap gap-3">
            <input
              type="time"
              onChange={(e) => setFromTime(e.target.value)}
              placeholder="Set max. discount value"
              className="border border-[#999] rounded-md p-3 flex-1 text-sm mt-1"
            />
            <input
              type="time"
              onChange={(e) => setToTime(e.target.value)}
              placeholder="Set max. discount value"
              className="border border-[#999] rounded-md p-3 flex-1 text-sm mt-1"
            />
          </div>
        </div>
      )}
      {/* <div className="flex flex-row gap-5">
        <div className="flex flex-col flex-1">
          <p className="font-semibold text-sm text-black">
            Allow multi discount
          </p>
          <p className="text-xs font-normal">
            This discount / offer can be clubbed with other discounts / offers
            in a single order.
          </p>
        </div>
        <Switch
          value={allowMultiDiscount}
          onChange={(status) => setAllowMultiDiscount(status)}
        />
      </div> */}
      <div className="flex flex-row gap-5">
        <p className="font-semibold text-sm flex-1">
          Apply this discount only for new customers (first order only)
        </p>
        <Switch
          value={isForNewCustomers}
          onChange={(status) => {
            setIsForNewCustomers(status);
            setIsForRepeatedCustomers(!status);
            setIsForInactiveCustomers(!status);
          }}
        />
      </div>
      <div className="flex flex-row gap-5">
        <p className="font-semibold text-sm flex-1">
          Apply this discount for all customers
        </p>
        <Switch
          value={isForRepeatedCustomers}
          onChange={(status) => {
            setIsForRepeatedCustomers(status);
            setIsForNewCustomers(!status);
            setIsForInactiveCustomers(!status);
          }}
        />
      </div>
      <div className="flex flex-row gap-5">
        <p className="font-semibold text-sm flex-1">
          Apply this discount for inactive customers
        </p>
        <Switch
          value={isForInactiveCustomers}
          onChange={(status) => {
            setIsForInactiveCustomers(status);
            setIsForNewCustomers(!status);
            setIsForRepeatedCustomers(!status);
          }}
        />
      </div>
      {isForInactiveCustomers && (
        <div className="flex flex-row">
          <p className="font-semibold text-sm flex-1">
            Apply this discount if customer inactive for (days)
          </p>
          <input
            type="number"
            value={inactiveFor || ""}
            onChange={(e) => setInactiveFor(+e.target.value)}
            placeholder="Set Inactive Days"
            className="border border-[#999] rounded-md p-3 text-sm mt-1"
          />
        </div>
      )}
      {/* <div className="flex flex-row gap-5 bg-[#bad341]/30 p-3 border-solid border-[1px] border-[#bad341] rounded-md">
        <div className="flex-1">
          <p className="font-semibold text-sm flex-1">
            Share Offer with Influencers
          </p>
          <p className="font-normal text-xs">
            Let third-party influencers view and promote your offer through
            their channels.
          </p>
        </div>
        <Switch
          value={promotionalOffer}
          onChange={(status) => {
            setPromotionalOffer(status);
          }}
        />
      </div> */}
      <div className="flex flex-row">
        <p className="font-semibold text-sm flex-1">Discount / offer status</p>
        <div className="flex flex-row items-center gap-2">
          <p
            className={`text-xs ${
              !discountStatus
                ? "font-semibold text-black"
                : "font-normal text-grey-400"
            }`}
          >
            Disabled
          </p>
          <Switch
            value={discountStatus}
            onChange={(status) => setDiscountStatus(status)}
          />
          <p
            className={`text-xs ${
              discountStatus
                ? "font-semibold text-black"
                : "font-normal text-grey-400"
            }`}
          >
            Enabled
          </p>
        </div>
      </div>
    </>
  );
};

export default DiscountSetup;
