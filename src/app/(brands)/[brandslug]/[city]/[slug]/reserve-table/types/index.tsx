export type RestaurantMenuItem = {
  id: string;
  name: string;
  category?: {
    id: string;
    name: string;
  };
  type?: string;
  description?: string;
};

export type OfferType =
  | "amountBasedDiscount"
  | "amountBasedComplimentary"
  | "itemBasedComplimentary"
  | "itemBasedDiscount"
  | "distanceBasedDiscount"
  | "loyaltyDiscount"
  | "spendBasedLoyalty"
  | "visitBasedLoyalty"
  | "tierBasedLoyalty"
  | "cashbackLoyalty"
  | "reviewLoyalty"
  | "referralLoyalty";

export type ComplimentType =
  | "buy_one_get_one"
  | "buy_x_qty_get_y_qty"
  | "buy_x_get_y";

export type NthVisitSetupData = {
  offerId?: string;
  id?: string;
  nthVisit?: number | null;
  minOrderValue?: number;
  rewardType:
    | "bonus_points"
    | "flat_discount"
    | "cashback"
    | "free_item"
    | null;
  discountType?: "flat" | "percentage";
  discountValue?: number;
  cashbackType?: "flat" | "percentage";
  cashbackValue?: number;
  freeItem?: RestaurantMenuItem[];
};

export type BookingSetting = {
  id: string;
  restaurantId: string;
  weekDay: number;
  isOn: boolean;
  slots: {
    end: number;
    name: string;
    start: number;
  }[];
  avgDiningDuration: number;
  maxCovers: number;
  tables: string[];
  minTime: number;
  maxTime?: number;
  preBookingFee: boolean;
  feeType: string;
  fee: number;
};

export type TablestatusData = {
  tables: {
    id: string;
    name: string;
    minCapacity: number;
    maxCapacity: number;
  }[];
  bookings: {
    id: string;
    bookTime: string;
    pax: number;
  }[];
  tableOrders: {
    id: string;
    guest: number;
    tableName?: string;
    tableId?: string;
    status: string;
    createdAt: string;
    bookDateTime?: string;
  }[];
};

export type RestaurantItem = {
  id: string;
  name: string;
  slug: string;
  address: string;
  area: string;
  location: string;
  city?: string;
  pincode?: string;
  latitude: number;
  longitude: number;
  brandId: string;
  photos?: [];
  videos?: string[];
  contact?: string;
  rating?: string;
  pricing?: number;
  minPricing?: number;
  priceTag?: number;
  priceTag_rate?: number;
  ratingCount?: string;
  ambience?: string;
  service?: string;
  parking?: string;
  RestaurantTiming?: {
    id: string;
    restaurantId: string;
    weekDay: number;
    openTime: number;
    closeTime: number;
    isClosed: boolean;
  }[];
  RestaurantPhoto?: {
    id: string;
    restaurantId: string;
    photoUrl: string;
    approved: boolean;
  }[];
  RestaurantCuisine: {
    id: string;
    restaurantId: string;
    cuisineId: string;
    positiveCount: number;
    negativeCount: number;
    neutralCount: number;
    totalMentions: number;
    cuisine: {
      id: string;
      name: string;
      slug: string;
    };
  }[];
  RestaurantItem: {
    id: string;
    tagId: string;
    restaurantId: string;
    ratings: number;
    rank: number;
    isPositive: boolean;
    positiveCount: number;
    negativeCount: number;
    neutralCount: number;
    totalMentions: number;
    tag: {
      id: string;
      name: string;
      slug: string;
      itemType: string;
    };
  }[];
  offers: {
    offer: {
      id: string;
      name: string;
      brandId?: string;
      orderTypes: string[];
      restaurants?: {
        restaurantId: string;
      }[];
      description?: string;
      offerType: OfferType;
      allowMultiDiscount: boolean;
      allowReferral: boolean;
      onlyForAffiliates: boolean;
      influencerDiscount: boolean;
      groupDiscount: boolean;
      noOrderLimit: boolean;
      maxOrderLimit: number;
      enableForAllTypes: boolean;
      enableForAllDays: boolean;
      enableHappyHours: boolean;
      enableNeverExpire: boolean;
      discountStatus: boolean;
      isForNewCustomers: boolean;
      isForRepeatedCustomers: boolean;
      resetMaxOrders: boolean;
      fromDate: string;
      toDate: string;
      selectedOrderTypes: string[];
      selectedWeekDays: number[];
      isOn: boolean;
      referralType?: string;
      referralRewardType?: string;
      amountBasedDiscount?: {
        id?: string;
        minOrderValue: number;
        discountType: "percentage" | "flat" | string;
        capping: number;
        discountValue: number;
        reviewLoyaltyValue?: number;
        reviewPhotoLoyaltyValue?: number;
        reviewVideoLoyaltyValue?: number;
        googleReviewLoyaltyValue?: number;
        redeemValue?: number;
        minRedeemValue?: number;
        groupDisocunt?: boolean;
        groupDiscountSetup?: {
          guestCount: number;
          minOrderValue: number;
        }[];
        AmountBasedGroupDiscount?: {
          guestCount: number;
          minOrderValue: number;
        }[];
      }[];
      amountBasedComplimentary?: {
        id?: string;
        minOrderValue: number;
        baseItems?: {
          itemId: string;
          item?: RestaurantMenuItem;
        }[];
        maxComplimentsQuantity?: number;
        complimentaryItems: {
          itemId: string;
          variants: string[];
          offerType: "amountBased" | "itemBased";
          ref: string;
          item?: {
            id: string;
            name: string;
          };
        }[];
        groupDisocunt?: boolean;
        groupDiscountSetup?: {
          guestCount: number;
          minOrderValue: number;
        }[];
        AmountBasedGroupDiscount?: {
          guestCount: number;
          minOrderValue: number;
        }[];
      }[];
      itemBasedDiscount?: {
        id?: string;
        discountType: "percentage" | "flat";
        capping?: number;
        minOrderValue?: number;
        applyOnQty?: number;
        discountValue: number;
        groupDisocunt?: boolean;
        groupDiscountSetup?: {
          guestCount: number;
          minOrderValue: number;
        }[];
        AmountBasedGroupDiscount?: {
          guestCount: number;
          minOrderValue: number;
        }[];
        baseItems?: {
          itemId: string;
          variants?: object[];
          offerType: "complimentary" | "discount";
          ref?: string;
          item?: {
            id: string;
            name: string;
          };
        }[];
      }[];
      itemBasedComplimentary?: {
        id?: string;
        complimentType: ComplimentType;
        baseItems?: {
          itemId: string;
          item?: {
            id: string;
            name: string;
          };
        }[];
        maxComplimentsQuantity?: number;
        applyOnQty?: number;
        complimentQty?: number;
        complimentaryItems: {
          itemId: string;
          variants: string[];
          offerType: "itemBased" | "amountBased";
          ref: string;
          item?: {
            id: string;
            name: string;
          };
        }[];
      }[];
      SpendBasedLoyalty?: {
        id?: string;
        spendAmount: number;
        loyaltyPoints: number;
        minOrderValue?: number;
      }[];
      ReviewLoyalty?: {
        id?: string;
        reviewLoyaltyValue: number;
        reviewPhotoLoyaltyValue?: number;
        reviewVideoLoyaltyValue?: number;
        googleReviewLoyaltyValue?: number;
      }[];
      VisitBasedLoyalty?: {
        id?: string;
        visitCount: number;
        loyaltyPoints: number;
        minOrderValue?: number;
        rewardType?: NthVisitSetupData["rewardType"];
        discountType?: "percentage" | "flat";
        discountValue?: number;
        cashbackType?: "percentage" | "flat";
        cashbackValue?: number;
        freeItemId?: string;
        item?: RestaurantMenuItem;
      }[];
      TierBasedLoyalty?: {
        id?: string;
        name?: string;
        minOrderValue?: number;
        rewardType?: NthVisitSetupData["rewardType"];
        discountType?: "percentage" | "flat";
        discountValue?: number;
        cashbackType?: "percentage" | "flat";
        cashbackValue?: number;
        freeItemId?: string;
        item?: RestaurantMenuItem;
      }[];
      CashbackLoyalty?: {
        id?: string;
        minOrderValue: number;
        discountType: "percentage" | "flat";
        discountValue: number;
        capping?: number;
      }[];
      ReferralLoyalty?: {
        id?: string;
        title: string;
        targetAmount: number;
        loyaltyFor: "referrer" | "referee";
        loyaltyPoints?: number;
        spendAmount?: number;
        rewardType?: NthVisitSetupData["rewardType"];
        discountType?: "percentage" | "flat";
        discountValue?: number;
        cashbackType?: "percentage" | "flat";
        cashbackValue?: number;
        freeItemId?: string;
        item?: RestaurantMenuItem;
      }[];
    };
  }[];
  LoyaltyRedemption: {
    id: string;
    redeemType: string;
    loyaltyPoints: number;
    discountValue: number;
    item: RestaurantMenuItem;
  }[];
  Follow: [];
  lovedItems: string[];
};

export type BookingSettingData = {
  weekDay: number;
  name: string;
  isOn: boolean;
  slots: {
    name: string;
    start: number | null;
    end: number | null;
  }[];
  avgDiningDuration: number;
  maxCovers: number;
  tables: string[];
  minTime: number | null;
  maxTime: number | null;
  preBookingFee: boolean;
  feeType: string | null;
  fee: number | null;
};

export type DiningSpaceItem = {
  id: string;
  name: string;
};

export type DiningSpaceData = DiningSpaceItem & {
  tables: {
    id: string;
    name: string;
    minCapacity?: number;
    maxCapacity?: number;
  }[];
};

export type DiningTableApiData = {
  id: string;
  name: string;
  minCapacity?: number;
  maxCapacity?: number;
  dinningSpace: {
    id: string;
    name: string;
  };
};

export type PostReviewData = {
  service: {
    id: number;
    name: string;
  }[];
  ambience: {
    id: number;
    name: string;
  }[];
  value_for_money: {
    id: number;
    name: string;
  }[];
  parking: {
    id: string;
    name: string;
  }[];
  pricing: {
    id: number;
    name: string;
  }[];
};

export type RestaurantMenu = {
  id: string;
  name: string;
  items: {
    id: string;
    posId?: string;
    erpId?: string;
    name: string;
    description?: string;
    photos?: string[];
    videos?: string[];
    videoUrl?: string;
    type: string;
    itemType?: string;
    categoryId: string;
    category: {
      id: string;
      name: string;
    };
    subCategoryId?: string;
    childCategoryId?: string;
    taxes: {
      id: string;
      itemId: string;
      restaurantId: string;
      orderTypeId: string;
      taxId: string;
      isOn: boolean;
      tax: {
        id: string;
        ref?: string;
        name: string;
        slug: string;
        percentage: number;
        taxType: "percentage" | "flat";
        isRemoved: boolean;
        isOn: boolean;
        businessId: string;
      };
    }[];
    itemTaxes: {
      taxId: string;
      taxName: string;
      taxType: string;
      taxValue: number;
      taxAmount: number;
    }[];
    variantGroups: [];
    price: number;
    prices: {
      id: string;
      price: number;
      itemId: string;
      restaurantId: string;
      orderTypeId: string;
      isOn: boolean;
      orderType: {
        id: string;
        attribute: string;
        name: string;
        slug: string;
        isOn: boolean;
        brandId: string;
      };
    }[];
    photoUrl?: string;
  }[];
};

export type FeedbackInput = {
  orderId: string;
  restaurantId: string;
  customer: {
    name: string;
    mobile: string;
    email?: string;
  };
  overall: number;
  food: number;
  service: number;
  comment?: string;
  items: {
    id: string;
    rating: number;
    comment: string;
  }[];
};
