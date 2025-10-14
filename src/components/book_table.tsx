"use client";
import {
  getDineInSettings,
  getRestaurantMenu,
  getTodayTableStatus,
  makeBooking,
} from "@/api/index";
import { BookingSetting, RestaurantItem, TablestatusData } from "@/types/index";
import moment from "moment-timezone";
import { useRouter } from "next/navigation";
import { FC, use, useEffect, useMemo, useState } from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import { toast } from "react-toastify";
import Link from "next/link";
import Loading from "./shimmer_loading";
import { useUser } from "@/context/user_context";
import Auth from "./auth";

type Props = {
  onClose: () => void;
};

const BookaTable: FC<Props> = ({ onClose }) => {
  const [loading, setLoading] = useState(true);
  const [loadingTimeSlots, setLoadingTimeSlots] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [restaurant, setRestaurant] = useState<RestaurantItem | null>(null);
  const [config, setConfig] = useState<BookingSetting[]>([]);
  const [tableStatus, setTableStatus] = useState<TablestatusData | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [notes, setNotes] = useState("");
  const [occasion, setOccasion] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const { userId } = useUser();
  const { back } = useRouter();

  const restaurantId = "cm2yr7k0b05lzu078hao7ngxv";
  const brandId = "cm1wdlft100a5u0j8w7dke35y";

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

  useEffect(() => {
    loadRestaurant();
  }, [restaurantId, brandId]);

  useEffect(() => {
    if (!restaurant) return;
    loadTableBookingSettings();
  }, [restaurant]);

  const loadRestaurant = async () => {
    const resp = await getRestaurantMenu(restaurantId, brandId);
    setRestaurant(resp.restaurant);
  };

  const nextBookingDates = useMemo(() => {
    const nextBookingDates: {
      label: string;
      desc: string;
      datetime: Date;
    }[] = [];

    if (config && config.length > 0) {
      const dayOfWeek = new Date().getDay();
      const settings = config.find((c) => c.weekDay == dayOfWeek);
      if (settings && (settings.maxTime ?? 0) > 0) {
        let maxDays = (settings.maxTime ?? 0) / 60 / 24;
        let dayCount = 0;

        while (maxDays > 0) {
          const dateTime = new Date();
          dateTime.setDate(dateTime.getDate() + dayCount);

          nextBookingDates.push({
            label: dayCount == 0 ? "Today" : moment(dateTime).format("dddd"),
            desc: moment(dateTime).format("DD MMM"),
            datetime: dateTime,
          });
          maxDays -= 1;
          dayCount += 1;
        }
      }
    }

    return nextBookingDates;
  }, [config]);

  useEffect(() => {
    if (nextBookingDates.length > 0 && !selectedDate) {
      setSelectedDate(nextBookingDates[0].datetime);
    }
  }, [nextBookingDates]);

  const isToday = useMemo(() => {
    return (
      moment(new Date()).format("DD-MM-YYYY") ==
      moment(selectedDate).format("DD-MM-YYYY")
    );
  }, [selectedDate]);

  const covers = useMemo(() => {
    if (selectedDate) {
      const dayOfWeek = selectedDate.getDay();
      const settings = config.find((c) => c.weekDay == dayOfWeek);
      if (settings && settings.isOn) {
        return settings.maxCovers;
      }
    }
    return 0;
  }, [selectedDate]);

  const diningBufferTime = useMemo(() => {
    if (selectedDate) {
      const dayOfWeek = selectedDate.getDay();
      const settings = config.find((c) => c.weekDay == dayOfWeek);
      if (settings && settings.isOn) {
        return settings.avgDiningDuration;
      }
    }
    return 0;
  }, [selectedDate]);

  const onlineTables = useMemo(() => {
    if (selectedDate) {
      const dayOfWeek = selectedDate.getDay();
      const settings = config.find((c) => c.weekDay == dayOfWeek);
      if (settings && settings.isOn) {
        return settings.tables;
      }
    }
    return [];
  }, [selectedDate]);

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
                    enabled: availTables > 0 && availCovers >= guestCount,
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
  }, [selectedDate, diningBufferTime, guestCount]);

  const loadTableBookingSettings = async () => {
    if (!restaurant) return;
    const [settings, todayStatus] = await Promise.all([
      getDineInSettings(restaurantId),
      getTodayTableStatus(restaurantId),
    ]);
    setTableStatus(todayStatus);
    setConfig(settings);
    setLoading(false);
  };

  const doSubmitBooking = async () => {
    if (!restaurant) return;

    if (!selectedDate) {
      toast.error("Valid date of visit is required");
      return;
    }
    if (!selectedTime) {
      toast.error("Valid time of visit is required");
      return;
    }

    // if (!userId) {
    //   setPopupLogin({ popLogin: true });
    //   return;
    // }

    const bookDateTime = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate(),
      Math.floor(selectedTime / 60),
      Math.floor(selectedTime % 60),
      0
    );

    setLoading(true);
    const resp = await makeBooking({
      restaurantId: restaurant.id,
      guestCount,
      bookTitle: "Reservation",
      userId: userId!,
      bookDateTime: bookDateTime.toISOString(),
      occasion,
      notes,
    });

    if (resp && resp?.item?.id) {
      alert("Your request has been sent to the restaurant.");
    } else {
      alert("Something went wrong. Please try again.");
    }
    setLoading(false);
    // Reload the widget
    document.location.reload();
    //back();
  };

  return (
    <>
      {/* {restaurant && (
        <MetaTags
          title={`Book a table at ${restaurant?.name}, ${restaurant?.location} in Chennai |  Fuvii`}
          descrition={`Discover the latest offers and special deals at ${restaurant?.name} in ${restaurant?.location}. Enjoy discounts, promotions, and exclusive dining offers.`}
        />
      )} */}

      <div className="flex flex-col">
        <div className="flex-1 flex flex-col">
          <div className="flex-1 flex flex-col">
            {loading ? (
              <Loading />
            ) : (
              <div className="flex flex-col">
                {/* <div className="flex flex-row items-center gap-4 bg-black p-4">
                  <h3 className="text-sm font-semibold text-white flex-1">
                    Book a Table Demo
                  </h3>
                  <button
                    //href={"#"}
                    onClick={() => setShowSignup(true)}
                    className="bg-white text-sm font-semibold rounded-md px-4 py-2"
                  >
                    Edit Settings
                  </button>
                  <button
                    //href={"/floorplan"}
                    onClick={() => onClose()}
                    className="bg-white text-sm font-semibold rounded-md px-4 py-2"
                  >
                    Close
                  </button>
                </div> */}
                {userId ? (
                  <>
                    <div className="flex flex-col sm:flex-row items-center bg-black rounded-md px-5 py-3.5 mb-5">
                      <div className="flex flex-col flex-1">
                        <p className="text-lg font-medium text-white">
                          You are in demo mode
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col sm:flex-row items-center bg-black rounded-md px-5 py-3.5 mb-5">
                      <div className="flex flex-col flex-1">
                        <p className="text-lg font-medium text-white">
                          You are in preview mode
                        </p>
                        <p className="text-sm text-white">
                          Signup now to save your changes instantly
                        </p>
                      </div>
                      <div className="flex flex-row items-center mt-2">
                        <button
                          onClick={() => setShowSignup(true)}
                          className="bg-fuviiblue text-sm sm:text-lg text-white rounded-md font-medium px-5 py-2.5 cursor-pointer"
                        >
                          Free Signup
                        </button>
                        {/* <IoClose
                size={27}
                color="#fff"
                className="ml-5"
                onClick={() => onClose()}
              /> */}
                      </div>
                    </div>
                  </>
                )}

                <div className="flex flex-col p-4">
                  {!config ||
                    (config.length == 0 && (
                      <p className="text-sm font-semibold text-center mt-8">
                        This restaurant does not accept bookings at this moment.
                      </p>
                    ))}
                  <div>
                    <h2 className="text-base font-semibold">Book a Table</h2>
                    <p className="text-sm text-black/50 q">
                      {restaurant?.name}, {restaurant?.location}
                    </p>
                    {/* <p className="text-sm font-normal mt-3">
                      Book your visit and{" "}
                      <span className="font-semibold">earn cashback ₹30</span>{" "}
                      by uploading your restaurant bill!
                    </p> */}

                    <div className="p-4 border-solid border-[1px] border-black/50 rounded-lg mt-3">
                      <p className="text-base font-semibold">
                        Choose No. of Guest(s)
                      </p>
                      <p className="text-xs">
                        Want to add more customers?{" "}
                        {userId ? (
                          <Link
                            href={"/dashboard/booking/settings"}
                            className="text-fuviiblue underline"
                          >
                            Edit Settings
                          </Link>
                        ) : (
                          <button
                            onClick={() => setShowSignup(true)}
                            className="text-fuviiblue underline"
                          >
                            Edit Settings
                          </button>
                        )}
                      </p>
                      <div className="flex flex-row items-center gap-2.5 whitespace-nowrap overflow-auto mt-3 no-scrollbar">
                        {Array.from({ length: covers }).map((_, i) => (
                          <button
                            key={i + 1}
                            onClick={() => setGuestCount(i + 1)}
                            className={`border-solid border-[1px] ${
                              guestCount == i + 1
                                ? "border-fuviiblue bg-fuviiblue text-white"
                                : " border-black/50 text-black"
                            } rounded-xl px-4 py-2 text-base`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 border-solid border-[1px] border-black/50 rounded-lg mt-3">
                      <p className="text-base font-semibold">
                        Select your date of visit
                      </p>
                      <p className="text-xs">
                        Want to show more dates?{" "}
                        {userId ? (
                          <Link
                            href={"/dashboard/booking/settings"}
                            className="text-fuviiblue underline"
                          >
                            Edit Settings
                          </Link>
                        ) : (
                          <button
                            onClick={() => setShowSignup(true)}
                            className="text-fuviiblue underline"
                          >
                            Edit Settings
                          </button>
                        )}
                      </p>
                      <div className="flex flex-row items-center gap-2.5 whitespace-nowrap overflow-auto mt-3 no-scrollbar">
                        {nextBookingDates.map((item, i) => (
                          <button
                            key={i}
                            onClick={() => {
                              setSelectedTime(null);
                              setSelectedDate(item.datetime);
                            }}
                            className={`border-solid border-[1px] ${
                              selectedDate?.getTime() == item.datetime.getTime()
                                ? "border-fuviiblue bg-fuviiblue text-white"
                                : " border-black/50 text-black"
                            } rounded-xl px-4 py-2 text-base`}
                          >
                            <p className="text-xs">{item.label}</p>
                            <p className="text-sm font-semibold">{item.desc}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 border-solid border-[1px] border-black/50 rounded-lg mt-3">
                      <p className="text-base font-semibold">
                        Select your time of visit
                      </p>
                      <p className="text-xs">
                        Want to adjust booking timings?{" "}
                        {userId ? (
                          <Link
                            href={"/dashboard/booking/settings"}
                            className="text-fuviiblue underline"
                          >
                            Edit Settings
                          </Link>
                        ) : (
                          <button
                            onClick={() => setShowSignup(true)}
                            className="text-fuviiblue underline"
                          >
                            Edit Settings
                          </button>
                        )}
                      </p>
                      {loadingTimeSlots ? (
                        <p className="text-sm font-medium mt-2">
                          Loading. Please wait...
                        </p>
                      ) : (
                        <div className="flex flex-col gap-2.5 mt-3">
                          {timeSlots.length == 0 && (
                            <p className="text-sm font-semibold">
                              {isToday
                                ? "All booking slots for today are closed. Please select a different time or date"
                                : "Reservations are not available for this date. Please choose another day."}
                            </p>
                          )}
                          {timeSlots.map((item, idx) => (
                            <div
                              key={idx}
                              className="border-solid border-[1px] border-black/20 rounded-md p-3.5"
                            >
                              <h4 className="text-sm font-semibold">
                                {item.title}
                              </h4>
                              <div className="flex flex-row items-center gap-2.5 flex-wrap overflow-auto mt-3">
                                {item.slots.map((slot) =>
                                  slot.enabled ? (
                                    <button
                                      key={slot.value}
                                      onClick={() =>
                                        setSelectedTime(slot.value)
                                      }
                                      className={`border-solid border-[1px] ${
                                        slot.value == selectedTime
                                          ? "border-fuviiblue bg-fuviiblue text-white"
                                          : " border-black/50 text-black"
                                      } rounded-md px-4 py-2 text-sm`}
                                    >
                                      {slot.label}
                                    </button>
                                  ) : (
                                    <button
                                      key={slot.value}
                                      className={`border-solid border-[1px] bg-black/20 border-black/20 text-black/50 rounded-md px-4 py-2 text-sm`}
                                    >
                                      {slot.label}
                                    </button>
                                  )
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="p-4 border-solid border-[1px] border-black/50 rounded-lg mt-3">
                      <p className="text-base font-semibold">
                        Reservation Details
                      </p>
                      <div className="flex flex-col sm:flex-row items-center mt-2 gap-2">
                        <div className="flex-1 w-full">
                          <select
                            value={occasion}
                            onChange={(e) => setOccasion(e.target.value)}
                            className="border-solid border-[1px] border-[#ccc] rounded-md p-2.5 w-full text-base"
                          >
                            <option value={""}>
                              Choose Occasion (optional)
                            </option>
                            <option value={"Birthday"}>Birthday</option>
                            <option value={"Anniversary"}>Anniversary</option>
                            <option value={"Business Meal"}>
                              Business Meal
                            </option>
                            <option value={"Team Meal"}>Team Meal</option>
                            <option value={"Celebration"}>Celebration</option>
                          </select>
                        </div>
                        <div className="flex-1 w-full">
                          <input
                            type="text"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Add a spacial request (optional)"
                            className="border-solid border-[1px] border-[#ccc] rounded-md p-2.5 w-full text-base"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      className="w-full text-base font-semibold bg-fuviigreen rounded-md py-3 text-white mt-3"
                      onClick={() => doSubmitBooking()}
                    >
                      Submit
                    </button>
                    <p className="text-xs mt-3">
                      Note: Table reservation are subject to availability.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </>
  );
};

export default BookaTable;
