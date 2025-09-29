import { BookingSettingData } from "../types";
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

// Get country phone code
export const getCountryPhoneCode = async () => {
  const { data } = await API.post("/signup/phonecode/get", {});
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

export const getServiceTerms = async () => {
  const { data } = await API.post("/terms", {});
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

// Get restaurant by slug
export const getRestaurantBySlug = async (slug: string) => {
  const { data } = await API.post("/restaurant/slug/get", {
    slug,
  });
  return data;
};

// Send OTP for login
export const sendLoginOtp = async (
  username: string,
  code: string,
  mobileLogin: boolean
) => {
  const { data } = await API.post("/fuvii/signup", {
    code,
    phone: username,
    mobileLogin,
  });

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

export const getUserCountryCode = async (userId: string) => {
  const { data } = await API.post("/fuvii/user/phonecode", {
    userId,
  });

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
