import {
  BookingSettingData,
  Business,
  DailyReportInput,
  DynamicOfferData,
  ExcelMenuData,
  FeedbackRewardData,
  NewMenuItemType,
  OfferData,
  OfferType,
  PrevoiusDayReport,
  ReferralProgramData,
  RestaurantEditData,
  RestaurantInput,
  RestaurantType,
  SaleSummmaryData,
  TodayTopItems,
} from "../types";
import { BusinessTax, Item } from "@/types/prisma";
import axios from "axios";
import { Brand } from "../types/prisma";

const API = axios.create({
  baseURL: "https://api.fuvii.com",
  //baseURL: "http://localhost:9500",
  withCredentials: false,
  headers: {
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json",
  },
});

// Add authorization header in all requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token") || "";
  req.headers!["Authorization"] = `Bearer ${token}`;
  return req;
});

// Login
export const validateLogin = async (username: string, password: string) => {
  const { data } = await API.post("/authenticate/merchant", {
    username,
    password,
  });
  return data;
};

export const validateApproval = async (userId: string) => {
  const { data } = await API.post("/authenticate/merchant/approval", {
    userId,
  });
  return data;
};

// Get restaurants
export const getRestaurants = async (userId: string) => {
  const { data } = await API.post("/merchant/business", {
    userId,
  });
  return data;
};

// Booking settings
export const saveBookingSettings = async (
  restaurantId: string,
  payload: {
    settings: BookingSettingData[];
    restaurants: string[];
  }
) => {
  const { data } = await API.post(
    `/restaurants/${restaurantId}/booking/settings/update`,
    payload
  );
  return data;
};

export const getBookingSettings = async (restaurantId: string) => {
  const { data } = await API.post(
    `/restaurants/${restaurantId}/booking/settings/get`,
    {}
  );
  return data;
};

// Dining spaces & tables
export const getDiningTables = async (restaurantId: string) => {
  const { data } = await API.post(`/diningtable/list`, { restaurantId });
  return data;
};

export const updateDiningTable = async (payload: {
  name: string;
  dinningSpaceId: string;
  restaurantId: string;
  minCapacity: number;
  maxCapacity: number;
  id: string;
}) => {
  const { data } = await API.post(`/diningtable/update`, payload);
  return data;
};

// Validate table name before create
export const validateDiningTableName = async (payload: {
  restaurantId: string;
  name: string;
  diningSpaceId: string;
}) => {
  const { data } = await API.post(`/diningtable/create/validate`, payload);
  return data;
};

// Create new dining table
export const createDiningTable = async (payload: {
  restaurantId: string;
  name: string;
  diningSpaceId: string;
  id?: string;
}) => {
  const { data } = await API.post(`/diningtable/create`, payload);
  return data;
};

// create dining space
export const createDiningSpace = async (payload: {
  restaurantId: string;
  name: string;
  id?: string;
}) => {
  const { data } = await API.post(`/diningspace/create`, payload);
  return data;
};

// Add a table order from dashboard
export const addTableOrder = async (payload: {
  id?: string;
  name?: string;
  phone?: string;
  guestCount: number;
  restaurantId: string;
  tableName?: string;
  tableId?: string;
  status: string;
  bookDateTime?: string;
  occasion?: string;
  notes?: string;
}) => {
  const { data } = await API.post(`/tableorder/upsert`, payload);
  return data;
};

export const getTableOrders = async (payload: { restaurantId: string }) => {
  const { data } = await API.post(`/tableorder/get`, payload);
  return data;
};

// Get order types list
export const getOrderTypes = async (brandId: string) => {
  const { data } = await API.get(`/brand/${brandId}/ordertypes`);
  return data;
};

// Change order type status
export const updateOrderTypeStatus = async (payload: {
  brandId: string;
  id: string;
  status: boolean;
}) => {
  const { data } = await API.post(
    `/brand/${payload.brandId}/ordertypes/update`,
    payload
  );
  return data;
};

// List all categories
export const getCategories = async (brandId: string) => {
  const { data } = await API.post(`/brand/${brandId}/categories`, {});
  return data;
};

// Create / update main category
export const upsertMainCategory = async (payload: {
  brandId: string;
  id?: string;
  name: string;
}) => {
  const { data } = await API.post(
    `/brand/${payload.brandId}/categories/main/create`,
    payload
  );
  return data;
};

// Create / update sub category
export const upsertSubCategory = async (payload: {
  brandId: string;
  id?: string;
  name: string;
  mainCategoryId: string;
}) => {
  const { data } = await API.post(
    `/brand/${payload.brandId}/categories/subcategory/create`,
    payload
  );
  return data;
};

// Update main category on / off
export const toggleMainCategoryStatus = async (payload: {
  brandId: string;
  id: string;
  status: boolean;
}) => {
  const { data } = await API.post(
    `/brand/${payload.brandId}/categories/main/toggle`,
    payload
  );
  return data;
};

// Update main category on / off
export const toggleSubCategoryStatus = async (payload: {
  brandId: string;
  id: string;
  status: boolean;
}) => {
  const { data } = await API.post(
    `/brand/${payload.brandId}/categories/sub/toggle`,
    payload
  );
  return data;
};

// Get business taxes
export const getBusinessTaxes = async (businessId: string) => {
  const { data } = await API.get(`/business/${businessId}/taxes`);
  return data;
};

export const postBusinessTax = async ({
  body,
  businessId,
}: {
  businessId: string;
  body: { id?: string; name: string; percentage: number; taxType: string };
}): Promise<BusinessTax> => {
  const { data } = await API.post(`/businesses/${businessId}/taxes`, body);
  return data;
};

export const getItemsSearch = async ({
  brandId,
  query,
}: {
  query: string;
  brandId: string;
}) => {
  const { data } = await API.post(`/brands/${brandId}/items/search`, { query });
  return data;
};

// Get total menu item count
export const getItemsCount = async ({
  brandId,
  restaurantId,
}: {
  restaurantId: string;
  brandId: string;
}) => {
  const { data } = await API.post(
    `/brands/${brandId}/${restaurantId}/items/count`
  );
  return data;
};

// Get menu items
export const getMenuItems = async (
  brandId: string,
  restaurantId: string,
  pageNo: number,
  itemId?: string,
  categoryId?: string
) => {
  const { data } = await API.post(`/brands/${brandId}/${restaurantId}/items`, {
    pageNo,
    itemId,
    categoryId,
  });
  return data;
};

export const getMenuItemsList = async (
  brandId: string,
  restaurantId: string,
  categoryId?: string
) => {
  const { data } = await API.post(
    `/brands/${brandId}/${restaurantId}/items/list`,
    {
      categoryId,
    }
  );
  return data;
};

export const addTaxToItem = async ({
  itemId,
  orderTypeId,
  restaurantId,
  taxId,
}: {
  taxId: string;
  restaurantId: string;
  itemId: string;
  orderTypeId: string;
}) => {
  const { data } = await API.patch(
    `/restaurants/${restaurantId}/items/${itemId}/order-types/${orderTypeId}/taxes/add/${taxId}`
  );
  return data;
};

export const removeTaxFromFoodItem = async ({
  itemId,
  orderTypeId,
  taxId,
  restaurantId,
}: {
  itemId: string;
  orderTypeId: string;
  taxId: string;
  restaurantId: string;
}) => {
  const { data } = await API.delete(
    `/restaurants/${restaurantId}/items/${itemId}/taxes/${orderTypeId}/${taxId}`
  );

  return data;
};

// Active / deactivate items
export const updateItemStatus = async (
  itemId: string,
  orderTypeId: string[],
  restaurantId: string,
  status: boolean
) => {
  const { data } = await API.post(
    `/restaurants/${restaurantId}/items/${itemId}/status`,
    {
      status,
      orderTypeId,
    }
  );
  return data;
};

// Save item updates
export const postBulkItems = async ({
  body,
  brandId,
  restaurantId,
}: {
  brandId: string;
  restaurantId: string;
  body: NewMenuItemType[];
}): Promise<Item> => {
  const { data } = await API.post(
    `/brands/${brandId}/restaurants/${restaurantId}/bulk/items`,
    body
  );
  return data;
};

// Get item customizations
// Modifiers / addons
export const getCustomizations = async (
  brandId: string,
  variantType: "modifier" | "addon" | "combo"
) => {
  const { data } = await API.post(`/brand/${brandId}/customizations`, {
    type: variantType,
  });
  return data;
};

export const updateModifierGroup = async (payload: {
  brandId: string;
  id: string;
  title: string;
}) => {
  const { data } = await API.post(
    `/brands/${payload.brandId}/modifier/update`,
    payload
  );
  return data;
};

export const updateModifierAttribute = async (payload: {
  brandId: string;
  id: string;
  name: string;
  groupId: string;
}) => {
  const { data } = await API.post(
    `/brands/${payload.brandId}/modifier/attribute/update`,
    payload
  );
  return data;
};

// List availble offers
export const listOffers = async (payload: {
  restaurantId: string;
  groupDiscount?: boolean;
  offerType?: OfferType;
  id?: string;
}) => {
  const { data } = await API.post("/offers/list", payload);
  return data;
};

// List availble offers
export const listReferralProgram = async (payload: {
  restaurantId: string;
  userId?: string;
  offerId?: string;
  id?: string;
}) => {
  const { data } = await API.post("/referralprogram/list", payload);
  return data;
};

// List availble offers
export const updateReferralProgram = async (payload: ReferralProgramData) => {
  const { data } = await API.post("/referralprogram/upsert", payload);
  return data;
};

// List availble offers
export const createOffer = async (payload: OfferData["offer"]) => {
  const { data } = await API.post("/offers/create", payload);
  return data;
};

// List dynamic offers
export const listDynamicOffers = async (restaurantId: string) => {
  const { data } = await API.post("/dynamicoffer/list", {
    restaurantId,
  });

  return data;
};

// create dynamic offers
export const createDynamicOffer = async (payload: DynamicOfferData) => {
  const { data } = await API.post("/dynamicoffer/create", payload);
  return data;
};

// Get restaurant menu
// Category grouped style
export const getRestaurantMenu = async (
  brandId: string,
  restaurantId: string
) => {
  const { data } = await API.post("/restaurants/menu", {
    brandId,
    restaurantId,
  });
  return data;
};

// Refresh user cart
export const refreshCart = async (groupId: number, userId: string) => {
  const { data } = await API.post("/connection/cart/get", {
    groupId,
    userId,
  });

  return data;
};

// Get existing interactive connections
export const getConnections = async (userId: string, status: string) => {
  const { data } = await API.post("/merchant/connection/get", {
    userId,
    status,
  });

  return data;
};

// Booking settings
export const saveOnlineOrderSettings = async (payload: {
  id?: string;
  restaurantId: string;
  orderTypeId?: string;
  isOn: boolean;
  autoAcceptKot: boolean;
  deliveryValidation: string;
  deliveryPincodes: string[];
  deliveryDistance: number;
  advanceOrder: boolean;
  advanceOrderDays: number;
  settings: {
    weekDay: number;
    name: string;
    isOn: boolean;
    slots: {
      name: string;
      start: number | null;
      end: number | null;
    }[];
  }[];
}) => {
  const { data } = await API.post(`/delivery/settings/update`, payload);
  return data;
};

export const getOnlineOrderSettings = async (restaurantId: string) => {
  const { data } = await API.post(`/delivery/settings/get`, {
    restaurantId,
  });
  return data;
};

// Load local staff
export const getLocalStaff = async (restaurantId: string) => {
  const { data } = await API.post(
    `/restaurants/${restaurantId}/getlocalstaff`,
    {}
  );
  return data;
};

// Add / update local staff
export const updateLocalStaff = async (payload: {
  id: string | null | undefined;
  name: string;
  mobile: string;
  role: string;
  restaurantId: string;
}) => {
  const { data } = await API.post(
    `/restaurants/${payload.restaurantId}/upsertlocalstaff`,
    payload
  );
  return data;
};

export const getOnlineOrders = async (restaurantId: string) => {
  const { data } = await API.post(`/onlineorder/list`, {
    restaurantId,
  });
  return data;
};

export const updateOnlineOrder = async (payload: {
  restaurantId: string;
  orderId: string;
  status: string;
}) => {
  const { data } = await API.post(`/onlineorder/update`, payload);
  return data;
};

export const cancelOnlineOrder = async (payload: {
  restaurantId: string;
  orderId: string;
}) => {
  const { data } = await API.post(`/onlineorder/cancel`, payload);
  return data;
};

export const completeOnlineOrder = async (payload: {
  restaurantId: string;
  orderId: string;
}) => {
  const { data } = await API.post(`/onlineorder/complete`, payload);
  return data;
};

export const assignDriverForOnlineOrder = async (payload: {
  restaurantId: string;
  orderId: string;
  name: string;
  mobile: string;
}) => {
  const { data } = await API.post(`/onlineorder/assign/driver`, payload);
  return data;
};

export const getSalesSumamry = async ({
  restaurantId,
  brandId,
  businessId,
  from_date,
  to_date,
  reportType,
  dayType,
  orderTypes,
}: {
  brandId: string;
  businessId: string;
  from_date?: string;
  to_date?: string;
  reportType: string;
  restaurantId?: string | null;
  dayType?: string;
  orderTypes?: string[];
}): Promise<SaleSummmaryData> => {
  const { data } = await API.post(`/reports/salesummary`, {
    restaurantId,
    brandId,
    businessId,
    from_date,
    to_date,
    reportType,
    dayType,
    orderTypes,
  });
  return data;
};

export const getDailyReport = async ({
  restaurantId,
  brandId,
  from_date,
  to_date,
}: {
  brandId: string;
  from_date: string;
  to_date: string;
  restaurantId?: string;
}): Promise<DailyReportInput> => {
  const { data } = await API.get(`/reports/daily`, {
    params: { restaurantId, brandId, from_date, to_date },
  });
  return data;
};

export const getYesterdayReport = async ({
  restaurantId,
  brandId,
  from_date,
  to_date,
}: {
  brandId: string;
  from_date: string;
  to_date: string;
  restaurantId?: string;
}): Promise<PrevoiusDayReport> => {
  const { data } = await API.get(`/reports/yesterday`, {
    params: { restaurantId, brandId, from_date, to_date },
  });
  return data;
};

export const getWeeklyReport = async ({
  restaurantId,
  brandId,
  from_date,
  to_date,
}: {
  brandId: string;
  from_date: string;
  to_date: string;
  restaurantId?: string;
}): Promise<PrevoiusDayReport> => {
  const { data } = await API.get(`/reports/weeksales`, {
    params: { restaurantId, brandId, from_date, to_date },
  });
  return data;
};

export const getMonthlyReport = async ({
  restaurantId,
  brandId,
  from_date,
  to_date,
}: {
  brandId: string;
  from_date: string;
  to_date: string;
  restaurantId?: string;
}): Promise<PrevoiusDayReport> => {
  const { data } = await API.get(`/reports/monthsales`, {
    params: { restaurantId, brandId, from_date, to_date },
  });
  return data;
};

export const getTodayTopItems = async ({
  restaurantId,
  brandId,
  from_date,
  to_date,
}: {
  brandId: string;
  from_date: string;
  to_date: string;
  restaurantId?: string;
}): Promise<TodayTopItems> => {
  const { data } = await API.get(`/reports/topsaleitems`, {
    params: { restaurantId, brandId, from_date, to_date },
  });
  return data;
};

export const getBusinessesWithBrands = async (
  userId: string
): Promise<
  (Business & {
    brands: Brand[];
  })[]
> => {
  const { data } = await API.get(`/users/${userId}/businesses/brands`);
  return data;
};

export const getRestaurantByOwnerId = async (
  userId: string,
  businessId?: string,
  role?: string
): Promise<RestaurantType[]> => {
  const { data } = await API.get(
    role
      ? `/user/${userId}/restaurants/${role}?businessId=${
          businessId ? businessId : ""
        }`
      : `/user/${userId}/restaurants?businessId=${businessId ? businessId : ""}`
  );

  if (data.length == 0) {
    const { data } = await API.get(
      `/user/${userId}/restaurants/staff?businessId=${
        businessId ? businessId : ""
      }`
    );
    return data;
  } else return data;
};

export const postBusiness = async (body: {
  id?: string | null;
  name: string;
  userId: string;
}) => {
  const { data } = await API.post(`/user/${body.userId}/business`, body);
  return data;
};

export const postBrand = async ({
  id,
  businessId,
  name,
}: {
  id?: string | null;
  name: string;
  businessId: string;
}): Promise<Brand> => {
  const { data } = await API.post(`/businesses/${businessId}/brands`, {
    id,
    name,
  });
  return data;
};

export const getRestaurant = async ({
  brandId,
  restaurantId,
}: {
  brandId: string;
  restaurantId: string;
}): Promise<RestaurantEditData> => {
  const { data } = await API.get(
    `/brands/${brandId}/restaurants/${restaurantId}`
  );
  return data;
};

export const postRestaurant = async ({
  brandId,
  input,
}: {
  input: RestaurantInput;
  brandId: string;
}): Promise<RestaurantType> => {
  const { data } = await API.post(`/brands/${brandId}/restaurants`, input);
  return data;
};

// Get staff list
export const getRestaurantStaff = async (restaurantId: string) => {
  const { data } = await API.post("/staff/list", {
    restaurantId,
  });
  return data;
};

// Create / update staff
export const createStaff = async (payload: {
  restaurantId: string;
  id?: string;
  name: string;
  mobile: string;
  email?: string;
  password: string;
  permissions: string[];
}) => {
  const { data } = await API.post("/staff/create", payload);
  return data;
};

export const getMarketingSettings = async (businessId: string) => {
  const { data } = await API.post("/marketing/settings/get", { businessId });
  return data;
};

export const updateMarketingSettings = async (payload: {
  businessId: string;
  channel: string;
  isOn: boolean;
  credits: number;
  maxSendLimit: number;
  inactivityInterval: number;
  enableGreetings: boolean;
  greetingsInterval: number;
  enableFeedback: boolean;
  maxFollowupLimit: number;
}) => {
  const { data } = await API.post("/marketing/settings/update", payload);
  return data;
};

export const getGoogleReviewSettings = async (businessId: string) => {
  const { data } = await API.post("/googlereviews/settings/get", {
    businessId,
  });
  return data;
};

export const updateGoogleReviewSSettings = async (payload: {
  businessId: string;
  isOn: boolean;
  pastReplyCount: number;
}) => {
  const { data } = await API.post("/googlereviews/settings/update", payload);
  return data;
};

export const getKeywordAnalysis = async (businessId: string) => {
  const { data } = await API.post("/keyword/analysis/list", {
    businessId,
  });
  return data;
};

export const saveKeywordAnalysis = async (payload: {
  businessId: string;
  placeId: string;
  placeTitle: string;
  allKeywords: string[];
  placesInfo: any;
}) => {
  const { data } = await API.post("/keyword/analysis/save", payload);
  return data;
};

export const saveTargetKeyword = async (payload: {
  businessId: string;
  id: string;
  keyword: string;
  myRank: number;
}) => {
  const { data } = await API.post("/keyword/analysis/target/save", payload);
  return data;
};

export const removeTargetKeyword = async (payload: {
  businessId: string;
  id: string;
  keyword: string;
}) => {
  const { data } = await API.post("/keyword/analysis/target/remove", payload);
  return data;
};

// get redemption list
export const getRedemptionsList = async (restaurantId: string) => {
  const { data } = await API.post("/redemption/list", {
    restaurantId,
  });
  return data;
};

// create redemption
export const createRedemptions = async (payload: {
  id?: string;
  restaurantId: string;
  loyaltyPoints: number;
  redeemType: string;
  discountValue?: number;
  capping?: number;
  freeItemId?: string;
  isOn: boolean;
}) => {
  const { data } = await API.post("/redemption/create", payload);
  return data;
};

// List availble offers
export const listFeedbackRewards = async (payload: {
  restaurantId: string;
  userId?: string;
  offerId?: string;
  id?: string;
}) => {
  const { data } = await API.post("/feedback/rewards/list", payload);
  return data;
};

// List availble offers
export const updateFeedbackRewards = async (payload: FeedbackRewardData) => {
  const { data } = await API.post("/feedback/rewards/upsert", payload);
  return data;
};

// Upload excel data
export const uploadExcelData = async (
  businessId: string,
  brandId: string,
  restaurantId: string,
  excelData: ExcelMenuData[],
  modifierData: any,
  addonData: any
) => {
  const { data } = await API.post(
    `restaurants/${businessId}/${brandId}/${restaurantId}/uploadmenuexcel`,
    { excelData, modifierData, addonData }
  );
  return data;
};

export const getS3UploadUrl = async (ext: string) => {
  const { data } = await API.get("/s3/presignedurl", {
    params: {
      ext,
    },
  });
  return data;
};

export const uploadFileToS3 = async (
  s3Url: string,
  filename: string,
  file: File | null
) => {
  if (file) {
    const photoUrl = `https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/${filename}`;
    // Upload to S3 target
    await axios.put(s3Url, file, {
      headers: {
        "Content-Type": file.type,
      },
    });
    return photoUrl;
  }
  return "";
};
