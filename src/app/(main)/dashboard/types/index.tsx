import {
  Brand,
  BusinessTax,
  Category,
  ChildCategory,
  Item,
  ItemPrice,
  OrderType,
  SubCategory,
} from "./prisma";

export type Restaurant = {
  id: string;
  name: string;
  slug?: string;
  address?: string;
  location?: string;
  area?: string;
  city: string;
  createdAt?: string;
  brandId: string;
  gstin?: string;
  phone?: string;
  tools?: string[];
  brand: {
    id: string;
    name: string;
    businessId: string;
  };
};

// Merchant businesses
export type Business = {
  id: string;
  name: string;
  brands: {
    id: string;
    name: string;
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
      createdAt?: string;
      gstin?: string;
      phone?: string;
    }[];
  }[];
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
    dinningSpaceId: string;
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

export type OrderTypeData = {
  id: string;
  name: string;
  isOn: boolean;
  createdAt: string;
  attribute: string;
};

export type CategortItem = {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  isOn: boolean;
};

export type SubCategoryItem = CategortItem & {
  categoryId: string;
};

export type CategoryData = CategortItem & {
  subCategories: SubCategoryItem[];
};

export type MenuItemData = Item & {
  category: {
    name: string;
  };
  subCategory: {
    name: string;
  } | null;
  prices: (ItemPrice & {
    orderType: OrderType;
  })[];
  taxes: {
    tax: BusinessTax;
  }[];
};

export type AllCategoriesType = {
  categoryId?: string;
  subCategoryId?: string;
  childCategoryId?: string | null;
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

export type SubCategoryType = SubCategory & {
  childCategories: ChildCategory[];
};

export type CategoryType = Category & {
  subCategories: SubCategoryType[];
};

export type DynamicOfferData = {
  id?: string;
  brandId?: string;
  title: string;
  desc: string;
  //restaurants?: { restaurantId: string }[];
  restaurantId: string;
  neverExpire: boolean;
  maxOrderLimit?: number;
  isOn: boolean;
  isForNewCustomers: boolean;
  isForRepeatedCustomers: boolean;
  groupDiscount: boolean;
  allDays: boolean;
  allowMultiDiscount: boolean;
  orderTypes: {
    orderTypeId: string;
  }[];
  offerWeekDays?: number[];
  DynamicOfferFirstKot?: {
    id?: string;
    minOrderValue: number;
    discountValue: number;
    isOn: boolean;
    showItemPopup?: boolean;
    groupDiscount?: boolean;
    AmountBasedGroupDiscount?: {
      guestCount: number;
      minOrderValue: number;
    }[];
    DynamicOfferItem?: {
      item: {
        id: string;
        name: string;
      };
    }[];
    items?: {
      id: string;
      name: string;
    }[];
  }[];
  firstKot?: {
    id?: string;
    minOrderValue: number;
    discountValue: number;
    isOn: boolean;
    items: string[];
    groupDiscount?: boolean;
    groupDiscountSetup?: {
      guestCount: number;
      minOrderValue: number;
    }[];
  }[];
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

export type OfferData = {
  offer: {
    id?: string;
    offerId?: string;
    brandId?: string;
    restaurants?: {
      restaurantId: string;
    }[];
    offerType: OfferType;
    name: string;
    description?: string;
    neverExpire: boolean;
    maxOrderLimit?: number;
    photos?: string[];
    videos?: string[];
    isOn: boolean;
    isForNewCustomers: boolean;
    isForRepeatedCustomers: boolean;
    isForInactiveCustomers?: boolean;
    inactiveFor?: number;
    groupDiscount: boolean;
    allDays: boolean;
    allowMultiDiscount: boolean;
    orderTypes: string[];
    offerWeekDays?: number[];
    allowReferral?: boolean;
    referralRewardType?: "default" | "custom";
    amountBasedDiscount?: {
      id?: string;
      minOrderValue: number;
      discountType: "percentage" | "flat";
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
};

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

export type RestaurantMenu = {
  id: string;
  name: string;
  items: RestaurantMenuItem[];
};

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

export type TierSetupData = {
  offerId?: string;
  id?: string;
  name?: string;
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

export type ReferralProgramData = {
  offerId?: string;
  id?: string;
  title?: string;
  restaurantId?: string;
  targetAmount?: number;
  rewardType: NthVisitSetupData["rewardType"];
  // loyaltyPoints?: number;
  spendAmount: number;
  loyaltyPoints: number;
  discountType: "percentage" | "flat";
  discountValue?: number;
  cashbackType: "percentage" | "flat";
  cashbackValue?: number;
  freeItemId?: string;
  item?: RestaurantMenuItem;
};

export type FeedbackRewardData = {
  offerId?: string;
  id?: string;
  restaurantId?: string;
  rewardType: NthVisitSetupData["rewardType"];
  loyaltyFor: string;
  loyaltyPoints: number;
  discountType: "percentage" | "flat";
  discountValue?: number;
  freeItemId?: string;
  item?: RestaurantMenuItem;
  freeItem?: RestaurantMenuItem[];
  showItems?: boolean;
};

export type LoyaltyData = {
  title?: string;
  offerId?: string;
  id?: string;
  targetAmount?: number;
  rewardType: NthVisitSetupData["rewardType"];
  // loyaltyPoints?: number;
  loyalty: {
    spendAmount: number;
    loyaltyPoints: number;
  };
  discountType: "percentage" | "flat";
  discountValue?: number;
  cashbackType: "percentage" | "flat";
  cashbackValue?: number;
  freeItem?: RestaurantMenuItem[];
  showItems?: boolean;
};

export type DiscountSetupData = {
  noOrderLimit: boolean;
  maxOrderLimit?: number;
  resetMaxOrders: boolean;
  enableForAllTypes: boolean;
  enableForAllDays: boolean;
  enableHappyHours: boolean;
  enableNeverExpire: boolean;
  allowMultiDiscount: boolean;
  discountStatus: boolean;
  isForNewCustomers: boolean;
  isForRepeatedCustomers: boolean;
  isForInactiveCustomers?: boolean;
  inactiveFor?: number;
  allowReferral?: boolean;
  referralType?: "default" | "custom";
  ReferralLoyalty?: LoyaltyData;
  fromDate?: string;
  toDate?: string;
  fromTime?: string;
  toTime?: string;
  selectedOrderTypes: string[];
  selectedWeekDays: string[];
  photos?: File[];
  videos?: File[];
  embeds?: string[];
};

export type Cart = {
  orderType?: string;
  tableName?: string;
  tableStatus?: string;
  guestCount?: string;
  reqAction?: string;
  status?: string;
  customerId?: string;
  customerName?: string;
  itemCount?: number;
  subTotal?: number;
  taxes?: number;
  discounts?: number;
  total?: number;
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

export type TableOrderData = {
  id: string;
  name?: string;
  phone?: string;
  guest: number;
  status: string;
  tableName?: string;
  tableId?: string;
  createdAt: string;
  bookDateTime?: string;
  occasion?: string;
  notes?: string;
};

export type BookingData = {
  id: string;
  user: {
    name: string;
    mobile: string;
  };
  name?: string;
  phone?: string;
  pax: number;
  status: string;
  bookTime: string;
  notes: string;
  createdAt: string;
  occasion?: string;
};

export type DeliverySettingData = {
  weekDay: number;
  name: string;
  isOn: boolean;
  slots: {
    name: string;
    start: number | null;
    end: number | null;
  }[];
};

export type OrderData = {
  id: string;
  status: string;
  groupId: string;
  aggregatorId?: string;
  aggregatorStatus: string;
  aggregatorRiderInfo?: {
    name: string;
    mobile: string;
  };
  total: number;
  subTotal: number;
  taxes: number;
  discount: number;
  createdAt: string;
  deliveryAddress?: string;
  deliveryTime?: string;
  orderType: {
    id: string;
    name: string;
    attribute: string;
  };
  customer: {
    id: string;
    name: string;
    mobile: string;
  };
  items: {
    id: string;
    ref: string;
    basePrice: number;
    customizedPrice: number;
    subQuantity: number;
    modifierText?: string;
    item: {
      id: string;
      name: string;
    };
  }[];
};

export type LocalStaff = {
  id?: string;
  name: string;
  mobile: string;
  role: string;
  createdAt: string;
};

export type ReportSummary = {
  today: number;
  count: number;
  yesterday?: {
    amount: number;
    count: number;
  };
  totalSales: number;
  totalCount: number;
  orderTypes: {
    name: string;
    count: number;
    total: number;
  }[];
  orderStatus: {
    name: string;
    total: number;
  }[];
  payments: {
    name: string;
    total: number;
  }[];
  apc?: {
    covers: number;
    count: number;
    total: number;
  };
};

export type SaleSummmaryData = {
  data: {
    restaurantId: string;
    billedAt?: Date;
    _count: number | null;
    _sum: {
      total: number | null;
      subTotal: number | null;
      taxes: number | null;
      discountAmount: number | null;
      discountOnItems: number | null;
      extraAmount: number | null;
    };
    _min: {
      invoiceNo: number | null;
    };
    _max: {
      invoiceNo: number | null;
    };
  }[];
  overAllStatus?: {
    restaurantId: string;
    status: string;
    _count: number | null;
    _sum: {
      total: number | null;
      subTotal: number | null;
    };
  }[];
  overallTypes?: {
    restaurantId: string;
    orderTypeId: string;
    billedAt?: Date;
    _count: number | null;
    _sum: {
      total: number | null;
      subTotal: number | null;
    };
  }[];
  overallPayments?: {
    paymentId: string;
    _count: number | null;
    _sum: {
      amount: number | null;
    };
  }[];
  apc: {
    [key: string]: {
      covers: number | null;
      count: number | null;
      total: number | null;
    };
  };
  stores: {
    [key: string]: string;
  };
  allTaxes: {
    id: string;
    name: string;
    percentage: string;
    taxType: string;
  }[];
  orderTypes: {
    id: string;
    name: string;
  }[];
  payments: {
    id: string;
    name: string;
  }[];
  taxes: any;
};

export type StoreSummaryData = {
  storeId: string;
  storeName: string;
  netSales: number;
  percentage: number;
  orderWise: Record<string, { count: number; amount: number }>;
  orderTypeWise: Record<string, { count: number; amount: number }>;
};

export type PrevoiusDayReport = {
  _count: number;
  _sum: {
    total: number | null;
  };
}[];

export type TodayTopItems = {
  id: string;
  qty: number;
  total: number;
  name: string;
}[];

export type DailyReportInput = {
  overall: {
    _count: number;
    _sum: {
      total: number | null;
    };
    _min: {
      total: number | null;
    };
    _max: {
      total: number | null;
    };
  }[];
  orderTypes: {
    name: string;
    count: number;
    total: number;
  }[];
  payments: {
    name: string;
    count: number;
    amount: number;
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

export type HourInput = {
  day: string;
  opening: string;
  closing: string;
};

export type RestaurantEditData = Restaurant & {
  brand: Brand & {
    business: Business & {
      brands: Brand[];
    };
  };
};

export type RestaurantInput = {
  id?: string;
  name: string;
  code?: string;
  address: string;
  area: string;
  city: string;
  pincode: string;
  upi?: string;
  fssai?: string;
  gst?: string;
  contact?: string;
  hours: HourInput[];
};

export type BillBoostSetupData = {
  offerId?: string;
  id?: string;
  guestCount: number;
  minOrderValue: number;
  offerType: "amount" | "item" | null;
  discountType?: "flat" | "percentage";
  discountValue?: number;
  capping?: number;
  isOn: boolean;
  freeItems?: RestaurantMenuItem[];
};

export type BillBoostUpsellData = {
  offerId?: string;
  id?: string;
  guestCount: number;
  minOrderValue: number;
  discountType?: "flat" | "percentage";
  discountValue?: number;
  capping?: number;
  isOn: boolean;
  items: RestaurantMenuItem[];
};

export type StaffData = {
  id: string;
  isActive: string;
  joinedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    mobile: string;
    permissions: string[];
  };
};

export type KeywordAnalysis = {
  id: string;
  placeId: string;
  placeTitle: string;
  allKeywords: string;
  placesInfo: any;
  TargetKeywords: {
    id: string;
    keyword: string;
    startRank: number;
    analysedOn: string;
    currentRank: number;
    currentUpdatedOn?: string;
  }[];
};

export type RedemptionSlot = {
  id?: string;
  loyaltyPoints: number;
  redeemType: "amount" | "item" | "cashback" | null;
  discountValue?: number;
  capping?: number;
  freeItem?: RestaurantMenuItem[];
  isOn: boolean;
};

export type ExcelMenuData = {
  Id: string | null;
  ERP_Id?: string | null;
  Main_Category: string | null;
  Category: string;
  Department?: string | null;
  Product_Name: string;
  Type: "non_veg" | "veg";
  Alias: string | null;
  Ean_Barcode: string | null;
  marginPricing?: boolean;
  costPrice?: number;
  sellingMargin?: number;
  Description: string | null;
  Product_Tag: string | null;
  Purchase_Item: "yes" | "no" | null;
  Purchase_Price?: number;
  Purchase_Unit?: string;
  Production_Item: "yes" | "no" | null;
  Production_Price?: number;
  Production_Unit?: string;
  Stock_Unit?: string;
  Stock_Factor?: number;
  Production_Factor?: number;
  Min_Stock?: number;
  Inventory_Main_Category?: string;
  Inventory_Sub_Category?: string;
  Prices: Record<string, number>;
  Modifiers: Record<string, number>;
  Taxes: Record<string, string>;
};
