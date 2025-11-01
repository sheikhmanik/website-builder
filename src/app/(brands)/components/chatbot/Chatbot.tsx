"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useWebsiteData } from "../store/WebsiteDataContext";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { differenceInHours, format } from "date-fns";
import {
  BookingSetting,
  createOrderInput,
  OrderHistoryItem,
  OrderTypeSetting,
  RestaurantItem,
  RestaurantMenu,
  TablestatusData,
} from "@/types";
import {
  createPaymentOrder,
  getAddressFromLatLng,
  getDeliverySettings,
  getDineInSettings,
  getLastVisitForFeedback,
  getPaymentCredentials,
  getRestaurantMenu,
  getTodayTableStatus,
  saveOrder,
  sendOrderToMerchant,
} from "@/api";
import moment from "moment-timezone";
import { IoClose, IoCloseSharp } from "react-icons/io5";
import Link from "next/link";
import MenuItemCard from "./menu_item_card";
import useStateProvider from "@/store/state_provider";
import { useRazorpay, RazorpayOrderOptions } from "react-razorpay";
import { useFirebase } from "@/context/firebase_context";
import { useUser } from "@/context/customer_auth_context";
import SetDeliveryLocation from "@/components/orderonline/delivery_location";
import { getDistanceFromLatLonInKm } from "@/utils";
import CartItemCard from "./cart_item_card";
import Login from "@/components/customer_login";
import { usePathname } from "next/navigation";
import StarRating from "@/components/star_rating";
import UpsellItemCard from "./upsell_item_card";

export default function Chatbot() {
  const pathname = usePathname();
  const [isClosed, setIsClosed] = useState(
    pathname.indexOf("/post-review") >= 0
  );
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<
    {
      from: "user" | "bot";
      message: string;
      time: Date;
      buttons?: {
        id: string;
        label: string;
        url?: string;
      }[];
      menuItems?: RestaurantMenu;
      source?: string;
      bookingDetails?: {
        bookingId: string;
        pax: number;
        bookTime: string;
        restaurant: {
          id: string;
          address: string;
        };
      };
      type?: string;
      ui_type?: string;
    }[]
  >([
    {
      from: "bot",
      message: "Welcome to Demo Restaurant! What would you like to do today?",
      time: new Date(),
    },
    {
      from: "bot",
      message: "Choose an option below",
      time: new Date(),
      ui_type: "show_actions",
      buttons: [
        {
          id: "takeout",
          label: "Takeout",
        },
        {
          id: "delivery",
          label: "Delivery",
        },
        {
          id: "booking",
          label: "Book a Table",
        },
        {
          id: "review",
          label: "Write a Review",
        },
      ],
    },
  ]);
  const [proceeding, setProceeding] = useState(false);
  const [config, setConfig] = useState<BookingSetting[]>([]);
  const [tableStatus, setTableStatus] = useState<TablestatusData | null>(null);
  const [chooseDeliveryLocation, setChooseDeliveryLocation] = useState(false);

  const [activeComponent, setActiveComponent] = useState<string | null>(null);
  const [guestCount, setGuestCount] = useState(2);
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  const [items, setItems] = useState<RestaurantMenu[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderHistoryItem | null>(null);
  // Feedback states
  const [overallRatings, setOverallRatings] = useState(0);
  const [selectedItems, setSelectedItems] = useState<
    { id: string; name: string }[]
  >([]);
  const [itemRatings, setItemRatings] = useState<Record<string, number>>({});
  const [postText, setPostText] = useState("");
  const [googleReviewText, setGoogleReviewText] = useState("");

  const restaurantOffers = useStateProvider((state) => state.restaurantOffers);
  const setRestaurantOffers = useStateProvider(
    (state) => state.setRestaurantOffers
  );
  const [showUpsell, setShowUpsell] = useState(false);
  const [upsellItems, setUpsellItems] = useState<
    (RestaurantMenu["items"][0] & {
      offerId?: string;
      discountType: string;
      discountValue: number;
      minOrderValue: number;
    })[]
  >([]);
  const { data, loading } = useWebsiteData();
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const chatWindow = useRef<HTMLDivElement | null>(null);
  const groupId = useStateProvider((state) => state.groupId);
  const cartDate = useStateProvider((state) => state.cartDate);
  const setConnCartDate = useStateProvider((state) => state.setCartDate);
  const orderType = useStateProvider((state) => state.orderType);
  const setOrderType = useStateProvider((state) => state.setOrderType);
  const cartTotal = useStateProvider((state) => state.total);
  const cartItemCount = useStateProvider((state) => state.itemCount);
  const cartItems = useStateProvider((state) => state.items);
  const kotQueue = useStateProvider((state) => state.kotQueue);
  const reserCart = useStateProvider((state) => state.reset);
  const { updatePayment, requestCheckout, requestCancelOrder } = useFirebase();
  const { userId, userName, setLogin } = useUser();
  const { Razorpay } = useRazorpay();
  const bookingState = useRef<any>({ stage: "idle", data: {} });
  const existingOrderScanned = useRef(false);
  const finaltotal = useStateProvider(
    (state) =>
      state.total +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.total;
        }
        return acc;
      }, 0) || 0)
  );
  const finalSubtotal = useStateProvider(
    (state) =>
      state.subTotal +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.subTotal;
        }
        return acc;
      }, 0) || 0)
  );
  const finalDiscounts = useStateProvider(
    (state) =>
      state.discount +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.discount;
        }
        return acc;
      }, 0) || 0)
  );
  const finalTaxes = useStateProvider(
    (state) =>
      state.taxes +
      (state.kotQueue?.reduce((acc, kot) => {
        if (kot.status == "approved" || kot.status == "pendingcheckout") {
          acc += kot.taxes;
        }
        return acc;
      }, 0) || 0)
  );

  const restaurantId = "cm2yr7k0b05lzu078hao7ngxv";
  const brandId = "cm1wdlft100a5u0j8w7dke35y";
  const restaurantName = "Demo Restaurant";
  const reviewUrl = "https://g.page/r/CVQzPZHxbOapEAE/review";
  const intervalSlots: Record<number, string> = {
    0: "12:00 am",
    30: "12:30 am",
    60: "01:00 am",
    90: "01:30 am",
    120: "02:00 am",
    150: "02:30 am",
    180: "03:00 am",
    210: "03:30 am",
    240: "04:00 am",
    270: "04:30 am",
    300: "05:00 am",
    330: "05:30 am",
    360: "06:00 am",
    390: "06:30 am",
    420: "07:00 am",
    450: "07:30 am",
    480: "08:00 am",
    510: "08:30 am",
    540: "09:00 am",
    570: "09:30 am",
    600: "10:00 am",
    630: "10:30 am",
    660: "11:00 am",
    690: "11:30 am",
    720: "12:00 pm",
    750: "12:30 pm",
    780: "01:00 pm",
    810: "01:30 pm",
    840: "02:00 pm",
    870: "02:30 pm",
    900: "03:00 pm",
    930: "03:30 pm",
    960: "04:00 pm",
    990: "04:30 pm",
    1020: "05:00 pm",
    1050: "05:30 pm",
    1080: "06:00 pm",
    1110: "06:30 pm",
    1140: "07:00 pm",
    1170: "07:30 pm",
    1200: "08:00 pm",
    1230: "08:30 pm",
    1260: "09:00 pm",
    1290: "09:30 pm",
    1320: "10:00 pm",
    1350: "10:30 pm",
    1380: "11:00 pm",
    1410: "11:30 pm",
  };

  // Scroll to bottom whenever messages change
  useEffect(() => {
    const lastItem = history[history.length - 1];
    if (lastItem && lastItem.menuItems) {
      chatWindow?.current?.scrollBy(0, 300);
      return;
    }
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // Check cart already exists
  useEffect(() => {
    if (groupId && cartDate && !existingOrderScanned.current) {
      existingOrderScanned.current = true;
      const hoursDiff = differenceInHours(new Date(), new Date(cartDate));
      if (hoursDiff >= 2) {
        // Show running order
        setTimeout(() => {
          setHistory((h) => [
            ...h,
            {
              from: "bot",
              message:
                "You have an existing order. How do you want to proceed?",
              ui_type: "running_order_detected",
              time: new Date(),
            },
          ]);
          // Load online menu
          doLoadOnlineMenu(orderType);
        }, 1000);
      } else {
        setConnCartDate(null);
        setTimeout(() => {
          setHistory((h) => [
            ...h,
            {
              from: "bot",
              message: `${orderType.toUpperCase()} order`,
              time: new Date(),
            },
            {
              from: "bot",
              message: "Your cart",
              ui_type: "show_cart",
              time: new Date(),
            },
          ]);
        }, 1000);
      }
    }
  }, [groupId, cartDate]);

  useEffect(() => {
    if (cartTotal > 0 && restaurantOffers.length > 0) {
      restaurantOffers.forEach((off) => {
        if (off.offer.offerType == "itemBasedDiscount" && off.offer.isOn) {
          // Upsell offer found
          if (
            (off.offer.itemBasedDiscount?.[0]?.AmountBasedGroupDiscount?.[0]
              ?.minOrderValue ?? 99999999) <= cartTotal
          ) {
            // time to apply offer
            const offerItems: (RestaurantMenu["items"][0] & {
              offerId?: string;
              discountType: string;
              discountValue: number;
              minOrderValue: number;
            })[] = [];
            off.offer.itemBasedDiscount?.[0]?.baseItems?.forEach((bi) => {
              items.forEach((cat) => {
                cat.items.forEach((mi) => {
                  if (mi.id == bi.itemId) {
                    const idx = Object.values(cartItems).findIndex(
                      (ci) => ci.item.id == mi.id && !ci.offerId
                    );

                    if (idx < 0) {
                      offerItems.push({
                        ...mi,
                        offerId: off.offer.id,
                        minOrderValue:
                          off.offer.itemBasedDiscount?.[0]
                            ?.AmountBasedGroupDiscount?.[0]?.minOrderValue ?? 0,
                        discountType:
                          off.offer.itemBasedDiscount?.[0]?.discountType ??
                          "percentage",
                        discountValue:
                          off.offer.itemBasedDiscount?.[0]?.discountValue ?? 0,
                      });
                    }
                  }
                });
              });
            });

            // Is offer already applied
            const offerIdx = Object.values(cartItems).findIndex(
              (ci) => ci.offerId == off.offer.id
            );

            if (offerItems.length > 0 && offerIdx < 0) {
              setUpsellItems(offerItems);
              setShowUpsell(true);
            }
          }
        }
      });
    }
  }, [cartTotal]);

  const isToday = useMemo(() => {
    return (
      moment(new Date()).format("DD-MM-YYYY") ==
      moment(selectedDate).format("DD-MM-YYYY")
    );
  }, [selectedDate]);

  const covers = useMemo(() => {
    if (selectedDate && config) {
      const dayOfWeek = selectedDate.getDay();
      const settings = config.find((c) => c.weekDay == dayOfWeek);
      if (settings && settings.isOn) {
        return settings.maxCovers;
      }
    }
    return 0;
  }, [selectedDate, config]);

  const diningBufferTime = useMemo(() => {
    if (selectedDate && config) {
      const dayOfWeek = selectedDate.getDay();
      const settings = config.find((c) => c.weekDay == dayOfWeek);
      if (settings && settings.isOn) {
        return settings.avgDiningDuration;
      }
    }
    return 0;
  }, [selectedDate, config]);

  // const onlineTables = useMemo(() => {
  //   if (selectedDate) {
  //     const dayOfWeek = selectedDate.getDay();
  //     const settings = config.find((c) => c.weekDay == dayOfWeek);
  //     if (settings && settings.isOn) {
  //       return settings.tables;
  //     }
  //   }
  //   return [];
  // }, [selectedDate]);

  // Get available timeslots
  // 1. Get max capacity of online tables
  // 2. Check current bookings (currentTime - diningBufferTime)
  // 3. Get remaining tables
  // 4. add waiting list into covers count
  const timeSlots = useMemo(() => {
    const timeSlots: {
      title: string;
      slots: {
        value: number;
        label: string;
        enabled: boolean;
      }[];
    }[] = [];

    if (selectedDate) {
      const dayOfWeek = selectedDate.getDay();
      const settings = config.find((c) => c.weekDay == dayOfWeek);
      if (settings && settings.isOn) {
        if (settings.slots && settings.slots.length > 0) {
          const isToday =
            moment(new Date()).format("DD-MM-YYYY") ==
            moment(selectedDate).format("DD-MM-YYYY");

          const interval = settings.minTime;
          settings.slots.forEach((slot) => {
            let start = slot.start;
            let end = slot.end;

            if (isToday) {
              // Apply today logic
              const curTime =
                new Date().getHours() * 60 + new Date().getMinutes();
              const nextSlot = curTime + interval;
              while (end > start && start < nextSlot) {
                start += 30;
              }

              const availSlot: {
                title: string;
                slots: {
                  value: number;
                  label: string;
                  enabled: boolean;
                }[];
              } = {
                title: slot.name,
                slots: [],
              };

              if (start >= nextSlot && start <= end) {
                while (start <= end) {
                  let onTables =
                    tableStatus?.tables.reduce((acc: string[], t) => {
                      acc.push(t.id);
                      return acc;
                    }, []) || [];
                  let availTables = tableStatus?.tables.length || 0;
                  let availCovers =
                    tableStatus?.tables.reduce(
                      (acc, t) => acc + t.maxCapacity,
                      0
                    ) || 0;

                  tableStatus?.bookings.forEach((b) => {
                    const btime = moment(b.bookTime)
                      .tz("asia/calcutta")
                      .format("HH:mm");
                    const pts = btime.split(":");
                    const cnvHour = parseInt(pts[0]) * 60 + parseInt(pts[1]);
                    if (
                      start > cnvHour - diningBufferTime &&
                      start < cnvHour + diningBufferTime
                    ) {
                      // This slot has bookings
                      let pax = b.pax,
                        tIdx = 0;
                      while (pax > 0) {
                        if (tableStatus?.tables[tIdx]) {
                          if (tableStatus?.tables[tIdx].maxCapacity < pax) {
                            availTables -= 1;
                            availCovers -=
                              tableStatus?.tables[tIdx].maxCapacity;
                            pax -= tableStatus?.tables[tIdx].maxCapacity;
                          } else {
                            // One table enough for this booking
                            availTables -= 1;
                            availCovers -=
                              tableStatus?.tables[tIdx].maxCapacity;
                            pax = 0;
                          }
                        } else {
                          pax = 0;
                        }
                      }
                    }
                  });

                  tableStatus?.tableOrders.forEach((b) => {
                    if (
                      b.bookDateTime ||
                      (b.tableId && onTables.includes(b.tableId))
                    ) {
                      const btime = moment(b.bookDateTime || b.createdAt)
                        .tz("asia/calcutta")
                        .format("HH:mm");
                      const pts = btime.split(":");
                      const cnvHour = parseInt(pts[0]) * 60 + parseInt(pts[1]);
                      if (
                        start > cnvHour - diningBufferTime &&
                        start < cnvHour + diningBufferTime
                      ) {
                        // This slot has bookings
                        let pax = b.guest,
                          tIdx = 0;
                        while (pax > 0) {
                          if (tableStatus?.tables[tIdx]) {
                            if (tableStatus?.tables[tIdx].maxCapacity < pax) {
                              availTables -= 1;
                              availCovers -=
                                tableStatus?.tables[tIdx].maxCapacity;
                              pax -= tableStatus?.tables[tIdx].maxCapacity;
                            } else {
                              // One table enough for this booking
                              availTables -= 1;
                              availCovers -=
                                tableStatus?.tables[tIdx].maxCapacity;
                              pax = 0;
                            }
                          } else {
                            pax = 0;
                          }
                        }
                      }
                    }
                  });

                  availSlot.slots.push({
                    value: start,
                    label: intervalSlots[start] ?? "NA",
                    //enabled: availTables > 0 && availCovers >= guestCount,
                    enabled: availTables > 0 && availCovers >= 2,
                  });
                  start += 30;
                }
              }

              if (availSlot.slots.length > 0) {
                timeSlots.push(availSlot);
              }
            } else {
              if (start <= end) {
                const availSlot: {
                  title: string;
                  slots: {
                    value: number;
                    label: string;
                    enabled: boolean;
                  }[];
                } = {
                  title: slot.name,
                  slots: [],
                };

                while (start <= end) {
                  availSlot.slots.push({
                    value: start,
                    label: intervalSlots[start] ?? "NA",
                    enabled: true,
                  });
                  start += interval;
                }

                if (availSlot.slots.length > 0) {
                  timeSlots.push(availSlot);
                }
              }
            }
          });
        }
      }
    }

    return timeSlots;
  }, [selectedDate, diningBufferTime]);

  useEffect(() => {
    const cat = items.find((mi) => mi.id == activeCategory);
    if (cat) {
      setHistory((h) => [
        ...h,
        {
          from: "bot",
          message: `Please Select items from ${
            items.find((mi) => mi.id == activeCategory)?.name
          }`,
          ui_type: "show_menu_items",
          menuItems: cat,
          time: new Date(),
        },
      ]);
    }
  }, [activeCategory]);

  const loadTableBookingSettings = async () => {
    setProceeding(true);
    try {
      const [settings, todayStatus] = await Promise.all([
        getDineInSettings(restaurantId),
        getTodayTableStatus(restaurantId),
      ]);
      setTableStatus(todayStatus);
      setConfig(settings);
    } catch (e) {
      console.log(e);
    } finally {
      setProceeding(false);
    }
  };

  const doSendChat = async () => {
    if (message.trim() === "") return;
    if (activeComponent == "delivery_address") {
      const exAddress = window.localStorage.getItem("deliveryAddress");
      if (exAddress) {
        window.localStorage.setItem(
          "deliveryAddress",
          JSON.stringify({ ...JSON.parse(exAddress), address: message })
        );
      }
      setHistory((h) => [
        ...h,
        {
          from: "user",
          message: message,
          time: new Date(),
          //ui_type: "choose_category",
        },
        {
          from: "bot",
          message: "Delivery address confirmed",
          time: new Date(),
          //ui_type: "choose_category",
        },
        {
          from: "bot",
          message: "Please Select a category to order items",
          time: new Date(),
          ui_type: "choose_category",
        },
      ]);
      setActiveComponent(null);
      setMessage("");
      return;
    }
    setHistory((h) => [...h, { from: "user", message, time: new Date() }]);
    sendChatToAI(message);
    setMessage("");
  };

  const sendChatToAI = async (chatMsg: string) => {
    setProceeding(true);
    const { data } = await axios.post("https://aiagent.fuvii.com/chat", {
      // const { data } = await axios.post("http://127.0.0.1:9900/chat", {
      restaurant: {
        id: restaurantId,
        brandId,
        name: restaurantName,
        address:
          "Landmark 5, 2nd Ave, RBI Quarters, Besant Nagar, Chennai, Tamil Nadu 600090, India",
        city: "Chennai",
        area: "Adyar",
        maps_url: "https://maps.app.goo.gl/7RifKTbFXjEmdn6S8",
        menu_url: "https://fuvii.com/zwarma-brand/order-online",
        order_url: "https://fuvii.com/zwarma-brand/order-online",
        reservation_url: "https://fuvii.com/zwarma-brand/reserve-table",
        specialties: [
          "paneer tikka",
          "paneer 65",
          "mutton briyani",
          "chicken 65",
          "chicken tikka",
        ],
        offers: [{ name: "10% discount on orders above Rs.750" }],
        timings: {
          Sunday: "11am-10pm",
          Monday: "11am-10pm",
          Tuesday: "11am-10pm",
          Wednesday: "11am-10pm",
          Thursday: "11am-10pm",
          Friday: "11am-10pm",
          Saturday: "11am-10pm",
        },
      },
      customer: {
        customerId: userId,
        id: userId,
        name: userName,
        phone: "",
      },
      booking_state: bookingState.current,
      message: chatMsg,
    });

    if (data?.response) {
      bookingState.current = data.booking_state;
      if (data.type == "booking_success") {
        setActiveComponent(null);
        setHistory((h) => [
          ...h,
          {
            from: "bot",
            message: "Congrats! Your booking has been confirmed",
            ui_type: "booking_success",
            bookingDetails: {
              bookingId: data.debug_booking_response.item.bookingId,
              bookTime: data.debug_booking_response.item.bookTime,
              pax: data.debug_booking_response.item.pax,
              restaurant: {
                id: data.debug_booking_response.item.restaurant.id,
                address: data.debug_booking_response.item.restaurant.address,
              },
            },
            time: new Date(),
          },
        ]);
      } else if (data.action == "await_customer_verification") {
        // Prompt customer login
        if (!userId) {
          // setPopupLogin({
          //   popLogin: true,
          //   onComplete: () => {
          //     setTimeout(() => {
          //       sendChatToAI("user_verified");
          //     }, 1000);
          //   },
          // });
          setActiveComponent("login_window");
          setTimeout(() => {
            setHistory((h) => [
              ...h,
              {
                from: "bot",
                message: "Please provide your details",
                type: "login_window",
                time: new Date(),
              },
            ]);
          }, 500);
        } else {
          setActiveComponent("confirm_booking");
          setTimeout(() => {
            setHistory((h) => [
              ...h,
              {
                from: "bot",
                message: "Please confirm your booking details",
                ui_type: "confirm_booking",
                time: new Date(),
              },
            ]);
          }, 500);
        }
      } else {
        setHistory((h) => [
          ...h,
          {
            from: "bot",
            message: data.response,
            buttons: data.buttons,
            ui_type: data.ui_type,
            type: data.type,
            time: new Date(),
          },
        ]);
        setActiveComponent(data.ui_type ?? null);
        if (
          data.type == "booking_progress" &&
          data.ui_type == "guest_selector"
        ) {
          loadTableBookingSettings();
        }
      }
    }
    setProceeding(false);
  };

  const doSendBookingDate = async () => {
    if (!selectedDate) return;
    setHistory((h) => [
      ...h,
      {
        from: "user",
        message: format(selectedDate, "dd-MM-yyyy"),
        time: new Date(),
      },
    ]);
    setActiveComponent(null);
    sendChatToAI(format(selectedDate, "yyyy-MM-dd"));
  };

  const doSendBookingTime = async () => {
    if (!selectedTime) return;
    setHistory((h) => [
      ...h,
      {
        from: "user",
        message: intervalSlots[selectedTime],
        time: new Date(),
      },
    ]);
    setActiveComponent(null);
    sendChatToAI(intervalSlots[selectedTime]);
  };

  const doSendBookingGuest = async () => {
    if (!guestCount) return;
    setHistory((h) => [
      ...h,
      {
        from: "user",
        message: `${guestCount} Guest(s)`,
        time: new Date(),
      },
    ]);
    setActiveComponent(null);
    sendChatToAI(guestCount.toString());
  };

  const doSendBookingConfirm = async () => {
    if (!guestCount) return;
    setHistory((h) => [
      ...h,
      {
        from: "user",
        message: `confirm`,
        time: new Date(),
      },
    ]);
    setActiveComponent(null);
    sendChatToAI("confirm");
  };

  const doLoadOnlineMenu = async (selectedType: string) => {
    setProceeding(true);
    try {
      const resp = await getRestaurantMenu(restaurantId, brandId);
      setItems(resp.items);
      setRestaurant(resp.restaurant);
      setRestaurantOffers(resp.restaurant.offers);

      if (selectedType == "delivery") {
        setHistory((h) => [
          ...h,
          {
            from: "bot",
            message: "Please select your delivery location",
            time: new Date(),
            ui_type: "set_delivery_location",
          },
        ]);
      } else {
        setHistory((h) => [
          ...h,
          {
            from: "bot",
            message: "Please Select a category to order items",
            time: new Date(),
            ui_type: "choose_category",
          },
        ]);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setProceeding(false);
    }
  };

  // Get formatted booking date
  const getFormattedBookingDate = () => {
    if (bookingState.current?.data.date) {
      const pts = bookingState.current.data.date.toString().split("-");
      return format(
        new Date(
          parseInt(pts[0].toString()),
          parseInt(pts[1].toString()) - 1,
          parseInt(pts[2].toString())
        ),
        "dd-MM-yyyy"
      );
    }
    return "";
  };

  const getFormattedBookingTime = () => {
    if (bookingState.current?.data.time) {
      const pts = bookingState.current.data.time.toString().split(":");
      return (
        intervalSlots[
          parseInt(pts[0].toString()) * 60 + parseInt(pts[1].toString())
        ] ?? ""
      );
    }
    return "";
  };

  const doGetLastOrderDetails = async () => {
    //alert(userId);
    //if (!userId) return;
    setProceeding(true);
    try {
      const resp = await getLastVisitForFeedback(brandId, userId ?? undefined);
      if (resp) {
        setLastOrder(resp);
        const orderedItems: { id: string; name: string }[] = [];
        resp.items.forEach((mi: any) => {
          if (mi && !mi.item.name.toLowerCase().includes("water")) {
            orderedItems.push({
              id: mi.item.id,
              name: mi.item.name,
            });
          }
        });
        setSelectedItems(orderedItems);

        setHistory((h) => [
          ...h,
          {
            from: "bot",
            message: `I have found an order placed on ${format(
              new Date(resp.createdAt),
              "dd-MM-yyyy"
            )}`,
            time: new Date(),
          },
          {
            from: "bot",
            message: "Give overall star rating for the restaurant",
            ui_type: "overall_rating",
            time: new Date(),
          },
        ]);
      } else {
        setHistory((h) => [
          ...h,
          {
            from: "bot",
            message:
              "I can't find any past orders. Please palce an order to give a review.",
            ui_type: "show_actions",
            buttons: [
              {
                id: "takeout",
                label: "Takeout",
              },
              {
                id: "delivery",
                label: "Delivery",
              },
              {
                id: "booking",
                label: "Book a Table",
              },
              {
                id: "review",
                label: "Write a Review",
              },
            ],
            time: new Date(),
          },
        ]);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setProceeding(false);
    }
  };

  const doPostReview = async () => {
    setActiveComponent(null);
    if (overallRatings < 3) {
      setHistory((h) => [
        ...h,
        {
          from: "user",
          message: postText,
          time: new Date(),
        },
        {
          from: "bot",
          message: "Thank you. Your review has been sent to the restaurant.",
          time: new Date(),
        },
        {
          from: "bot",
          message: "Choose an option below",
          time: new Date(),
          ui_type: "show_actions",
          buttons: [
            {
              id: "takeout",
              label: "Takeout",
            },
            {
              id: "delivery",
              label: "Delivery",
            },
            {
              id: "booking",
              label: "Book a Table",
            },
            {
              id: "review",
              label: "Write a Review",
            },
          ],
        },
      ]);
    } else {
      if (googleReviewText) {
        setHistory((h) => [
          ...h,
          {
            from: "user",
            message: postText,
            time: new Date(),
          },
          {
            from: "bot",
            message: "Thank you. Your review has been sent to the restaurant.",
            time: new Date(),
          },
          {
            from: "bot",
            message:
              "Just tap on the button below to copy & paste on Google Reviews",
            ui_type: "post_to_google",
            time: new Date(),
          },
        ]);
      } else {
        setHistory((h) => [
          ...h,
          {
            from: "user",
            message: postText,
            time: new Date(),
          },
          {
            from: "bot",
            message: "Thank you. Your review has been sent to the restaurant.",
            time: new Date(),
          },
          {
            from: "bot",
            message: "Refining your feedback for Google reviews...",
            time: new Date(),
          },
        ]);

        setProceeding(true);
        const resp = await axios.post(
          "https://api.fuvii.com/keyword/analysis/list",
          {
            businessId: lastOrder?.restaurant.brand?.business?.id,
          }
        );

        const targetKeywords: string[] = [];
        if (resp?.data?.TargetKeywords) {
          resp?.data?.TargetKeywords.forEach((key: any) => {
            targetKeywords.push(key.keyword);
          });
        }

        const { data } = await axios.post(
          "https://aiagent.fuvii.com/googlereview/from/feedback",
          {
            restaurant_name: lastOrder?.restaurant.name,
            overall_rating: overallRatings,
            ambience_rating: 0,
            service_rating: 0,
            dishes: selectedItems.reduce((acc: Record<string, number>, mi) => {
              if (itemRatings[mi.id] >= 0) {
                acc[mi.name] = itemRatings[mi.id];
              }
              return acc;
            }, {}),
            comment: postText,
            city: lastOrder?.restaurant.city,
            seo_keywords: targetKeywords,
          }
        );
        setProceeding(false);

        if (data?.generated_review) {
          setGoogleReviewText(data.generated_review);

          setHistory((h) => [
            ...h,
            {
              from: "bot",
              message:
                "I have refined your feedback and drafted the below content to post on Google Reviews. Just tap on the button below to copy & paste on Google Reviews",
              ui_type: "post_to_google",
              time: new Date(),
            },
          ]);
        }
      }
    }
  };

  const initPayment = async () => {
    const resp = await getPaymentCredentials();
    // Create payment
    const payment = await createPaymentOrder(cartTotal * 100);
    const options: RazorpayOrderOptions = {
      key: resp.key,
      amount: cartTotal * 100, // Amount in paise
      currency: "INR",
      name: `Fuvii Order - ${groupId}`,
      description: "Online Order Payment",
      order_id: payment.id, // Generate order_id on server
      handler: async (response) => {
        if (response.razorpay_payment_id) {
          // onPaymentSuccess(
          //   response.razorpay_payment_id,
          //   deliveryAddress.address,
          //   selectedDate && selectedTime
          //     ? new Date(
          //         selectedDate.getFullYear(),
          //         selectedDate.getMonth(),
          //         selectedDate.getDate(),
          //         Math.floor(selectedTime / 60),
          //         Math.floor(selectedTime % 60),
          //         0
          //       ).toISOString()
          //     : undefined
          // );
          // Update payment
          updatePayment(response.razorpay_payment_id, "");
          const orderItems: Record<string, createOrderInput["items"][0]> = {};
          Object.values(cartItems).forEach((mi) => {
            if (!orderItems[mi.ref]) {
              orderItems[mi.ref] = {
                itemId: mi.item.id,
                ref: mi.ref,
                basePrice: mi.price,
                customizedPrice: mi.price,
                subQuantity: mi.quantity,
                discountValue: mi.discountValue ?? 0,
                subTotal: mi.subTotal,
                notes: mi.notes,
                modifierText: mi.modifierText,
                taxes: mi.item.itemTaxes.map((tx) => ({
                  taxId: tx.taxId,
                  taxAmount: tx.taxAmount,
                })),
              };
            } else {
              orderItems[mi.ref].subQuantity += mi.quantity;
              orderItems[mi.ref].subTotal += mi.subTotal;
              mi.item.itemTaxes.forEach((tx) => {
                const idx = orderItems[mi.ref].taxes.findIndex(
                  (t) => t.taxId == tx.taxId
                );
                if (idx >= 0) {
                  orderItems[mi.ref].taxes[idx].taxAmount += tx.taxAmount;
                } else {
                  orderItems[mi.ref].taxes.push({
                    taxId: tx.taxId,
                    taxAmount: tx.taxAmount,
                  });
                }
              });
            }
          });

          // Process KOT queue items
          kotQueue?.forEach((kot) => {
            Object.values(kot.cart).forEach((mi) => {
              if (!orderItems[mi.ref]) {
                orderItems[mi.ref] = {
                  itemId: mi.item.id,
                  ref: mi.ref,
                  basePrice: mi.price,
                  customizedPrice: mi.price,
                  subQuantity: mi.quantity,
                  discountValue: mi.discountValue ?? 0,
                  subTotal: mi.subTotal,
                  notes: mi.notes,
                  modifierText: mi.modifierText,
                  taxes: mi.item.itemTaxes.map((tx) => ({
                    taxId: tx.taxId,
                    taxAmount: tx.taxAmount,
                  })),
                };
              } else {
                orderItems[mi.ref].subQuantity += mi.quantity;
                orderItems[mi.ref].subTotal += mi.subTotal;
                mi.item.itemTaxes.forEach((tx) => {
                  const idx = orderItems[mi.ref].taxes.findIndex(
                    (t) => t.taxId == tx.taxId
                  );
                  if (idx >= 0) {
                    orderItems[mi.ref].taxes[idx].taxAmount += tx.taxAmount;
                  } else {
                    orderItems[mi.ref].taxes.push({
                      taxId: tx.taxId,
                      taxAmount: tx.taxAmount,
                    });
                  }
                });
              }
            });
          });

          // Save order to Fuvii
          let sale = null;
          try {
            sale = await saveOrder({
              id: null,
              restaurantId,
              aggregatorId: `Fuvii-${groupId.toString().substring(0, 6)}`,
              groupId,
              orderType,
              userId: userId!,
              totalQuantity: cartItemCount,
              subTotal: finalSubtotal,
              taxes: finalTaxes,
              total: finaltotal,
              isApproved: false,
              paymode: "online",
              paymentId: response.razorpay_payment_id,
              items: Object.values(orderItems),
            });
            const resp = await sendOrderToMerchant(groupId, userId!);
          } catch (e) {}
          requestCheckout(resp, sale?.id);
          // Send chat update
          setHistory((h) => [
            ...h,
            {
              from: "bot",
              message: `Thank you for ordering with us. Your payment of ₹${finaltotal} has been received. Your food is being prepared.`,
              time: new Date(),
            },
          ]);
          reserCart();
        } else {
          // onPaymentFailed();
          alert("Payment failed. Please try again later.");
        }
      },
    };
    const razorpayInstance = new Razorpay(options);
    razorpayInstance.open();
  };

  if (loading) return null;

  if (isClosed) {
    return (
      <div className="fixed right-2 sm:right-5 bottom-2 sm:bottom-5 z-50">
        <div
          className="bg-[#2A514E] p-3 rounded-full cursor-pointer"
          onClick={() => setIsClosed(false)}
        >
          <img src="/images/chatbot-icon.png" className="w-10 h-10" />
        </div>
      </div>
    );
  }

  return (
    <div className="fixed w-[97%] sm:max-w-[400px] right-2 sm:right-5 bottom-2 sm:bottom-5 z-50">
      <div className="relative rounded-lg overflow-hidden border-solid border-[1px] border-black/30">
        <div className="bg-[#2A514E] px-3 py-2.5 flex flex-row items-center gap-3">
          <img src="/images/chatbot-icon.png" className="w-10 h-10" />
          <div className="flex-1">
            <h3 className="text-base font-medium text-white">
              Demo Restaurant
            </h3>
            <p className="text-xs text-white">AI Assistant</p>
          </div>
          <IoCloseSharp
            onClick={() => setIsClosed(true)}
            size={26}
            className="text-white"
          />
        </div>
        <div
          className="h-[420px] sm:h-[380px] overflow-auto bg-white p-3 flex flex-col gap-3 relative"
          ref={chatWindow}
        >
          {history.map((h, idx) => (
            <div key={idx} className="w-full flex flex-col">
              <div
                className={`max-w-[85%] p-3 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-none ${
                  h.from === "bot"
                    ? "bg-[#2A514E] text-white"
                    : "bg-black/10 self-end"
                }`}
              >
                {/* <p className="text-xs text-gray-500 flex flex-row">
                  <span className="flex-1">
                    {h.from === "user" ? "You" : "Demo"}
                  </span>
                  <span>
                    {h.time.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </p> */}
                <p className="text-sm">{h.message}</p>
                {(h.buttons?.length ?? 0) > 0 &&
                  (h.buttons?.[0]?.label
                    ?.toLowerCase()
                    .includes("google maps") ||
                    h.buttons?.[0]?.label?.toLowerCase().includes("order") ||
                    h.buttons?.[0]?.label?.toLowerCase().includes("book")) && (
                    <Link
                      href={h.buttons?.[0]?.url ?? "#"}
                      target="_blank"
                      className="bg-white rounded-md text-sm font-semibold text-black p-1.5 cursor-pointer mt-2 inline-block"
                      onClick={() => {}}
                    >
                      {h.buttons?.[0]?.label}
                    </Link>
                  )}
                {(h.buttons?.length ?? 0) > 0 &&
                  h.ui_type == "show_actions" && (
                    <div className="flex flex-col gap-3 mt-3">
                      {h.buttons?.map((b) => (
                        <button
                          key={b.id}
                          className="bg-white rounded-md text-sm font-semibold text-black py-1.5 cursor-pointer"
                          onClick={() => {
                            setHistory((h) => [
                              ...h,
                              {
                                from: "user",
                                message: b.label,
                                time: new Date(),
                              },
                            ]);
                            if (b.id == "booking") {
                              sendChatToAI(b.label);
                              setOrderType("");
                            } else if (b.id == "review") {
                              //sendChatToAI(b.label);
                              // setHistory((h) => [
                              //   ...h,
                              //   {
                              //     from: "user",
                              //     message: b.label,
                              //     time: new Date(),
                              //   },
                              // ]);
                              if (!userId) {
                                setActiveComponent("login_window");
                                setTimeout(() => {
                                  setHistory((h) => [
                                    ...h,
                                    {
                                      from: "bot",
                                      message: "Please provide your details",
                                      type: "login_window",
                                      source: "feedback",
                                      time: new Date(),
                                    },
                                  ]);
                                }, 500);
                              } else {
                                setHistory((h) => [
                                  ...h,
                                  {
                                    from: "bot",
                                    message:
                                      "Checking for your last order in our restaurant.",
                                    time: new Date(),
                                  },
                                ]);
                                doGetLastOrderDetails();
                              }
                            } else {
                              setOrderType(b.id != "delivery" ? b.id : "");
                              doLoadOnlineMenu(b.id);
                            }
                          }}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                  )}
                {h.ui_type == "show_cart" && (
                  <div className="mt-1.5">
                    {cartItemCount == 0 && (
                      <p className="text-sm text-white">
                        No items found in your cart
                      </p>
                    )}
                    {cartItemCount > 0 && (
                      <>
                        <div className="flex flex-col gap-1">
                          {Object.values(cartItems).map((mi) => (
                            // <p
                            //   key={mi.ref}
                            //   className="text-sm text-white capitalize"
                            // >
                            //   {mi.item.name.toLowerCase()} x {mi.quantity}
                            // </p>
                            <CartItemCard
                              key={mi.ref}
                              {...{
                                item: mi,
                                restaurantId: restaurant?.id ?? "",
                                restaurantName: restaurant?.name ?? "",
                                brandId: restaurant?.brandId ?? "",
                                location: restaurant?.location ?? "",
                              }}
                            />
                          ))}
                        </div>
                        <p className="text-base text-white mt-2">
                          Total Amount: ₹{cartTotal}
                        </p>
                        <button
                          onClick={() => initPayment()}
                          className="text-sm bg-white rounded-md w-full text-black py-2.5 mt-3"
                        >
                          Pay to Confirm Order
                        </button>
                      </>
                    )}
                  </div>
                )}
                {h.ui_type == "booking_success" && (
                  <div className="mt-2 flex flex-col gap-1.5 text-sm">
                    <p>
                      Booking ID: <strong>{h.bookingDetails?.bookingId}</strong>
                    </p>
                    <p>
                      No. of guest(s): <strong>{h.bookingDetails?.pax}</strong>
                    </p>
                    <p>
                      Date of visit:{" "}
                      <strong>
                        {h.bookingDetails?.bookTime &&
                          format(
                            new Date(h.bookingDetails?.bookTime),
                            "dd-MM-yyyy"
                          )}
                      </strong>
                    </p>
                    <p>
                      Time of visit:{" "}
                      <strong>
                        {h.bookingDetails?.bookTime &&
                          format(
                            new Date(h.bookingDetails.bookTime),
                            "hh:mm a"
                          )}
                      </strong>
                    </p>
                    <p>
                      Venue:{" "}
                      <strong>{h.bookingDetails?.restaurant.address}</strong>
                    </p>
                  </div>
                )}
                {h.ui_type == "confirm_booking" &&
                  activeComponent == "confirm_booking" && (
                    <div className="mt-2 flex flex-col gap-1.5 text-sm">
                      <p>
                        No. of guest(s):{" "}
                        <strong>{bookingState.current?.data.guests}</strong>
                      </p>
                      <p>
                        Date of visit:{" "}
                        <strong>{getFormattedBookingDate()}</strong>
                      </p>
                      <p>
                        Time of visit:{" "}
                        <strong>{getFormattedBookingTime()}</strong>
                      </p>
                      <p>
                        Venue:{" "}
                        <strong>
                          {restaurant?.address ??
                            "Landmark 5, 2nd Ave, RBI Quarters, Besant Nagar, Chennai, Tamil Nadu 600090, India"}
                        </strong>
                      </p>
                      <button
                        className="w-full bg-white text-black
                     text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                        onClick={() => {
                          setTimeout(() => {
                            sendChatToAI("user_verified");
                          }, 1000);
                        }}
                      >
                        Confirm Booking
                      </button>
                    </div>
                  )}
                {h.ui_type == "set_delivery_location" && (
                  <button
                    className="w-full bg-white text-black
                     text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                    onClick={() => setChooseDeliveryLocation(true)}
                  >
                    Set Your Delivery Location
                  </button>
                )}
                {h.type == "booking_confirmation" && (
                  <button
                    className="w-full bg-[var(--button-bg)] text-[var(--button-text)] text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                    onClick={() => doSendBookingConfirm()}
                  >
                    Confirm
                  </button>
                )}
                {h.ui_type == "running_order_detected" && (
                  <div>
                    <p className="text-sm underline mt-2">
                      Items in your existing cart
                    </p>
                    <div className="flex flex-col gap-1">
                      {Object.values(cartItems).map((mi) => (
                        <p
                          key={mi.ref}
                          className="text-sm text-white capitalize"
                        >
                          {mi.item.name.toLowerCase()} x {mi.quantity}
                        </p>
                      ))}
                    </div>
                    <p className="text-base text-white mt-2">
                      Total Amount: ₹{cartTotal}
                    </p>
                    <button
                      className="w-full bg-white text-black
                     text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                      onClick={() => {
                        setConnCartDate(null);
                        setHistory((h) => [
                          ...h,
                          {
                            from: "bot",
                            message: "Your cart",
                            ui_type: "show_cart",
                            time: new Date(),
                          },
                        ]);
                      }}
                    >
                      Continue with exiting order
                    </button>
                    <button
                      className="w-full bg-[var(--button-bg)] text-[var(--button-text)] text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                      onClick={async () => {
                        const resp = confirm(
                          "Do you want to cancel your existing order?"
                        );

                        if (resp) {
                          await requestCancelOrder();
                          setConnCartDate(null);
                          setOrderType("");
                          setHistory((h) => [
                            ...h,
                            {
                              from: "bot",
                              message: "Your exiting order has been cancelled",
                              time: new Date(),
                            },
                            {
                              from: "bot",
                              message: "Choose an option below",
                              time: new Date(),
                              ui_type: "show_actions",
                              buttons: [
                                {
                                  id: "takeout",
                                  label: "Takeout",
                                },
                                {
                                  id: "delivery",
                                  label: "Delivery",
                                },
                                {
                                  id: "booking",
                                  label: "Book a Table",
                                },
                                {
                                  id: "review",
                                  label: "Write a Review",
                                },
                              ],
                            },
                          ]);
                        }
                      }}
                    >
                      Cancel the existing order
                    </button>
                  </div>
                )}
                {h.ui_type == "confirm_delivery_address" && (
                  <div>
                    <button
                      className="w-full bg-white text-black
                     text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                      onClick={() => {
                        setActiveComponent("delivery_address");
                        setHistory((h) => [
                          ...h,
                          {
                            from: "bot",
                            message: "Enter your complete delivery address",
                            time: new Date(),
                          },
                        ]);
                      }}
                    >
                      Edit Delivery Address
                    </button>
                    <button
                      className="w-full bg-[var(--button-bg)] text-[var(--button-text)] text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                      onClick={() => {
                        setHistory((h) => [
                          ...h,
                          {
                            from: "bot",
                            message: "Delivery address confirmed",
                            time: new Date(),
                            //ui_type: "choose_category",
                          },
                        ]);
                        setHistory((h) => [
                          ...h,
                          {
                            from: "bot",
                            message: "Please Select a category to order items",
                            time: new Date(),
                            ui_type: "choose_category",
                          },
                        ]);
                      }}
                    >
                      Confirm
                    </button>
                  </div>
                )}
                {h.ui_type == "overall_rating" && (
                  <div className="bg-white flex flex-col justify-center items-center mt-1.5 p-2 rounded-md">
                    <StarRating
                      size={34}
                      value={overallRatings}
                      enableRating={true}
                      onChangeRating={(newRating) => {
                        setOverallRatings(newRating);
                      }}
                    />
                    <button
                      className="w-full bg-[var(--button-bg)] text-[var(--button-text)] text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                      onClick={() => {
                        if (overallRatings <= 0) {
                          setHistory((h) => [
                            ...h,
                            {
                              from: "bot",
                              message: `Overall rating cannot be blank`,
                              time: new Date(),
                              //ui_type: "choose_category",
                            },
                          ]);
                          return;
                        }
                        setHistory((h) => [
                          ...h,
                          {
                            from: "user",
                            message: `Overall Ratings: ${overallRatings}`,
                            time: new Date(),
                            //ui_type: "choose_category",
                          },
                          {
                            from: "bot",
                            message: "Give ratings for the items you had",
                            ui_type: "item_ratings",
                            time: new Date(),
                            //ui_type: "choose_category",
                          },
                        ]);
                      }}
                    >
                      Confirm
                    </button>
                  </div>
                )}
                {h.ui_type == "item_ratings" && (
                  <div className="bg-white flex flex-col mt-1.5 p-2 rounded-md">
                    {selectedItems.map((si) => (
                      <div
                        className="flex flex-row items-center py-3 border-solid border-b-[1px] border-b-black/30"
                        key={si.id}
                      >
                        <p className="text-sm font-semibold flex-1 capitalize text-black">
                          {si.name.toLowerCase()}
                        </p>
                        <StarRating
                          size={22}
                          value={itemRatings[si.id] || 0}
                          enableRating={true}
                          onChangeRating={(newRating) => {
                            setItemRatings((prev) => ({
                              ...prev,
                              [si.id]: newRating,
                            }));
                          }}
                        />
                      </div>
                    ))}
                    <button
                      className="w-full bg-[var(--button-bg)] text-[var(--button-text)] text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                      onClick={() => {
                        setActiveComponent("short_review");
                        setTimeout(() => {
                          setHistory((h) => [
                            ...h,
                            {
                              from: "bot",
                              message:
                                "Thank you. Add your short review for the feedback",
                              time: new Date(),
                              ui_type: "short_review",
                            },
                          ]);
                        }, 500);
                      }}
                    >
                      Confirm
                    </button>
                    <button
                      className="text-black/50 text-xs underline mt-1.5 cursor-pointer"
                      onClick={() => {
                        setActiveComponent("short_review");
                        setTimeout(() => {
                          setHistory((h) => [
                            ...h,
                            {
                              from: "user",
                              message: "Skip",
                              time: new Date(),
                            },
                            {
                              from: "bot",
                              message: "Add your short review for the feedback",
                              time: new Date(),
                              ui_type: "short_review",
                            },
                          ]);
                        }, 500);
                      }}
                    >
                      Skip
                    </button>
                  </div>
                )}
                {h.ui_type == "short_review" &&
                  activeComponent == "short_review" && (
                    <div className="bg-white flex flex-col mt-1.5 p-2 rounded-md">
                      <textarea
                        onChange={(e) => setPostText(e.target.value)}
                        value={postText}
                        className="mt-2 border-solid border-[1px] border-black/40 rounded-md w-full py-3 text-left px-3 text-sm text-black"
                        placeholder="Write your short review"
                        rows={5}
                      ></textarea>
                      <button
                        className="text-black/50 text-xs mt-1.5 cursor-pointer text-left"
                        onClick={async () => {
                          setProceeding(true);
                          const resp = await axios.post(
                            "https://api.fuvii.com/keyword/analysis/list",
                            {
                              businessId:
                                lastOrder?.restaurant.brand?.business?.id,
                            }
                          );

                          const targetKeywords: string[] = [];
                          if (resp?.data?.TargetKeywords) {
                            resp?.data?.TargetKeywords.forEach((key: any) => {
                              targetKeywords.push(key.keyword);
                            });
                          }

                          const { data } = await axios.post(
                            "https://aiagent.fuvii.com/googlereview/from/feedback",
                            {
                              restaurant_name: lastOrder?.restaurant.name,
                              overall_rating: overallRatings,
                              ambience_rating: 0,
                              service_rating: 0,
                              dishes: selectedItems.reduce(
                                (acc: Record<string, number>, mi) => {
                                  if (itemRatings[mi.id] >= 0) {
                                    acc[mi.name] = itemRatings[mi.id];
                                  }
                                  return acc;
                                },
                                {}
                              ),
                              comment: postText,
                              city: lastOrder?.restaurant.city,
                              seo_keywords: targetKeywords,
                            }
                          );
                          setProceeding(false);

                          if (data?.generated_review) {
                            setPostText(data.generated_review);
                            setGoogleReviewText(data.generated_review);
                          }
                        }}
                      >
                        Draft a review message with AI based on your ratings
                      </button>
                      <button
                        className="w-full bg-[var(--button-bg)] text-[var(--button-text)] text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                        onClick={() => doPostReview()}
                      >
                        Confirm
                      </button>
                      <button
                        className="text-black/50 text-xs underline mt-1.5 cursor-pointer"
                        onClick={() => {
                          setHistory((h) => [
                            ...h,
                            {
                              from: "user",
                              message: "Skip",
                              time: new Date(),
                            },
                          ]);
                          doPostReview();
                        }}
                      >
                        Skip
                      </button>
                    </div>
                  )}
                {h.ui_type == "post_to_google" && (
                  <div className="mt-1.5 bg-white p-2 rounded-md">
                    <p className="text-sm text-black">{googleReviewText}</p>
                    <button
                      className="w-full bg-[var(--button-bg)] text-[var(--button-text)] text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                      onClick={() => {
                        navigator.clipboard
                          .writeText(googleReviewText)
                          .then(() => {
                            setHistory((h) => [
                              ...h,
                              {
                                from: "bot",
                                message: "Review text copied. Redirecting...",
                                time: new Date(),
                              },
                            ]);
                            setTimeout(() => {
                              document.location = reviewUrl;
                            }, 2000);
                          })
                          .catch((err) => {
                            alert("Failed to copy: " + err.toString());
                          });
                      }}
                    >
                      Copy & Paste on Google Reviews
                    </button>
                  </div>
                )}
              </div>
              {h.ui_type == "show_menu_items" && (
                <div className="flex flex-col gap-3 mt-3">
                  {h.menuItems?.items.map((mi) => (
                    <MenuItemCard
                      key={mi.id}
                      {...{
                        item: mi,
                        restaurantId: restaurantId,
                        restaurantName: restaurantName,
                        brandId: brandId,
                        location: "Adyar",
                        onChooseOrderType: () => {
                          alert("Please choose an order type");
                        },
                        onPromptLogin: () => {
                          setActiveComponent("login_window");
                          setTimeout(() => {
                            setHistory((h) => [
                              ...h,
                              {
                                from: "bot",
                                message: "Please provide your details",
                                type: "login_window",
                                source: "online_order",
                                time: new Date(),
                              },
                            ]);
                          }, 500);
                        },
                      }}
                    />
                  ))}
                </div>
              )}
              {h.ui_type == "choose_category" && (
                <div className="mt-5 w-full flex flex-row flex-wrap gap-3">
                  {items.map((mi) => (
                    <button
                      className="text-left border-solid border-[1px] border-[#ccc] capitalize text-sm text-black py-2 px-3 rounded-md cursor-pointer"
                      key={mi.id}
                      onClick={() => {
                        setHistory((h) => [
                          ...h,
                          {
                            from: "user",
                            message: mi.name,
                            time: new Date(),
                          },
                        ]);
                        setActiveCategory(mi.id);
                      }}
                    >
                      {mi.name.toLowerCase()}
                    </button>
                  ))}
                </div>
              )}
              {h.ui_type == "calendar" && (
                <div className="mt-5 flex flex-col self-end">
                  <DatePicker
                    onChange={(date: Date | null) => {
                      if (date && activeComponent == "calendar") {
                        setSelectedDate(date);
                      }
                      //setIsDatePickerOpen(false); // closes the calendar after selection
                    }}
                    disabled={activeComponent != "calendar"}
                    inline
                    minDate={new Date()} // optional: disable past dates
                  />
                  {activeComponent == "calendar" && (
                    <button
                      className="bg-[var(--button-bg)] text-[var(--button-text)] text-sm font-medium rounded-md py-2.5 mt-1 cursor-pointer"
                      onClick={() => doSendBookingDate()}
                    >
                      Confirm
                    </button>
                  )}
                </div>
              )}
              {h.ui_type == "timepicker" && timeSlots.length > 0 && (
                <div className="flex flex-col gap-2.5 mt-3">
                  <div className="border-solid border-[1px] border-black/20 rounded-md p-3.5">
                    <p className="text-sm">
                      All booking slots for today are closed. Please select a
                      different time or date.
                    </p>
                  </div>
                </div>
              )}
              {h.ui_type == "timepicker" && timeSlots.length > 0 && (
                <div>
                  <div className="flex flex-col gap-2.5 mt-3">
                    {timeSlots.map((item, idx) => (
                      <div
                        key={idx}
                        className="border-solid border-[1px] border-black/20 rounded-md p-3.5"
                      >
                        <h4 className="text-sm font-semibold">{item.title}</h4>
                        <div className="flex flex-row items-center gap-2.5 flex-wrap overflow-auto mt-3">
                          {item.slots.map((slot) =>
                            slot.enabled ? (
                              <button
                                key={slot.value}
                                disabled={activeComponent != "timepicker"}
                                onClick={() => setSelectedTime(slot.value)}
                                className={`border-solid border-[1px] ${
                                  slot.value == selectedTime
                                    ? "bg-[var(--button-bg)] text-[var(--button-text)]"
                                    : " border-black/50 text-black"
                                } rounded-md px-4 py-2 text-sm cursor-pointer hover:bg-[var(--button-bg)]/30`}
                              >
                                {slot.label}
                              </button>
                            ) : (
                              <button
                                key={slot.value}
                                disabled={activeComponent != "timepicker"}
                                className={`border-solid border-[1px] bg-black/20 border-black/20 text-black/50 rounded-md px-4 py-2 text-sm cursor-pointer hover:bg-[var(--button-bg)]/30`}
                              >
                                {slot.label}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  {activeComponent == "timepicker" && (
                    <button
                      className="w-full bg-[var(--button-bg)] text-[var(--button-text)] text-sm font-medium rounded-md py-2.5 mt-1 cursor-pointer"
                      onClick={() => doSendBookingTime()}
                    >
                      Confirm
                    </button>
                  )}
                </div>
              )}
              {h.ui_type == "guest_selector" && (
                <div className="w-full mt-5 border-solid border-[1px] border-[#ccc] rounded-md p-3">
                  <div className="flex flex-row flex-wrap items-center gap-2.5">
                    {Array.from({ length: covers }).map((_, i) => (
                      <button
                        key={i + 1}
                        disabled={activeComponent != "guest_selector"}
                        onClick={() => setGuestCount(i + 1)}
                        className={`border-solid border-[1px] ${
                          guestCount == i + 1
                            ? "bg-[var(--button-bg)] text-[var(--button-text)]"
                            : " border-black/50 text-black"
                        } rounded-xl px-4 py-2 text-base`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  {activeComponent == "guest_selector" && (
                    <button
                      className="w-full bg-[var(--button-bg)] text-[var(--button-text)] text-sm font-medium rounded-md py-2.5 mt-2 cursor-pointer"
                      onClick={() => doSendBookingGuest()}
                    >
                      Confirm
                    </button>
                  )}
                </div>
              )}
              {h.type == "login_window" &&
                activeComponent == "login_window" && (
                  <div className="w-full mt-5 border-solid border-[1px] border-[#ccc] rounded-md p-3">
                    <Login
                      onCancel={() => {}}
                      onComplete={(userId: string) => {
                        setLogin(userId);
                        if (h.source == "online_order") {
                          setActiveComponent(null);
                          const catId = activeCategory;
                          setActiveCategory(null);
                          setTimeout(() => {
                            setHistory((h) => [
                              ...h,
                              {
                                from: "bot",
                                message: "Please continue your order",
                                time: new Date(),
                              },
                            ]);
                            setActiveCategory(catId);
                          }, 500);
                        } else if (h.source == "feedback") {
                          setActiveComponent(null);
                          setTimeout(() => {
                            setHistory((h) => [
                              ...h,
                              {
                                from: "bot",
                                message:
                                  "Thank you. Checking for your last order in our restaurant.",
                                time: new Date(),
                              },
                            ]);
                            setTimeout(() => {
                              //alert("checking order details");
                              doGetLastOrderDetails();
                            }, 1000);
                          }, 500);
                        } else {
                          setActiveComponent("confirm_booking");
                          setTimeout(() => {
                            setHistory((h) => [
                              ...h,
                              {
                                from: "bot",
                                message: "Please confirm your booking details",
                                ui_type: "confirm_booking",
                                time: new Date(),
                              },
                            ]);
                          }, 500);
                        }
                      }}
                      showAsPage={true}
                    />
                  </div>
                )}
            </div>
          ))}
          {/* This invisible div acts as an anchor to scroll into view */}
          <div ref={messagesEndRef} />
        </div>
        {proceeding && (
          <div className="w-full bg-white px-3">
            <div className="flex flex-row items-center gap-1">
              <p className="text-xs text-black">Loading...</p>
              <img src="/images/chat-loading.gif" className="w-5 h-auto" />
            </div>
          </div>
        )}
        {["takeout", "delivery"].includes(orderType) &&
          !cartDate &&
          activeComponent != "delivery_address" && (
            <div className="flex flex-row bg-white p-3 gap-2 border-solid border-t-black/50 border-t-[1px]">
              <button
                className="flex-1 bg-black text-xs text-white rounded-md py-2.5"
                onClick={() => {
                  setHistory((h) => [
                    ...h,
                    {
                      from: "bot",
                      message: "Please Select a category to order items",
                      time: new Date(),
                      ui_type: "choose_category",
                    },
                  ]);
                }}
              >
                Categories
              </button>
              <button
                className="flex-1  bg-fuviigreen text-xs text-white rounded-md py-2.5"
                onClick={() =>
                  setHistory((h) => [
                    ...h,
                    {
                      from: "bot",
                      message: "Your cart",
                      ui_type: "show_cart",
                      time: new Date(),
                    },
                  ])
                }
              >
                View Cart (₹{cartTotal})
              </button>
            </div>
          )}
        <div className="flex flex-row bg-white px-3 py-2 border-solid border-t-[1px] border-t-black/20">
          <input
            type="text"
            placeholder="Type here..."
            disabled={
              activeComponent != null && activeComponent != "delivery_address"
            }
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyUp={(e) => {
              if (e.key.toLowerCase() == "enter") {
                doSendChat();
              }
            }}
            className="bg-white flex-1 outline-0 border-0 text-base"
          />
          <button onClick={() => doSendChat()}>
            <img src="/images/chat-send-btn.png" className="w-8 h-8" />
          </button>
        </div>
        <div className="flex flex-row bg-white items-center justify-center gap-1 py-2 border-solid border-t-[1px] border-t-black/20">
          <p className="text-xs">Powered by</p>
          <Link href="https://fuvii.com">
            <img src="/images/fuvii.png" className="w-auto h-4" />
          </Link>
        </div>
        {showUpsell && (
          <div className="w-full h-[60%] overflow-auto absolute left-0 bottom-0 p-5 bg-white border-solid border-t-[2px] border-t-[#ccc]">
            <div className="flex flex-row items-start">
              <h1 className="text-base font-semibold flex-1">
                Special Offer! Only for You!
              </h1>
              <IoClose
                onClick={() => setShowUpsell(false)}
                size={25}
                className="text-black"
              />
            </div>
            <div className="mt-5 grid grid-cols-1 gap-10">
              {upsellItems.map((mi) => (
                <UpsellItemCard
                  key={mi.id}
                  {...{
                    item: mi,
                    restaurantId: restaurant?.id ?? "",
                    restaurantName: restaurant?.name ?? "",
                    brandId: restaurant?.brandId ?? "",
                    location: restaurant?.location ?? "",
                    onChooseOrderType: () => {
                      //setShowOrderTypeCard(true);
                      //setOrderTypeError(true);
                      alert("Please choose an order type");
                    },
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {chooseDeliveryLocation && (
        <SetDeliveryLocation
          onClose={() => setChooseDeliveryLocation(false)}
          onSetLocation={async (lat: number, lng: number) => {
            const resp = await getAddressFromLatLng({
              lat,
              lng,
            });

            if (resp && resp.status == "OK") {
              let location = "";
              const completeAddress = resp["results"][0]["formatted_address"];
              resp["results"][0]["address_components"].forEach(
                (e: { types: string[]; long_name: string }) => {
                  if (
                    e.types.includes("sublocality") &&
                    e.types.includes("sublocality_level_1")
                  ) {
                    location = e.long_name;
                  }
                }
              );

              let validDeliveryLocation = true;
              const settings: OrderTypeSetting[] = await getDeliverySettings(
                restaurantId
              );
              settings.forEach((s) => {
                //if (s.orderType.attribute == "delivery") {
                if (s.deliveryValidation == "distance") {
                  const distance = getDistanceFromLatLonInKm(
                    restaurant!.latitude,
                    restaurant!.longitude,
                    lat,
                    lng
                  );

                  if (distance > (s.deliveryDistance ?? 0)) {
                    validDeliveryLocation = false;
                  }
                } else {
                  // Pincode based validation
                  validDeliveryLocation = false;
                  if (s.deliveryPincodes && s.deliveryPincodes.length > 0) {
                    s.deliveryPincodes.forEach((pincode) => {
                      if (completeAddress.includes(pincode)) {
                        validDeliveryLocation = true;
                      }
                    });
                  }
                }
                //}
              });

              if (validDeliveryLocation) {
                // Save delivery details in local storage
                window.localStorage.setItem(
                  "deliveryAddress",
                  JSON.stringify({
                    location: location,
                    address: completeAddress,
                    latitude: lat,
                    longitude: lng,
                  })
                );

                // Delivery order
                setChooseDeliveryLocation(false);
                setOrderType("delivery");
                setHistory((h) => [
                  ...h,
                  {
                    from: "bot",
                    message: `Delivery address: ${completeAddress}`,
                    time: new Date(),
                    ui_type: "confirm_delivery_address",
                  },
                ]);
              } else {
                alert(
                  "This restaurant does not deliver to your location at this moment."
                );
              }
            }
          }}
        />
      )}
    </div>
  );
}
