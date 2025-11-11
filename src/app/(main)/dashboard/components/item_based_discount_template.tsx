import { FC, useEffect, useRef, useState } from "react";
import {
  DiscountSetupData,
  OfferData,
  RestaurantMenu,
  RestaurantMenuItem,
} from "../types";
import { useRestaurant } from "../context/restaurant_context";
import Loading from "./loading";
import {
  createOffer,
  getRestaurantMenu,
  getS3UploadUrl,
  uploadFileToS3,
} from "../api";
import { toast } from "react-toastify";
import ModalWindow from "./modal_window";
import ChooseItemsPopup from "./choose_items";
import DiscountSetup from "./discount_setup";
import { IoCheckmark, IoClose, IoSearchSharp } from "react-icons/io5";

type Props = {
  item: OfferData;
  index: number;
  onDuplicateOffer: (index: number) => void;
};

const ItemBasedDiscountTemplate: FC<Props> = ({
  item,
  index,
  onDuplicateOffer,
}) => {
  const [loading, setLoading] = useState(false);
  const [getDiscountProps, setGetDicountProps] = useState(false);
  const [showEditOffer, setShowEditOffer] = useState(false);
  const { restaurant } = useRestaurant();
  const [menuItems, setMenuItems] = useState<RestaurantMenu[]>([]);
  const [selectedItems, setSelectedItems] = useState<RestaurantMenuItem[]>([]);
  const [showItems, setShowItems] = useState(false);
  const [referralLoyaltyId, setReferralLoyaltyId] = useState("");
  const dataFetched = useRef(false);

  // Offer attributes
  const [id, setId] = useState(item.offer.id);
  const [itemBasedDiscountId, setItemBasedDiscountId] = useState("");
  const [name, setName] = useState("");
  const [description, setDesciption] = useState("");
  const [discountType, setDiscountType] = useState<"percentage" | "flat">(
    "percentage"
  );
  const [quantity, setQuantity] = useState(0);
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
    if (!restaurant || dataFetched.current) return;
    dataFetched.current = true;

    (async () => {
      setLoading(true);
      const resp = await getRestaurantMenu(restaurant.brandId, restaurant.id);
      setMenuItems(resp.items);
      setLoading(false);
    })();
  }, [restaurant]);

  useEffect(() => {
    if (item) {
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
        isForInactiveCustomers: item.offer.isForInactiveCustomers ?? false,
        inactiveFor: item.offer.inactiveFor ?? 0,
        selectedOrderTypes: [],
        selectedWeekDays: [],
        allowReferral: item.offer.allowReferral ?? false,
        referralType: item.offer.referralRewardType ?? "custom",
        ReferralLoyalty: {
          rewardType: item.offer.ReferralLoyalty?.[0]?.rewardType || null,
          loyalty: {
            spendAmount: item.offer.ReferralLoyalty?.[0]?.spendAmount ?? 0,
            loyaltyPoints: item.offer.ReferralLoyalty?.[0]?.loyaltyPoints ?? 0,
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
      });

      if (item.offer.offerType == "itemBasedDiscount") {
        setItemBasedDiscountId(item.offer.itemBasedDiscount?.[0]?.id || "");
        setDiscountType(
          item.offer.itemBasedDiscount?.[0]?.discountType || "percentage"
        );
        setDiscountValue(item.offer.itemBasedDiscount?.[0]?.discountValue || 0);
        setCapping(item.offer.itemBasedDiscount?.[0]?.capping || 0);
        setQuantity(item.offer.itemBasedDiscount?.[0]?.applyOnQty || 0);

        const tmpSelectedItems: RestaurantMenuItem[] = [];
        const menuMap: Record<string, RestaurantMenuItem> = {};
        menuItems.forEach((cat) => {
          cat.items.forEach((mi) => {
            menuMap[mi.id] = mi;
          });
        });

        item.offer.itemBasedDiscount?.[0]?.baseItems?.forEach((oi) => {
          tmpSelectedItems.push(menuMap[oi.itemId]);
        });
        setSelectedItems(tmpSelectedItems);
      }
      if (item.offer.ReferralLoyalty) {
        setReferralLoyaltyId(item.offer.ReferralLoyalty?.[0]?.id || "");
      }
    }
  }, [item]);

  const handleDiscountProps = async (payload: DiscountSetupData) => {
    setGetDicountProps(false);
    setSetupInitValues(payload);
    setShowEditOffer(false);
  };

  const applyOffer = async () => {
    //console.log(payload);
    if (!restaurant) return;
    setGetDicountProps(false);

    if (selectedItems.length == 0) {
      toast("Please choose at least one item", { type: "error" });
      return;
    }

    if (!restaurant) return;

    const cfmResp = confirm("Do you want to apply this offer?");
    if (!cfmResp) return;

    const payload = setupInitValues;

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
      allowReferral: payload.allowReferral,
      referralRewardType: payload.referralType,
      offerType: "itemBasedDiscount",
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
      itemBasedDiscount: [
        {
          id: itemBasedDiscountId,
          discountType,
          discountValue,
          capping,
          groupDisocunt: false,
          applyOnQty: quantity,
          baseItems: selectedItems.map((mi) => ({
            itemId: mi.id,
            ref: mi.id,
            variants: [],
            offerType: "discount",
          })),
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
      toast("Changes successfully updated", { type: "success" });
    }
    setLoading(false);
  };

  return (
    <div className="p-5 border-solid border-[1px] border-[#ccc] rounded-md">
      {id && (
        <p className="bg-fuviigreen text-xs text-white w-fit px-2 py-1.5 rounded-md">
          Offer Applied
        </p>
      )}
      <h3 className="text-lg font-medium">{name}</h3>
      <p className="text-sm font-normal mt-2">
        Menu Item(s):{" "}
        <strong>
          {selectedItems.length == 0 && "No items selected"}
          {selectedItems?.map((mi) => mi.name).join(", ")}
        </strong>
      </p>
      <p className="text-sm font-normal mt-2">
        Discount Value:{" "}
        <strong>
          {item.offer.itemBasedDiscount?.[0]?.discountType == "flat" && "Rs."}
          {item.offer.itemBasedDiscount?.[0]?.discountValue}
          {item.offer.itemBasedDiscount?.[0]?.discountType == "percentage" &&
            "%"}
        </strong>
      </p>
      {setupInitValues.isForInactiveCustomers && (
        <p className="text-sm mt-1">
          Inactive For: {setupInitValues.inactiveFor} Days
        </p>
      )}
      <button
        onClick={() => applyOffer()}
        className="bg-fuviiblue text-sm font-medium text-white rounded-md py-2 w-full mt-3"
      >
        Apply this Offer
      </button>
      <div className="flex flex-row items-center">
        <button
          onClick={() => onDuplicateOffer(index)}
          className="text-sm font-medium underline text-fuviiblue w-full mt-1.5 flex-1"
        >
          Create Similar Offer
        </button>
        <button
          onClick={() => setShowEditOffer(true)}
          className="text-sm font-medium underline text-fuviiblue w-full mt-1.5 flex-1"
        >
          Edit this Offer
        </button>
      </div>
      <Loading loading={loading} />

      <ModalWindow
        showWindow={showEditOffer}
        onCloseWindow={() => setShowEditOffer(false)}
      >
        <div className="max-h-[450px] w-full overflow-auto">
          <div className="w-full">
            <div className="flex flex-row gap-5 w-full">
              <div className="flex-1">
                <div className="flex flex-row gap-3 items-center">
                  <h2 className="text-xl font-bold flex-1">
                    <span>Menu Item Discounts</span>
                    <p className="font-normal text-xs mt-1">
                      "${discountType == "flat" ? "₹" : ""}
                      {discountValue}
                      {discountType == "percentage" ? "%" : ""} off on menu
                      items
                    </p>
                  </h2>
                </div>
                <div className="mt-5">
                  <form
                    method="post"
                    action=""
                    onSubmit={(e) => {
                      e.preventDefault();
                      setGetDicountProps(true);
                    }}
                  >
                    <div className="flex flex-col max-w-[450px] gap-5">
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
                          Choose menu items for this discount / offer
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowItems(true)}
                          className="border border-[#999] rounded-md p-3 w-full text-sm mt-1 flex flex-row"
                        >
                          <span className="flex-1 text-left">
                            Choose menu items
                          </span>
                          <IoSearchSharp size={20} color="#000" />
                        </button>
                      </div>
                      {selectedItems.length > 0 && (
                        <div className="p-3 border border-[#ccc] rounded-md flex flex-col gap-3">
                          <p className="font-normal text-xs">
                            Selected menu items for this complimentary offer
                          </p>
                          <div className="flex flex-row flex-wrap gap-3">
                            {selectedItems.map((item) => (
                              <button
                                type="button"
                                className="flex flex-row border border-black items-center gap-2 px-2 py-2 rounded-md"
                                key={item.id}
                                onClick={() =>
                                  setSelectedItems(
                                    selectedItems.filter(
                                      (i) => i.id !== item.id
                                    )
                                  )
                                }
                              >
                                <span className="text-xs">{item.name}</span>
                                <IoClose size={17} color="#000" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-sm">
                          Set minimum required item quantity
                        </p>
                        <input
                          type="number"
                          value={quantity || ""}
                          onChange={(e) => setQuantity(+e.target.value)}
                          placeholder="Set max. number of compliment items"
                          className="border border-[#999] rounded-md p-3 w-full text-sm mt-1"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">
                          Discount Value Type
                        </p>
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
                        <p className="font-semibold text-sm">
                          Set Discount Value
                        </p>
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
          </div>

          <ModalWindow
            showWindow={showItems}
            onCloseWindow={() => {
              setShowItems(false);
            }}
            title="Choose Menu Items for Complimentary Offer"
          >
            <ChooseItemsPopup
              {...{
                menuItems: menuItems,
                selectedMenuItems: selectedItems,
                onComplete: (items: RestaurantMenuItem[]) => {
                  setSelectedItems(items);
                  setShowItems(false);
                },
              }}
            />
          </ModalWindow>
        </div>
      </ModalWindow>
    </div>
  );
};

export default ItemBasedDiscountTemplate;
