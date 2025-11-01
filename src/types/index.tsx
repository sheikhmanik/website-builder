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
  jsonData?: string;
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

export type OrderTypeData = {
  id: string;
  name: string;
  attribute: string;
  isOn: boolean;
  createdAt: string;
};

export type OrderTypeSetting = {
  id: string;
  orderType: {
    id: string;
    name: string;
    attribute: string;
  };
  isOn: boolean;
  deliveryValidation?: string;
  deliveryDistance?: number;
  deliveryPincodes?: string[];
};

export type RestaurantMenu = {
  id: string;
  name: string;
  items: {
    id: string;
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

export type CartItem = {
  ref: string;
  price: number;
  quantity: number;
  discount: number;
  discountValue?: number;
  discountType?: string;
  taxes: number;
  total: number;
  subTotal: number;
  notes?: string;
  item: RestaurantMenu["items"][0];
  modifiers: any;
  modifierText?: string;
  isCompliment?: boolean;
  offerId?: string;
  offerType?: string;
  addedBy?: {
    id: string;
    name: string;
    quantity: string;
    action: string;
  }[];
  isRemoved?: boolean;
};

export type KotQueueItem = {
  cart: Record<string, CartItem>;
  kotId: string;
  taxes: number;
  total: number;
  status: string;
  groupId: number;
  orderId: string;
  discount: number;
  subTotal: number;
  createdAt: string;
  itemCount: number;
  tableName: string;
  originalKot?: Record<string, CartItem>;
  discountDesc: any;
  isGroupOrder: boolean;
  removedItems?: Record<string, CartItem>;
  modifiedOrder: string;
  itemBasedDiscount: any;
  totalItemDiscount: number;
  complimentDiscount: any;
  amountBasedDiscount: any;
  amountBasedComplimentary: any;
};

export type createOrderInput = {
  id?: string | null;
  restaurantId: string;
  aggregatorId?: string;
  groupId: number;
  orderType: string;
  userId: string;
  cashierId?: string;
  orderNo?: number;
  totalQuantity: number;
  subTotal: number;
  taxes: number;
  total: number;
  tableId?: string;
  paymode?: string;
  paymentId?: string;
  isApproved?: boolean;
  deliveryAddress?: string;
  deliveryTime?: string;
  items: {
    itemId: string;
    ref: string;
    basePrice: number;
    customizedPrice: number;
    subQuantity: number;
    discountValue: number;
    subTotal: number;
    notes?: string;
    modifierText?: string;
    taxes: {
      taxId: string;
      taxAmount: number;
    }[];
  }[];
  amountBasedDiscount?: {
    offerId?: string;
  };
  amountBasedComplimentary?: {
    offerId?: string;
  };
  complimentDiscount?: {
    offerId?: string;
  };
  itemBasedDiscount?: {
    offerId?: string;
  }[];
};

export type OrderHistoryItem = {
  id: string;
  restaurantId: string;
  orderTypeId: string;
  tableId: string;
  status: string;
  totalQuantity: number;
  subTotal: number;
  taxes: number;
  aggregatorId?: string;
  discountValue: number;
  discountType: string;
  discountReason?: string;
  discountAmount: number;
  extraValue: number;
  extraType: string;
  extraReason?: string;
  extraAmount: number;
  extraLabel?: string;
  discountOnItems: number;
  total: number;
  billedAt: string;
  createdAt: string;
  restaurant: {
    id: string;
    name: string;
    slug: string;
    address: string;
    location: string;
    contact: string;
    city: string;
    gst?: string;
    brand?: {
      id: string;
      business?: {
        id: string;
      };
    };
  };
  orderType: {
    id: string;
    name: string;
  };
  customer: {
    id: string;
    name: string;
    mobile: string;
    email?: string;
  };
  items: {
    id: string;
    basePrice: number;
    customizedPrice: number;
    subQuantity: number;
    subTotal: number;
    discountValue: number;
    discountType: string;
    discountReason?: string;
    isCancelled: boolean;
    cancelQuantity?: number;
    modifierText?: string;
    item: {
      id: string;
      name: string;
    };
    appliedTaxes: {
      taxAmount: number;
      tax: {
        id: string;
        name: string;
        percentage: number;
      };
    }[];
  }[];
  Post?: {
    id: string;
    ratings: number;
  }[];
};

export type BusinessTax = {
  id: string;
  businessId: string;
  name: string;
  taxType: string;
  percentage: number;
};

export type NewMenuItemType = {
  id?: string;
  name: string;
  alias: string;
  description?: string;
  type: string;
  categoryId?: string;
  subCategoryId?: string;
  marginPricing?: boolean;
  costPrice?: number;
  sellingMargin?: number;
  isInventoryItem?: boolean;
  prices: Record<
    string,
    {
      orderTypeId: string;
      orderTypeName: string;
      enabled: boolean;
      price: number;
      inclTaxes: boolean;
      basePrice: number;
      taxes: Record<
        string,
        {
          taxId: string;
          taxName: string;
          percentage: number;
          enabled: boolean;
        }
      >;
      sellingPrice: number;
    }
  >;
  photoUpload?: never;
  photos?: string[];
  hasModifiers: boolean;
  modifiers?: Record<
    string,
    Record<
      string,
      {
        groupId?: string;
        groupName?: string;
        id?: string;
        variantId?: string;
        variantName?: string;
        name?: string;
        enabled: boolean;
        prices: Record<
          string,
          {
            itemBasePrice: number;
            orderTypeId: string;
            enabled: boolean;
            inclTaxes: boolean;
            price: number;
            basePrice: number;
            sellingPrice: number;
          }
        >;
      }
    >
  >;
  addons?: Record<
    string,
    Record<
      string,
      {
        groupId?: string;
        groupName?: string;
        id?: string;
        variantId?: string;
        variantName?: string;
        name?: string;
        enabled: boolean;
        prices: Record<
          string,
          {
            itemBasePrice: number;
            orderTypeId: string;
            enabled: boolean;
            inclTaxes: boolean;
            price: number;
            basePrice: number;
            sellingPrice: number;
          }
        >;
      }
    >
  >;
  hasAddons: boolean;
  copyTo?: string[];
};

export type Restaurant = {
  id: string;
  name: string;
  slug?: string;
  address?: string;
  location?: string;
  area?: string;
  city: string;
  brandId: string;
  gstin?: string;
  phone?: string;
  tools?: string[];
  brand: {
    id: string;
    name: string;
    businessId: string;
    websiteSlug: string;
  };
};

// Merchant businesses
export type Business = {
  id: string;
  name: string;
  brands: {
    id: string;
    name: string;
    websiteSlug: string;
    businessId: string;
    restaurants: {
      id: string;
      name: string;
      slug?: string;
      address?: string;
      location?: string;
      area?: string;
      city: string;
      growthTools: string[];
      brandId: string;
      gstin?: string;
      phone?: string;
    }[];
  }[];
};

export type RestaurantType = Restaurant & {
  brand: {
    id: string;
    name: string;
    businessId: string;
    business: {
      id: string;
      name: string;
    };
  };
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

export type HashtagSearchItem = {
  id: string;
  name: string;
  slug: string;
  name_suggest: string;
  mentions: number;
  type: "item" | "restaurant";
  location?: string;
};

export type BookingHistoryItem = {
  id: string;
  restaurantId: string;
  status: string;
  pax: number;
  bookTime: string;
  createdAt: string;
  restaurant: {
    id: string;
    name: string;
    slug: string;
    address: string;
    location: string;
  };
};

export type AvailableLoyalty = {
  id: string;
  cashback: number;
  points: number;
  spent: number;
  restaurantId: string;
  restaurant: {
    id: string;
    location: string;
    area: string;
    name: string;
  };
};
