"use client";
import { createOffer, listOffers } from "../../api";
import DiscountSetup from "../../components/discount_setup";
import Loading from "../../components/loading";
import ModalWindow from "../../components/modal_window";
import { useRestaurant } from "../../context/restaurant_context";
import { DiscountSetupData, OfferData } from "../../types";
import { FC, useEffect, useState } from "react";
import { toast } from "react-toastify";
import LoyaltyRedemptionSettings from "../redemption/redemption_settings";
//import RedemptionSettings from "../redemption_settings";

type Props = object;

const SpendBasedLoyalty: FC<Props> = () => {
  const [loading, setLoading] = useState(false);
  const [getDiscountProps, setGetDicountProps] = useState(false);
  const [offers, setOffers] = useState<OfferData[]>([]);
  const [showRedemption, setShowRedemption] = useState(false);
  const { restaurant } = useRestaurant();

  // Offer attributes
  const [id, setId] = useState("");
  const [amountBasedDiscountId, setAmountBasedDiscountId] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [spendAmount, setSpendAmount] = useState(0);
  const [loyaltyPoints, setLoyaltyPoints] = useState(0);
  const [minOrderValue, setMinOrderValue] = useState(0);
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
  });

  useEffect(() => {
    if (restaurant) {
      // Get specific offer details
      (async () => {
        setLoading(true);
        const resp = await listOffers({
          restaurantId: restaurant.id,
          groupDiscount: false,
          offerType: "spendBasedLoyalty",
        });
        if (resp.item?.offers) {
          setOffers(resp.item.offers);
        }
        setLoading(false);
      })();
    }
  }, [restaurant]);

  useEffect(() => {
    if (offers.length > 0) {
      offers.forEach((item) => {
        setId(item.offer.id || "");
        setName(item.offer.name);
        setDescription(item.offer.description ?? "");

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
          selectedOrderTypes: [],
          selectedWeekDays: [],
        });

        if (item.offer.offerType == "spendBasedLoyalty") {
          setAmountBasedDiscountId(item.offer.SpendBasedLoyalty?.[0]?.id || "");
          setSpendAmount(item.offer.SpendBasedLoyalty?.[0]?.spendAmount || 0);
          setLoyaltyPoints(
            item.offer.SpendBasedLoyalty?.[0]?.loyaltyPoints || 0
          );
          setMinOrderValue(
            item.offer.SpendBasedLoyalty?.[0]?.minOrderValue || 0
          );
        }
      });
    }
  }, [offers]);

  const handleDiscountProps = async (payload: DiscountSetupData) => {
    //console.log(payload);
    setGetDicountProps(false);

    if (!restaurant) return;

    const postPayload: OfferData["offer"] = {
      id: id ? (id as string) : undefined,
      name: name ?? "Spend based Loyalty",
      description: description ?? "Spend based Loyalty",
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
      offerType: "spendBasedLoyalty",
      neverExpire: payload.enableNeverExpire,
      maxOrderLimit: payload.maxOrderLimit,
      allDays: payload.enableForAllDays,
      allowMultiDiscount: payload.allowMultiDiscount,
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
      SpendBasedLoyalty: [
        {
          id: amountBasedDiscountId,
          spendAmount,
          loyaltyPoints,
          minOrderValue,
        },
      ],
    };

    setLoading(true);
    const resp = await createOffer(postPayload);
    if (resp["message"] == "failed") {
      toast("Request failed. Please try again.", { type: "error" });
    } else {
      toast("Changes successfully updated", { type: "success" });
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-base font-bold flex-1">
          <span>Spend based Loyalty</span>
          <p className="font-normal text-xs mt-1">
            Reward points to customers based on their spends at your restaurant.
          </p>
        </h2>
      </div>

      <div className="mt-5 flex flex-row gap-7">
        <div className="flex-1">
          <form
            method="post"
            action=""
            onSubmit={(e) => {
              e.preventDefault();
              setGetDicountProps(true);
            }}
          >
            <div className="flex flex-col gap-5">
              <div>
                <div className="flex flex-row items-center gap-7">
                  <div>
                    <p className="font-semibold text-sm">Spend Amount</p>
                    <input
                      type="number"
                      value={spendAmount || ""}
                      required
                      onChange={(e) => setSpendAmount(+e.target.value)}
                      placeholder="Set spend amount"
                      className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                    />
                  </div>
                  <h4 className="text-[35px] font-normal">=</h4>
                  <div>
                    <p className="font-semibold text-sm">Loyalty Points</p>
                    <input
                      type="number"
                      value={loyaltyPoints || ""}
                      required
                      onChange={(e) => setLoyaltyPoints(+e.target.value)}
                      placeholder="Set loyalty points"
                      className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                    />
                  </div>
                </div>
                <p className="text-sm font-normal mt-3">
                  Loyalty points are awarded based on multiples of the spend
                  amount. For example, if a spend of ₹10 earns 5 points, then a
                  spend of ₹100 will earn 50 points.
                </p>
                <button
                  type="button"
                  onClick={() => setShowRedemption(true)}
                  className="text-sm text-fuviiblue underline cursor-pointer"
                >
                  Manage / Setup Loyalty Redemption
                </button>
              </div>

              {/* <div>
                <p className="font-semibold text-sm">Loyalty Type</p>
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
              </div> */}
              <div>
                <p className="font-semibold text-sm">
                  Minimum Order Value (optional)
                </p>
                <input
                  type="number"
                  value={minOrderValue || ""}
                  onChange={(e) => setMinOrderValue(+e.target.value)}
                  placeholder="Set min. order value"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div>
              {/* <div>
                <p className="font-semibold text-sm">
                  Set Redeem Value per Loyalty Point
                </p>
                <p className="text-xs font-normal">
                  Set value for each loyalty point (Ex: If 1 loyalty point =
                  0.1, then 100 points will be Rs.10)
                </p>
                <input
                  type="number"
                  value={redeemValue || ""}
                  onChange={(e) => setRedeemValue(+e.target.value)}
                  placeholder="Set Redeem Value"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div>
              <div>
                <p className="font-semibold text-sm">
                  Set minimum required loyalty points for redeemption
                </p>
                <input
                  type="number"
                  value={minRedeemValue || ""}
                  onChange={(e) => setMinRedeemValue(+e.target.value)}
                  placeholder="Set minimum redeemption points"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div>
              <div>
                <p className="font-semibold text-sm">
                  Set maximum redeemption amount per order
                </p>
                <input
                  type="number"
                  value={capping || ""}
                  onChange={(e) => setCapping(+e.target.value)}
                  placeholder="Set maximum redeemption value"
                  className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                />
              </div> */}
              <DiscountSetup
                {...{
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
        {/* <div className="flex-1 flex flex-col bg-[#f0f0f0] border-[2px] border-bgNavy rounded-md p-5">
          <RedemptionSettings />
        </div> */}
      </div>
      <Loading loading={loading} />

      <ModalWindow
        showWindow={showRedemption}
        onCloseWindow={() => setShowRedemption(false)}
      >
        <div className="max-h-[500px] overflow-auto">
          <h1 className="text-xl text-black font-medium">
            Redemption Settings for Loyalty Points
          </h1>
          <div className="mt-2">
            <LoyaltyRedemptionSettings />
          </div>
        </div>
      </ModalWindow>
    </div>
  );
};

export default SpendBasedLoyalty;
