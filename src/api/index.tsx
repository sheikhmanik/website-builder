import {
  createOrderInput,
  NewMenuItemType,
  RestaurantMenu,
  RestaurantType,
} from "@/types";
import { Item } from "@/types/prisma";
import axios from "axios";

const API = axios.create({
  baseURL: "https://api.fuvii.com",
  withCredentials: false,
  headers: {
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((req) => {
  const user = localStorage.getItem("user") || "null";

  req.headers!["Authorization"] = `Bearer ${JSON.parse(user)?.token || ""}`;
  return req;
});

// Get country phone code
export const getCountryPhoneCode = async () => {
  const { data } = await API.post("/signup/phonecode/get", {});
  return data;
};

// Send OTP for login
export const sendLoginOtp = async (
  username: string,
  code: string,
  mobileLogin?: boolean
) => {
  const { data } = await API.post("/fuvii/signup", {
    code,
    phone: username,
    mobileLogin,
  });

  return data;
};

// Resend login OTP
export const resendEmailOtp = async (id: string) => {
  const { data } = await API.post("/fuvii/user/otp/email/resend", {
    id,
  });
  return data;
};

// Resend login OTP
export const resendMobileOtp = async (id: string) => {
  const { data } = await API.post("/fuvii/user/otp/mpbile/resend", {
    id,
  });
  return data;
};

export const registerUser = async (payload: {
  name: string;
  email: string;
  mobile: string;
  code: string;
}) => {
  const { data } = await API.post("/fuvii/user/signup", payload);

  return data;
};

export const verifyUserEmailOtp = async (payload: {
  id: string;
  otp: string;
}) => {
  const { data } = await API.post("/fuvii/user/email/verify", payload);
  return data;
};

export const verifyUserMobileOtp = async (payload: {
  id: string;
  otp: string;
}) => {
  const { data } = await API.post("/fuvii/user/mobile/verify", payload);
  return data;
};

export const createBusiness = async (payload: {
  id?: string;
  name: string;
  address: string;
  city: string;
  country: string;
  pincode: string;
  gstin?: string;
  userId: string;
}) => {
  const { data } = await API.post("/merchant/business/create", payload);
  return data;
};

export const createBrand = async (payload: {
  id?: string;
  name: string;
  userId: string;
  businessId: string;
}) => {
  const { data } = await API.post("/merchant/brand/create", payload);
  return data;
};

export const createRestaurant = async (payload: {
  name: string;
  address: string;
  city: string;
  country: string;
  contact?: string;
  location: string;
  pincode?: string;
  gstin?: string;
  fssai?: string;
  tools: string[];
  userId: string;
  businessId: string;
  brandId: string;
}) => {
  const { data } = await API.post("/merchant/restaurant/create", payload);
  return data;
};

// Get business
export const getBusiness = async (id: string) => {
  const { data } = await API.post("/fuvii/signup/business/get", {
    id,
  });
  return data;
};

export const getBrand = async (id: string) => {
  const { data } = await API.post("/fuvii/signup/brand/get", {
    id,
  });
  return data;
};

export const getLoginOtp = async (payload: {
  code?: string;
  username: string;
  isEmailLogin: boolean;
}) => {
  const { data } = await API.post("/fuvii/user/login", payload);
  return data;
};

export const verifyLoginOtp = async (payload: {
  id: string;
  otp: string;
  isEmailLogin: boolean;
}) => {
  const { data } = await API.post("/fuvii/user/login/verify", payload);
  return data;
};

// Get dine-in settings
export const getDineInSettings = async (restaurantId: string) => {
  const { data } = await API.post(
    `/restaurants/${restaurantId}/booking/settings/get`,
    {
      restaurantId,
    }
  );
  return data;
};

export const getTodayTableStatus = async (restaurantId: string) => {
  const { data } = await API.post(`/booking/get/today`, {
    restaurantId,
  });
  return data;
};

// Make a table booking
export const makeBooking = async (payload: {
  restaurantId: string;
  bookDateTime: string;
  guestCount: number;
  bookTitle: string;
  userId: string;
  occasion?: string;
  notes?: string;
}) => {
  const { data } = await API.post("/booking/create", payload);
  return data;
};

// Get restaurant menu
export const getRestaurantMenu = async (
  restaurantId: string,
  brandId: string,
  userId?: string
) => {
  const { data } = await API.post("/restaurants/menu", {
    restaurantId,
    brandId,
    userId,
  });

  return data;
};

// Get order types list
export const getOrderTypes = async (brandId: string) => {
  const { data } = await API.get(`/brand/${brandId}/ordertypes`);
  return data;
};

// Get dine-in settings
export const getDeliverySettings = async (restaurantId: string) => {
  const { data } = await API.post(`/delivery/settings/get`, {
    restaurantId,
  });
  return data;
};

export const updateItem = async (payload: {
  groupId: number;
  userId: string;
  userName: string;
  role: string;
  itemKey: string;
  item: RestaurantMenu["items"][0];
  modifiers: any;
  action: string;
  groupOrder: boolean;
  groupUserId?: string;
  offers: any;
  offerId?: string;
  offerType?: string;
  notes?: string;
  lat: number;
  lng: number;
}) => {
  const { data } = await API.post("/connection/cart/updateitem", payload);
  return data;
};

export const updateCart = async (payload: {
  groupId: number;
  userId: string;
  groupOrder: boolean;
  offers: any;
}) => {
  const { data } = await API.post("/connection/cart/updateitem", payload);
  return data;
};

// Save order in Fuvii server
export const saveOrder = async (payload: createOrderInput) => {
  const { data } = await API.post("/order/create", payload);
  return data;
};

export const addToGroupOrdering = async (payload: {
  userId: string;
  groupId: number;
}) => {
  const { data } = await API.post("/connection/grouporder/update", payload);
  return data;
};

export const removeFromGroupOrdering = async (payload: {
  userId: string;
  groupId: number;
}) => {
  const { data } = await API.post("/connection/grouporder/remove", payload);
  return data;
};

export const addToInteractiveOrdering = async (payload: {
  userId: string;
  groupId: number;
}) => {
  const { data } = await API.post("/connection/interactive/update", payload);
  return data;
};

export const cancelOrder = async (groupId: number, userId: string) => {
  const { data } = await API.post("/connection/order/cancel", {
    groupId,
    userId,
  });
  return data;
};

export const completeOrder = async (payload: {
  groupId: number;
  userId: string;
  paymode: string;
  deliveryAddress?: string;
  redeemAmount: number;
  usedLoyaltyPoints: number;
  loyaltyRedeemAmount: number;
  redeemMode?: string;
}) => {
  const { data } = await API.post("/connection/order/complete", {});
  return data;
};

export const refreshCart = async (groupId: number, userId: string) => {
  const { data } = await API.post("/connection/cart/get", {
    groupId,
    userId,
  });

  return data;
};

export const getConnections = async (userId: string) => {
  const { data } = await API.post("/connection/get", {
    status: "running",
    userId,
  });

  return data;
};

export const createConnection = async (payload: {
  userId: string;
  restaurantId: string;
  brandId: string;
  merchants: string[];
  tableName?: string;
  guestCount?: number;
  orderType: string;
  deliveryAddress?: string;
  deliveryLocation?: string;
}) => {
  const { data } = await API.post("/connection/create", payload);
  return data;
};

export const getMerchants = async (restaurantId: string) => {
  const { data } = await API.post("/merchant/list", {
    restaurantId,
  });
  return data;
};

export const sendNotificationToPOS = async (
  orderId: string,
  restaurantId: string,
  reqAction: string
) => {
  const { data } = await API.post("/pos/order/actionrequest", {
    restaurantId,
    orderId,
    reqAction,
  });

  return data;
};

export const getAddressFromLatLng = async (payload: {
  lat: number;
  lng: number;
}) => {
  const { data } = await API.post("/places/address", payload);
  return data;
};

// Search address
export const searchPlace = async (payload: {
  input: string;
  sessiontoken: string;
}) => {
  const { data } = await API.post("/places/search", payload);
  return data;
};

// Search address
export const getPlaceDetails = async (payload: {
  place_id: string;
  sessiontoken: string;
}) => {
  const { data } = await API.post("/places/get", payload);
  return data;
};

export const connectToPosOrder = async (userId: string, posOrder: any) => {
  const { data } = await API.post("/connection/create/from/pos", {
    userId,
    item: posOrder,
  });

  return data;
};

// Check existing POS orders
export const getExistingOrder = async (
  restaurantId: string,
  tableName: string
) => {
  const { data } = await API.post("/pos/table/order/check", {
    restaurantId,
    tableName,
  });
  return data;
};

export const getBusinessTaxes = async (businessId: string) => {
  const { data } = await API.get(`/business/${businessId}/taxes`);
  return data;
};

// List all categories
export const getCategories = async (brandId: string) => {
  const { data } = await API.post(`/brand/${brandId}/categories`, {});
  return data;
};

export const getCustomizations = async (
  brandId: string,
  variantType: "modifier" | "addon" | "combo"
) => {
  const { data } = await API.post(`/brand/${brandId}/customizations`, {
    type: variantType,
  });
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

export const followRestaurant = async (
  restaurantId: string,
  userId: string
) => {
  const { data } = await API.post("/follow/restaurant", {
    restaurantId,
    userId,
  });
  return data;
};

// Send ordder to merchanr for approval
export const sendOrderToMerchant = async (groupId: number, userId: string) => {
  const { data } = await API.post("/connection/order/send", {
    groupId,
    userId,
  });
  return data;
};

export const getPaymentCredentials = async () => {
  const { data } = await API.post("/payment/credentials", {});
  return data;
};

export const createPaymentOrder = async (amount: number) => {
  const { data } = await API.post("/payment/credentials", {});
  return data;
};

export const getOnlinePaymentStatus = async (restaurantId: string) => {
  const { data } = await API.post("/fuvii/restaurant/onlinepayment/check", {
    restaurantId,
  });

  return data;
};

export const getUserCountryCode = async (userId: string) => {
  const { data } = await API.post("/fuvii/user/phonecode", {
    userId,
  });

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

// Get restaurants
export const getRestaurants = async (userId: string) => {
  const { data } = await API.post("/merchant/business", {
    userId,
  });
  return data;
};

// Get "post a review" data
export const getPostReviewData = async () => {
  const { data } = await API.post("/review/data/get", {});
  return data;
};

export const postReview = async (payload: any) => {
  const { data } = await API.post("/postreview", payload);
  return data;
};

export const getUploadUrl = async (ext: string) => {
  const { data } = await API.get("/s3/presignedurl", {
    params: {
      ext,
    },
  });
  return data;
};

// Search restaurant
export const searchRestaurant = async (query: string) => {
  const { data } = await API.post("/restaurants/search", { query });
  return data;
};

// Search menu items
export const searchItems = async (query: string) => {
  const { data } = await API.post("/hashtag/search", { query });
  return data;
};

export const getGbpAccounts = async (code: string, businessId: string) => {
  const { data } = await API.post("/gbp/accounts/get", { code, businessId });
  return data;
};

export const getGbpLocations = async (
  businessId: string,
  accountId: string
) => {
  const { data } = await API.post("/gbp/locations/get", {
    businessId,
    accountId,
  });
  return data;
};

export const saveGbpLocations = async (payload: {
  businessId: string;
  accountId: string;
  accountName?: string;
  locationIds: {
    name: string;
    title: string;
  }[];
}) => {
  const { data } = await API.post("/gbp/locations/save", payload);
  return data;
};

export const getSavedGbpLocations = async (businessId: string) => {
  const { data } = await API.post("/gbp/locations/list/all", businessId);
  return data;
};

export const getGbpSummary = async (payload: {
  businessId: string;
  accountId: string;
  locationId: string;
  startDate: string;
  endDate: string;
}) => {
  const { data } = await API.post("/gbp/reviews/summary", payload);
  return data;
};

export const getGbpReviews = async (payload: {
  businessId: string;
  accountId: string;
  locationId: string;
  startDate: string;
  endDate: string;
  reviewRating: number;
}) => {
  const { data } = await API.post("/gbp/reviews/get", payload);
  return data;
};

export const removeGbpReviewReply = async (payload: {
  businessId: string;
  accountId: string;
  locationId: string;
  reviewId: string;
}) => {
  const { data } = await API.post("/gbp/reviews/reply/remove", payload);
  return data;
};

export const postGbpReviewReply = async (payload: {
  businessId: string;
  accountId: string;
  locationId: string;
  reviewId: string;
  comment: string;
}) => {
  const { data } = await API.post("/gbp/reviews/reply/post", payload);
  return data;
};

export const createGbpPost = async (payload: {
  businessId: string;
  accountId: string;
  locationId: string;
  summary: string;
  topicType: string;
  callToAction: any;
}) => {
  const { data } = await API.post("/gbp/post/send", payload);
  return data;
};

export const getServiceTerms = async () => {
  const { data } = await API.post("/terms", {});
  return data;
};

export const resendLoginOtp = async (
  username: string,
  mobileLogin: boolean
) => {
  const { data } = await API.post("/fuvii/signup/otp/resend", {
    code: "91",
    phone: username,
    mobileLogin,
  });

  return data;
};

export const updateProfile = async (payload: {
  id: string;
  name: string;
  email?: string;
  dob?: string;
  channelName: string;
}) => {
  const { data } = await API.post("/fuvii/signup/update", payload);

  return data;
};

export const verifyOtp = async (
  username: string,
  otpCode: string,
  mobileLogin: boolean
) => {
  const { data } = await API.post("/fuvii/signup/verify", {
    otp: otpCode,
    phone: username,
    mobileLogin,
  });

  return data;
};

export const getShareUrl = async (payload: {
  userId: string;
  profileId?: string;
  restaurantId?: string;
  offerId?: string;
  postId?: string;
  content: string;
}) => {
  const { data } = await API.post("/share/url/create", payload);
  return data;
};

export const getOrderForFeedback = async (orderId: string) => {
  const { data } = await API.post("/feedback/order/get", { orderId });

  return data;
};

export const getLastVisitForFeedback = async (
  brandId: string,
  userId?: string
) => {
  const { data } = await API.post("/feedback/lastvisit/get", {
    brandId,
    userId,
  });

  return data;
};

export const sendCampaignLinkClicked = async (token: string) => {
  const { data } = await API.post("/merchant/campaign/clicked", { token });

  return data;
};
