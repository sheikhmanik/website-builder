import { CartItem, KotQueueItem, RestaurantItem } from "@/types";
import { create } from "zustand";

const offerSortOrder: Record<string, number> = {
  amountBasedDiscount: 1,
  amountBasedComplimentary: 2,
  dynamicUpsellTrigger: 3,
  itemBasedComplimentary: 4,
  itemBasedDiscount: 5,
  spendBasedLoyalty: 6,
  cashbackLoyalty: 7,
  visitBasedLoyalty: 8,
};

const stateProvider = (set: any, get: any) => ({
  groupId: -1,
  cartDate: "",
  restaurantId: "",
  restaurantName: "",
  restaurantLocation: "",
  restaurantOffers: [] as RestaurantItem["offers"],
  brandId: "",
  orderType: "",
  items: {} as Record<string, CartItem>,
  groupOrderItems: {} as Record<
    string,
    {
      name: string;
      role: string;
      total: number;
      items: Record<string, CartItem>;
    }
  >,
  kotQueue: [] as KotQueueItem[],
  subTotal: 0,
  taxes: 0,
  deliveryCharges: 0,
  deliveryStatus: "Pending",
  destinationAddress: "",
  rider: null,
  taxSplit: {},
  itemCount: 0,
  total: 0,
  totalItemDiscount: 0,
  discount: 0,
  discountDesc: "",
  isHostUser: false,
  isGroupOrdering: false,
  isUpdatedFromPos: false,
  guestCount: 0,
  seatedStatus: "",
  paymode: "",
  paymentId: "",
  tableName: "NA",
  posOrderId: null,
  amountBasedDiscount: {
    offerId: "",
    offerType: "",
    orderValue: 0,
    discountValue: 0,
    discountType: "percentage",
  },
  itemBasedDiscount: [],
  amountBasedComplimentary: {
    offerId: "",
    orderValue: 0,
    baseItems: [],
    maxQty: 0,
    addedItems: [],
  },
  complimentDiscount: {
    offerId: "",
    itemId: "",
    freeItemId: "",
    quantity: 0,
    maxComplimentQty: 0,
  },
  // Update actions
  setGroupId: (groupId: number) => set(() => ({ groupId: groupId })),
  setCartDate: (connCartDate: string | null) =>
    set(() => ({ cartDate: connCartDate })),
  setRestaurantId: (restaurantId: string) =>
    set(() => ({ restaurantId: restaurantId })),
  setRestaurantName: (restaurantName: string) =>
    set(() => ({ restaurantName: restaurantName })),
  setRestaurantLocation: (location: string) =>
    set(() => ({ restaurantLocation: location })),
  setRestaurantOffers: (offers: RestaurantItem["offers"]) =>
    set(() => ({
      restaurantOffers: [...offers].sort(
        (a, b) =>
          offerSortOrder[a.offer.offerType] - offerSortOrder[b.offer.offerType]
      ),
    })),
  setBrandId: (brandId: string) => set(() => ({ brandId: brandId })),
  setOrderType: (orderType: string) => set(() => ({ orderType: orderType })),
  setItems: (newItems: Record<string, CartItem>) =>
    set(() => ({ items: newItems })),
  setGroupOrderItems: (
    groupOrderItems: Record<
      string,
      {
        name: string;
        role: string;
        total: number;
        items: Record<string, CartItem>;
      }
    >
  ) => set(() => ({ groupOrderItems: groupOrderItems })),
  setSubTotal: (subTotal: number) => set(() => ({ subTotal: subTotal })),
  setDiscounts: (discount: number) => set(() => ({ discount: discount })),
  setTaxes: (taxes: number) => set(() => ({ taxes: taxes })),
  setDeliveryCharges: (dc: number) => set(() => ({ deliveryCharges: dc })),
  setTotal: (total: number) => set(() => ({ total: total })),
  setItemCount: (count: number) => set(() => ({ itemCount: count })),
  setKotQueue: (kotQueue: KotQueueItem[]) =>
    set(() => ({ kotQueue: kotQueue })),
  // Dine-in specific actions
  setGuestCount: (count: number) => set(() => ({ guestCount: count })),
  setSeatedStatus: (status: string) => set(() => ({ seatedStatus: status })),
  setTableName: (name: string) => set(() => ({ tableName: name })),
  setPosOrderId: (orderId: string) => set(() => ({ posOrderId: orderId })),
  setGropOrdering: (isGroupOrder: boolean) =>
    set(() => ({ isGroupOrdering: isGroupOrder })),
  setPosOrder: (isPosOrder: boolean) =>
    set(() => ({ isUpdatedFromPos: isPosOrder })),
  setHostUser: (host: boolean) => set(() => ({ isHostUser: host })),
  reset: () =>
    set(() => ({
      groupId: -1,
      restaurantId: "",
      restaurantName: "",
      restaurantLocation: "",
      brandId: "",
      orderType: "",
      items: {} as Record<string, CartItem>,
      kotQueue: [] as KotQueueItem[],
      subTotal: 0,
      taxes: 0,
      deliveryCharges: 0,
      deliveryStatus: "Pending",
      destinationAddress: "",
      rider: null,
      taxSplit: {},
      itemCount: 0,
      total: 0,
      totalItemDiscount: 0,
      discount: 0,
      discountDesc: "",
      isHostUser: false,
      isGroupOrdering: false,
      guestCount: 0,
      seatedStatus: "",
      paymode: "",
      paymentId: "",
      tableName: "NA",
      posOrderId: null,
      amountBasedDiscount: {
        offerId: "",
        offerType: "",
        orderValue: 0,
        discountValue: 0,
        discountType: "percentage",
      },
      itemBasedDiscount: [],
      amountBasedComplimentary: {
        offerId: "",
        orderValue: 0,
        baseItems: [],
        maxQty: 0,
        addedItems: [],
      },
      complimentDiscount: {
        offerId: "",
        itemId: "",
        freeItemId: "",
        quantity: 0,
        maxComplimentQty: 0,
      },
    })),
  getFinalSubtotal: () => {
    const { subTotal, kotQueue } = get();
    const exTotal =
      kotQueue?.reduce((acc: number, kot: KotQueueItem) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.subTotal;
        }
        return acc;
      }, 0) || 0;
    return exTotal + subTotal;
  },
  getFinalTotal: () => {
    const { total, kotQueue } = get();
    const exTotal =
      kotQueue?.reduce((acc: number, kot: KotQueueItem) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.total;
        }
        return acc;
      }, 0) || 0;
    return exTotal + total;
  },
  setAmountBasedDiscount: (discount: any) => {
    set(() => ({
      amountBasedDiscount: discount,
    }));
  },
  setItemBasedDiscount: (discount: any) => {
    set(() => ({
      itemBasedDiscount: discount,
    }));
  },
  resetAmountBasedDiscount: () => {
    set(() => ({
      amountBasedDiscount: {
        offerId: "",
        offerType: "",
        orderValue: 0,
        discountValue: 0,
        discountType: "percentage",
      },
    }));
  },
});

const useStateProvider = create(stateProvider);

export default useStateProvider;
