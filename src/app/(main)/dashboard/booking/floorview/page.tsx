"use client";
import { IoAdd, IoClose, IoGitMerge } from "react-icons/io5";
import Shape1 from "@/assets/images/shapes/shape1.png";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { format } from "timeago.js";
import { toast } from "react-toastify";
import moment from "moment-timezone";
import {
  BookingData,
  DiningSpaceData,
  DiningTableApiData,
  TableOrderData,
} from "../../types";
import { addTableOrder, getDiningTables, getTableOrders } from "../../api";
import { useRestaurant } from "../../context/restaurant_context";

type WaitingListItem = {
  id: string;
  name: string;
  guest: number;
  phone: string;
  createdAt: string;
  interval?: string;
  tableName?: string;
  tableId?: string;
  bookDateTime?: string;
  occasion?: string;
  notes?: string;
};

export default function FloorView() {
  const [spaces, setSpaces] = useState<DiningSpaceData[]>([]);
  const [selectedSpace, setSelectedSoace] = useState<string | null>("");
  const [addToWaitingList, setAddToWaitingList] = useState(false);
  const [addToWalkinList, setAddToWalkinList] = useState(false);
  const [addToReservation, setAddToReservation] = useState(false);
  const [waitingList, setWaitingList] = useState<WaitingListItem[]>([]);
  const [walkinList, setWalkinList] = useState<WaitingListItem[]>([]);
  const [reservationList, setReservationList] = useState<WaitingListItem[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guest, setGuest] = useState(0);
  const [notes, setNotes] = useState("");
  const [bookingDate, setBookingDate] = useState<Date | null>(null);
  const [bookingTime, setBookingTime] = useState<number | null>(null);
  const [occasion, setOccasion] = useState("");
  const [selectedTable, setSelectedTable] = useState("");
  const [selectedTableId, setSelectedTableId] = useState("");
  const [showFloorPlan, setShowFloorPlan] = useState(false);
  const tablePopupTitle = useRef("");
  const tableClickCallback = useRef<(T?: any, X?: any) => void | null>(null);
  const { restaurant } = useRestaurant();
  const isFirstLoad = useRef(true);

  const bookingTimes = [
    { id: 0, name: "12:00 am" },
    { id: 30, name: "12:30 am" },
    { id: 60, name: "01:00 am" },
    { id: 90, name: "01:30 am" },
    { id: 120, name: "02:00 am" },
    { id: 150, name: "02:30 am" },
    { id: 180, name: "03:00 am" },
    { id: 210, name: "03:30 am" },
    { id: 240, name: "04:00 am" },
    { id: 270, name: "04:30 am" },
    { id: 300, name: "05:00 am" },
    { id: 330, name: "05:30 am" },
    { id: 360, name: "06:00 am" },
    { id: 390, name: "06:30 am" },
    { id: 420, name: "07:00 am" },
    { id: 450, name: "07:30 am" },
    { id: 480, name: "08:00 am" },
    { id: 510, name: "08:30 am" },
    { id: 540, name: "09:00 am" },
    { id: 570, name: "09:30 am" },
    { id: 600, name: "10:00 am" },
    { id: 630, name: "10:30 am" },
    { id: 660, name: "11:00 am" },
    { id: 690, name: "11:30 am" },
    { id: 720, name: "1200 pm" },
    { id: 750, name: "12:30 pm" },
    { id: 780, name: "01:00pm" },
    { id: 810, name: "01:30 pm" },
    { id: 840, name: "02:00pm" },
    { id: 870, name: "02:30 pm" },
    { id: 900, name: "03:00 pm" },
    { id: 930, name: "03:30pm" },
    { id: 960, name: "04:00 pm" },
    { id: 990, name: "04:30 pm" },
    { id: 1020, name: "05:00pm" },
    { id: 1050, name: "05:30 pm" },
    { id: 1080, name: "06:00pm" },
    { id: 1110, name: "06:30 pm" },
    { id: 1140, name: "07:00 pm" },
    { id: 1170, name: "07:30 pm" },
    { id: 1200, name: "08:00 pm" },
    { id: 1230, name: "08:30 pm" },
    { id: 1260, name: "09:00pm" },
    { id: 1290, name: "09:30 pm" },
    { id: 1320, name: "10:00 pm" },
    { id: 1350, name: "10:30 pm" },
    { id: 1380, name: "11:00 pm" },
    { id: 1410, name: "11:30 pm" },
  ];

  const tableNames = useMemo(() => {
    if (selectedSpace == "all") {
      return spaces.reduce((acc: { id: string; name: string }[], s) => {
        s.tables.forEach((t) => {
          acc.push({ id: t.id, name: t.name });
        });
        return acc;
      }, []);
    } else {
      return (
        spaces
          .find((s) => s.id == selectedSpace)
          ?.tables.map((t) => ({ id: t.id, name: t.name })) || []
      );
    }
  }, [selectedSpace]);

  useEffect(() => {
    if (!restaurant) return;

    const loadTables = async () => {
      const resp1: {
        tables: DiningTableApiData[];
        spaces: { id: string; name: string }[];
      } = await getDiningTables(restaurant?.id);

      const tmpSpaces: Record<string, DiningSpaceData> = {};
      resp1.spaces.forEach((sp) => {
        if (!tmpSpaces[sp.id]) {
          tmpSpaces[sp.id] = {
            id: sp.id,
            name: sp.name,
            tables: [],
          };
        }
      });

      resp1.tables?.forEach((item) => {
        if (!tmpSpaces[item.dinningSpace.id]) {
          tmpSpaces[item.dinningSpace.id] = {
            id: item.dinningSpace.id,
            name: item.dinningSpace.name,
            tables: [],
          };
        }

        tmpSpaces[item.dinningSpace.id].tables.push({
          id: item.id,
          name: item.name,
          dinningSpaceId: item.dinningSpace.id,
          minCapacity: item.minCapacity,
          maxCapacity: item.maxCapacity,
        });
      });
      setSpaces(Object.values(tmpSpaces));
      setSelectedSoace("all");
    };

    loadTables();
    loadTableOrders();
  }, [restaurant]);

  useEffect(() => {
    if (!restaurant) return;
    const timer = setInterval(() => {
      loadTableOrders();
    }, 10000);

    return () => {
      clearInterval(timer);
    };
  }, [restaurant]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWaitingList((prev) => {
        return prev.map((item) => {
          return {
            ...item,
            interval: format(new Date(item.createdAt)),
          };
        });
      });
      setWalkinList((prev) => {
        return prev.map((item) => {
          return {
            ...item,
            interval: format(new Date(item.createdAt)),
          };
        });
      });
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // useEffect(() => {
  //   window.localStorage.setItem("@waitingList", JSON.stringify(waitingList));
  //   window.localStorage.setItem("@walkinList", JSON.stringify(walkinList));
  //   window.localStorage.setItem(
  //     "@reservationList",
  //     JSON.stringify(reservationList)
  //   );
  // }, [waitingList, walkinList, reservationList]);

  const walkinTables = useMemo(() => {
    return walkinList.map((item) => item.tableName);
  }, [walkinList]);

  const reservedTables = useMemo(() => {
    const today = new Date().toLocaleDateString();
    return reservationList.map((item) => {
      if (
        item.bookDateTime &&
        new Date(item.bookDateTime).toLocaleDateString() === today
      ) {
        return item.tableName;
      }
    });
  }, [reservationList]);

  const loadTableOrders = async () => {
    if (!restaurant) return;
    const resp: {
      tableOrders: TableOrderData[];
      bookings: BookingData[];
    } = await getTableOrders({ restaurantId: restaurant.id });
    if (resp) {
      const waitList: WaitingListItem[] = [];
      const runningList: WaitingListItem[] = [];
      const bookingList: WaitingListItem[] = [];
      resp.tableOrders.forEach((item) => {
        if (item.status == "waitlist") {
          waitList.push({
            id: item.id,
            name: item.name ?? "customer",
            phone: item.phone ?? "NA",
            guest: item.guest,
            createdAt: new Date(item.createdAt).toISOString(),
            interval: format(new Date(item.createdAt)),
            occasion: item.occasion,
            notes: item.notes,
          });
        } else if (item.status == "running") {
          runningList.push({
            id: item.id,
            name: item.name ?? "customer",
            phone: item.phone ?? "NA",
            guest: item.guest,
            createdAt: new Date(item.createdAt).toISOString(),
            interval: format(new Date(item.createdAt)),
            tableName: item.tableName,
            tableId: item.tableId,
            occasion: item.occasion,
            notes: item.notes,
          });
        } else if (item.status == "booking") {
          bookingList.push({
            id: item.id,
            name: item.name ?? "customer",
            phone: item.phone ?? "NA",
            guest: item.guest,
            createdAt: new Date(item.createdAt).toISOString(),
            interval: format(new Date(item.createdAt)),
            tableName: item.tableName,
            tableId: item.tableId,
            bookDateTime: item.bookDateTime,
            occasion: item.occasion,
            notes: item.notes,
          });
        }
      });

      resp.bookings.forEach((item) => {
        bookingList.push({
          id: item.id,
          name: item.name ?? "customer",
          phone: item.phone ?? "NA",
          guest: item.pax,
          createdAt: new Date(item.createdAt).toISOString(),
          interval: format(new Date(item.createdAt)),
          bookDateTime: item.bookTime,
          occasion: item.occasion,
          notes: item.notes,
        });
      });

      setWaitingList(waitList);
      setWalkinList(runningList);
      setReservationList(bookingList);
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <h3 className="text-sm font-semibold text-black">Floor View</h3>
      <div className="flex flex-row gap-3 py-3 overflow-auto">
        <div className="flex-1 flex flex-row gap-3">
          <button
            onClick={() => setSelectedSoace("all")}
            className={`${
              selectedSpace == "all"
                ? "bg-blue-600 text-white"
                : "bg-white text-black"
            } rounded-md p-2 text-sm font-semibold px-5 border-solid border-[1px] border-black/30 cursor-pointer whitespace-nowrap`}
          >
            All
          </button>
          {spaces.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedSoace(s.id)}
              className={`${
                s.id == selectedSpace
                  ? "bg-blue-600 text-white"
                  : "bg-white text-black"
              } rounded-md p-2 text-sm font-semibold px-5 border-solid border-[1px] border-black/30 cursor-pointer whitespace-nowrap`}
            >
              {s.name}
            </button>
          ))}
        </div>
        <button
          onClick={() => {
            tablePopupTitle.current = `${
              spaces.find((s) => s.id == selectedSpace)?.name || "All"
            } - Floor View`;
            tableClickCallback.current = (
              tableName: string,
              tableId: string
            ) => {
              setSelectedTable(tableName);
              setSelectedTableId(tableId);
              setShowFloorPlan(false);
              setAddToWalkinList(true);
            };
            setShowFloorPlan(true);
          }}
          className="bg-black text-white rounded-md p-2 text-sm font-semibold border-solid border-[1px] border-black/30 px-5 cursor-pointer whitespace-nowrap"
        >
          View Floor Plan
        </button>
      </div>
      <div className="flex-1 flex flex-col sm:flex-row items-start w-full gap-5 mt-3">
        <div className="flex-1 p-3 border-solid border-[1px] border-black/30 rounded-md w-full sm:h-full sm:overflow-auto">
          <div className="flex flex-row items-center">
            <h2 className="text-base font-semibold flex-1">Waiting List</h2>
            <button
              className="bg-fuviiblue rounded-md"
              onClick={() => setAddToWaitingList(true)}
            >
              <IoAdd size={25} className="text-white" />
            </button>
          </div>
          <div className="flex flex-col gap-2 mt-2">
            {waitingList.length == 0 && (
              <p className="text-sm mt-3 text-center">
                No guests in the waiting list
              </p>
            )}
            {waitingList.map((item) => (
              <div
                className="border-solid border-[1px] border-fuviiblue rounded-md p-2"
                key={item.id}
              >
                <h3>
                  <strong>{item.name}</strong> ({item.guest} Guest)
                </h3>
                <div className="flex flex-row items-center mt-1">
                  <p className="text-xs flex-1">
                    {/* <span className="text-xs">Wait Time:</span>{" "} */}
                    {item.interval}
                  </p>
                  <button
                    onClick={() => {
                      tablePopupTitle.current = `Assign Table for ${item.name} (${item.guest} Guest)`;
                      tableClickCallback.current = (
                        tableName: string,
                        tableId: string
                      ) => {
                        // setWalkinList((prev) => [
                        //   ...prev,
                        //   {
                        //     id: item.id,
                        //     name: item.name,
                        //     guest: item.guest,
                        //     phone: item.phone,
                        //     createdAt: new Date().toISOString(),
                        //     interval: "Just now",
                        //     tableName,
                        //   },
                        // ]);
                        if (!restaurant) return;

                        const resp = confirm(
                          `Do you want to assign ${tableName} for this guest?`
                        );

                        if (resp) {
                          addTableOrder({
                            id: item.id,
                            guestCount: item.guest,
                            restaurantId: restaurant.id,
                            status: "running",
                            name: item.name ?? "Customer",
                            phone: item.phone ?? "NA",
                            tableName: tableName,
                            tableId: tableId,
                          }).then((resp) => {
                            setWaitingList((prev) =>
                              prev.filter((i) => i.id !== item.id)
                            );

                            setShowFloorPlan(false);
                            loadTableOrders();
                          });
                        }
                      };
                      setShowFloorPlan(true);
                    }}
                    className="text-fuviiblue underline text-sm"
                  >
                    Assign Table
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 p-3 border-solid border-[1px] border-black/30 rounded-md w-full sm:h-full sm:overflow-auto">
          <div className="flex flex-row items-center">
            <h2 className="text-base font-semibold flex-1">Reservations</h2>
            <button
              className="bg-fuviiblue rounded-md"
              onClick={() => setAddToReservation(true)}
            >
              <IoAdd size={25} className="text-white" />
            </button>
          </div>
          {reservationList.length == 0 && (
            <p className="text-sm mt-3 text-center">No reservations found</p>
          )}
          <div className="flex flex-col gap-2 mt-2">
            {reservationList.map((item) => (
              <div
                key={item.id}
                className="border-solid border-[1px] border-fuviiblue rounded-md p-2"
              >
                <h3>
                  <strong>{item.name}</strong> ({item.guest} Guest)
                </h3>
                <div className="flex flex-row items-center">
                  <p className="text-xs flex-1 mt-1">
                    {/* <span className="text-xs">Booking Time:</span>{" "} */}
                    <strong>
                      {item.bookDateTime
                        ? moment(item.bookDateTime)
                            .tz("asia/calcutta")
                            .format("DD-MM-YYYY hh:mm a")
                        : "NA"}
                    </strong>
                  </p>
                </div>
                {item.tableName && (
                  <p className="text-xs flex-1 mt-1">
                    {/* <span className="text-xs">Booking Time:</span>{" "} */}
                    Table: <strong>{item.tableName}</strong>
                  </p>
                )}
                {item.occasion && (
                  <p className="text-xs flex-1 mt-1">
                    {/* <span className="text-xs">Booking Time:</span>{" "} */}
                    Occasion: <strong>{item.occasion}</strong>
                  </p>
                )}
                {item.notes && (
                  <p className="text-xs flex-1 mt-1">
                    {/* <span className="text-xs">Booking Time:</span>{" "} */}
                    Notes: <strong>{item.notes}</strong>
                  </p>
                )}
                <div className="flex flex-row items-center mt-2 gap-3.5">
                  {!item.tableName && (
                    <button
                      onClick={() => {
                        tablePopupTitle.current = `Assign Table for ${item.name} (${item.guest} Guest)`;
                        tableClickCallback.current = (
                          tableName: string,
                          tableId: string
                        ) => {
                          if (!restaurant) return;

                          setShowFloorPlan(false);
                          addTableOrder({
                            id: item.id,
                            guestCount: item.guest,
                            name: item.name,
                            phone: item.phone,
                            status: "booking",
                            restaurantId: restaurant.id,
                            tableName: tableName,
                            tableId: tableId,
                            bookDateTime: item.bookDateTime,
                            occasion,
                            notes,
                          }).then((resp) => {
                            setShowFloorPlan(false);
                            loadTableOrders();
                          });
                          // Add to walkin list
                          // setReservationList((prev) =>
                          //   prev.map((ri) => {
                          //     if (ri.id === item.id) {
                          //       return { ...ri, tableName };
                          //     }
                          //     return ri;
                          //   })
                          // );
                        };
                        setShowFloorPlan(true);
                      }}
                      className="text-fuviiblue underline text-sm"
                    >
                      Assign Table
                    </button>
                  )}

                  <button
                    onClick={() => {
                      const resp = confirm(
                        "Are you sure you want to cancel this booking?"
                      );
                      if (resp) {
                        // setWalkinList((prev) =>
                        //   prev.filter((i) => i.id !== item.id)
                        // );
                        if (!restaurant) return;
                        addTableOrder({
                          id: item.id,
                          guestCount: item.guest,
                          name: item.name,
                          phone: item.phone,
                          status: "cancel",
                          restaurantId: restaurant.id,
                          tableName: item.tableName,
                          tableId: item.tableId,
                          bookDateTime: item.bookDateTime,
                          occasion,
                          notes,
                        }).then((resp) => {
                          //setShowFloorPlan(false);
                          loadTableOrders();
                        });
                      }
                    }}
                    className="text-fuviiblue underline text-sm"
                  >
                    Cancel Booking
                  </button>
                  <button
                    onClick={() => {
                      if (!item.tableName) {
                        toast.error("Table not assigned yet");

                        tablePopupTitle.current = `Assign Table for ${item.name} (${item.guest} Guest)`;
                        tableClickCallback.current = (
                          tableName: string,
                          tableId: string
                        ) => {
                          setShowFloorPlan(false);
                          // Add to walkin list
                          // setWalkinList((prev) => [
                          //   ...prev,
                          //   { ...item, tableName, tableId },
                          // ]);
                          // // Remove from reservation list
                          // setReservationList((prev) =>
                          //   prev.filter((i) => i.id !== item.id)
                          // );
                          if (!restaurant) return;
                          addTableOrder({
                            id: item.id,
                            guestCount: item.guest,
                            name: item.name,
                            phone: item.phone,
                            status: "running",
                            restaurantId: restaurant.id,
                            tableName: tableName,
                            tableId: tableId,
                            bookDateTime: item.bookDateTime,
                            occasion,
                            notes,
                          }).then((resp) => {
                            setShowFloorPlan(false);
                            loadTableOrders();
                          });
                        };

                        setShowFloorPlan(true);
                      } else {
                        if (item.tableName) {
                          // Add to walkin list
                          // setWalkinList((prev) => [
                          //   ...prev,
                          //   {
                          //     ...item,
                          //     tableName: item.tableName!,
                          //     createdAt: new Date().toISOString(),
                          //   },
                          // ]);
                          // // Remove from reservation list
                          // setReservationList((prev) =>
                          //   prev.filter((i) => i.id !== item.id)
                          // );

                          if (!restaurant) return;
                          addTableOrder({
                            id: item.id,
                            guestCount: item.guest,
                            name: item.name,
                            phone: item.phone,
                            status: "running",
                            restaurantId: restaurant.id,
                            tableName: item.tableName,
                            tableId: item.tableId,
                            bookDateTime: item.bookDateTime,
                            occasion,
                            notes,
                          }).then((resp) => {
                            setShowFloorPlan(false);
                            loadTableOrders();
                          });
                        }
                      }
                    }}
                    className="text-fuviiblue underline text-sm"
                  >
                    Arrived
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 p-3 border-solid border-[1px] border-black/30 rounded-md w-full sm:h-full sm:overflow-auto">
          <div className="flex flex-row items-center">
            <h2 className="text-base font-semibold flex-1">
              Running / Walk-in Orders
            </h2>
            <button
              className="bg-fuviiblue rounded-md"
              onClick={() => {
                tablePopupTitle.current = "Assign Table for Walk-in Order";
                tableClickCallback.current = (
                  tableName: string,
                  tableId: string
                ) => {
                  setSelectedTable(tableName);
                  setSelectedTableId(tableId);
                  setAddToWalkinList(true);
                  setShowFloorPlan(false);
                };
                setShowFloorPlan(true);
              }}
            >
              <IoAdd size={25} className="text-white" />
            </button>
          </div>
          <div className="flex flex-col gap-2 mt-2">
            {walkinList.length == 0 && (
              <p className="text-sm mt-3 text-center">
                No walk-in orders found
              </p>
            )}
            {walkinList.map((item) => (
              <div
                key={item.id}
                className="border-solid border-[1px] border-fuviiblue rounded-md p-2 flex flex-row gap-2"
              >
                <div className="bg-fuviiblue text-white px-2.5 rounded-md flex items-center font-bold text-base">
                  <p>{item.tableName}</p>
                </div>
                <div className="flex-1">
                  <h3>
                    <strong>Customer</strong> ({item.guest} Guest)
                  </h3>
                  {item.occasion && (
                    <p className="text-xs flex-1 mt-1">
                      {/* <span className="text-xs">Booking Time:</span>{" "} */}
                      Occasion: <strong>{item.occasion}</strong>
                    </p>
                  )}
                  {item.notes && (
                    <p className="text-xs flex-1 mt-1">
                      {/* <span className="text-xs">Booking Time:</span>{" "} */}
                      Notes: <strong>{item.notes}</strong>
                    </p>
                  )}
                  <div className="flex flex-row items-center mt-1">
                    <p className="text-xs flex-1">
                      {/* <span className="text-xs">Time spent:</span>{" "} */}
                      {format(item.createdAt)}
                    </p>
                    <button
                      onClick={() => {
                        const resp = confirm(
                          "Are you sure you want to mark this order as complete?"
                        );
                        if (resp) {
                          // setWalkinList((prev) =>
                          //   prev.filter((i) => i.id !== item.id)
                          // );
                          if (!restaurant) return;
                          addTableOrder({
                            id: item.id,
                            guestCount: item.guest,
                            name: item.name,
                            phone: item.phone,
                            status: "completed",
                            restaurantId: restaurant.id,
                            tableName: item.tableName,
                            tableId: item.tableId,
                            bookDateTime: item.bookDateTime,
                            occasion,
                            notes,
                          }).then((resp) => {
                            //setShowFloorPlan(false);
                            loadTableOrders();
                          });
                        }
                      }}
                      className="text-fuviiblue underline text-sm"
                    >
                      Complete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* <div className="relative flex-[2] h-full border-solid border-[1px] border-[#aaa] rounded-md">
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[50px] top-[50px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[150px] top-[50px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[250px] top-[50px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[350px] top-[50px]"
          />

          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[50px] top-[150px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[150px] top-[150px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[250px] top-[150px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[350px] top-[150px]"
          />

          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[50px] top-[250px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[150px] top-[250px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[250px] top-[250px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[350px] top-[250px]"
          />

          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[50px] top-[350px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[150px] top-[350px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[250px] top-[350px]"
          />
          <Image
            src={Shape1}
            alt="Table"
            width={100}
            height={100}
            className="w-[50px] h-auto absolute left-[350px] top-[350px]"
          />
        </div> */}
      </div>

      {addToWaitingList && (
        <div className="w-full h-dvh bg-black/30 fixed inset-0 z-50 flex items-center justify-center">
          <div className="bg-white w-[90%] sm:w-[50%] h-[70%] rounded-md overflow-auto p-7">
            <div className="flex flex-row items-center">
              <h2 className="flex-1 text-base font-semibold">
                Add Customer to Waiting List
              </h2>
              <IoClose
                size={25}
                color="#000"
                onClick={() => setAddToWaitingList(false)}
              />
            </div>
            <div className="mt-3 flex flex-col gap-5">
              <div>
                <p className="text-sm">Customer Name</p>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter Customer Name"
                  className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                />
              </div>
              <div>
                <p className="text-sm">Customer Phone</p>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter Customer Phone"
                  className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                />
              </div>
              <div>
                <p className="text-sm">Choose No. of Guest</p>
                <select
                  value={guest.toString()}
                  onChange={(e) => setGuest(parseInt(e.target.value))}
                  className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                >
                  <option value="">Select No. of Guests</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                </select>
              </div>

              <button
                onClick={async () => {
                  if (name && phone && guest > 0) {
                    // setWaitingList((prev) => [
                    //   ...prev,
                    //   {
                    //     id: new Date().getTime().toString(),
                    //     name,
                    //     guest,
                    //     phone,
                    //     createdAt: new Date().toISOString(),
                    //     interval: "Just now",
                    //   },
                    // ]);
                    if (!restaurant) return;

                    await addTableOrder({
                      guestCount: guest,
                      restaurantId: restaurant.id,
                      status: "waitlist",
                      name,
                      phone,
                    });
                    setName("");
                    setPhone("");
                    setGuest(0);
                    setAddToWaitingList(false);
                    // Reload list
                    loadTableOrders();
                  } else {
                    toast.error("Please fill in all fields.");
                  }
                }}
                className="w-full bg-fuviiblue py-2.5 rounded-md text-base font-semibold text-white"
              >
                Add to Waitlist
              </button>
            </div>
          </div>
        </div>
      )}

      {addToWalkinList && selectedTable && (
        <div className="w-full h-dvh bg-black/30 fixed inset-0 z-50 flex items-center justify-center">
          <div className="bg-white w-[90%] sm:w-[50%] h-[70%] rounded-md overflow-auto p-7">
            <div className="flex flex-row items-center">
              <h2 className="flex-1 text-base font-semibold">
                Add Walk-in Order - Table {selectedTable}
              </h2>
              <IoClose
                size={25}
                color="#000"
                onClick={() => setAddToWalkinList(false)}
              />
            </div>
            <div className="mt-3 flex flex-col gap-5">
              <div>
                <p className="text-sm">Customer Name (Optional)</p>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter Customer Name"
                  className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                />
              </div>
              <div>
                <p className="text-sm">Customer Phone (Optional)</p>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter Customer Phone"
                  className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                />
              </div>
              <div>
                <p className="text-sm">Choose No. of Guest</p>
                <select
                  value={guest.toString()}
                  onChange={(e) => setGuest(parseInt(e.target.value))}
                  className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                >
                  <option value="">Select No. of Guests</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                </select>
              </div>

              <button
                onClick={async () => {
                  if (guest > 0) {
                    // setWalkinList((prev) => [
                    //   ...prev,
                    //   {
                    //     id: new Date().getTime().toString(),
                    //     name: name ?? "Customer",
                    //     guest,
                    //     phone: phone ?? "NA",
                    //     createdAt: new Date().toISOString(),
                    //     interval: "Just now",
                    //     tableName: selectedTable,
                    //   },
                    // ]);
                    if (!restaurant) return;

                    await addTableOrder({
                      guestCount: guest,
                      restaurantId: restaurant.id,
                      status: "running",
                      name: name ?? "Customer",
                      phone: phone ?? "NA",
                      tableName: selectedTable,
                      tableId: selectedTableId,
                    });
                    setName("");
                    setPhone("");
                    setGuest(0);
                    setSelectedTable("");
                    setSelectedTableId("");
                    setAddToWaitingList(false);
                    loadTableOrders();
                  } else {
                    toast.error("No. of guest required");
                  }
                }}
                className="w-full bg-fuviiblue py-2.5 rounded-md text-base font-semibold text-white"
              >
                Add to Walk-in Order
              </button>
            </div>
          </div>
        </div>
      )}

      {addToReservation && (
        <div className="w-full h-dvh bg-black/30 fixed inset-0 z-50 flex items-center justify-center">
          <div className="bg-white w-[90%] sm:w-[50%] h-[70%] rounded-md overflow-auto p-7">
            <div className="flex flex-row items-center">
              <h2 className="flex-1 text-base font-semibold">
                Add a Reservation
              </h2>
              <IoClose
                size={25}
                color="#000"
                onClick={() => setAddToReservation(false)}
              />
            </div>
            <div className="mt-3 flex flex-col gap-5">
              <div>
                <p className="text-sm">Customer Name</p>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter Customer Name"
                  className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                />
              </div>
              <div>
                <p className="text-sm">Customer Phone</p>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter Customer Phone"
                  className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                />
              </div>
              <div>
                <p className="text-sm">Choose No. of Guest</p>
                <select
                  value={guest.toString()}
                  onChange={(e) => setGuest(parseInt(e.target.value))}
                  className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                >
                  <option value="">Select No. of Guests</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                </select>
              </div>
              <div className="flex flex-row items-center gap-5">
                <div className="flex-1">
                  <p className="text-sm">Choose Date</p>
                  <input
                    type="date"
                    value={bookingDate?.toISOString().split("T")[0] || ""}
                    onChange={(e) => setBookingDate(new Date(e.target.value))}
                    placeholder="Choose Date"
                    className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm">Choose Time</p>
                  {/* <input
                    type="time"
                    value={bookingTime || ""}
                    onChange={(e) => {
                      setBookingTime(e.target.value);
                    }}
                    placeholder="Choose Time"
                    className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                  /> */}
                  <select
                    value={bookingTime?.toString()}
                    onChange={(e) => setBookingTime(+e.target.value)}
                    className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                  >
                    <option value={""}>Choose Time</option>
                    {bookingTimes.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex flex-row items-center gap-5">
                <div className="flex-1">
                  <p className="text-sm">Choose Occasion (optional)</p>
                  {/* <input
                    type="time"
                    value={bookingTime || ""}
                    onChange={(e) => {
                      setBookingTime(e.target.value);
                    }}
                    placeholder="Choose Time"
                    className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                  /> */}
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                  >
                    <option value={""}>Choose Occasion</option>
                    <option value={"Birthday"}>Birthday</option>
                    <option value={"Anniversary"}>Anniversary</option>
                    <option value={"Business Meal"}>Business Meal</option>
                    <option value={"Team Meal"}>Team Meal</option>
                    <option value={"Celebration"}>Celebration</option>
                  </select>
                </div>
                <div className="flex-1">
                  <p className="text-sm">Special Notes (Optional)</p>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Enter Special Notes"
                    className="w-full border-solid border-[1px] border-black/30 rounded-md p-3 text-base text-black mt-1"
                  />
                </div>
              </div>

              <button
                onClick={async () => {
                  if (
                    name &&
                    phone &&
                    guest > 0 &&
                    bookingDate &&
                    bookingTime
                  ) {
                    // const bTime = bookingTime.split(":");
                    // let hour = parseInt(bTime[0]);
                    // let suffix = "am";
                    // if (hour > 12) {
                    //   hour -= 12;
                    //   suffix = "pm";
                    // }

                    // setReservationList((prev) => [
                    //   ...prev,
                    //   {
                    //     id: new Date().getTime().toString(),
                    //     name: name ?? "Customer",
                    //     guest,
                    //     phone: phone ?? "NA",
                    //     createdAt: new Date().toISOString(),
                    //     bookDate: bookingDate,
                    //     bookTime: `${hour}:${bTime[1]} ${suffix}`,
                    //     tableName: selectedTable,
                    //   },
                    // ]);
                    if (!restaurant) return;

                    const bookDateTime = new Date(
                      bookingDate.getFullYear(),
                      bookingDate.getMonth(),
                      bookingDate.getDate(),
                      Math.floor(bookingTime / 60),
                      Math.floor(bookingTime % 60),
                      0
                    );

                    await addTableOrder({
                      guestCount: guest,
                      name,
                      phone,
                      status: "booking",
                      restaurantId: restaurant.id,
                      bookDateTime: bookDateTime.toISOString(),
                      occasion,
                      notes,
                    });
                    setName("");
                    setPhone("");
                    setGuest(0);
                    setSelectedTable("");
                    setSelectedTableId("");
                    setBookingDate(null);
                    setBookingTime(null);
                    setAddToReservation(false);
                    toast.success("Reservation added successfully");
                    loadTableOrders();
                  } else {
                    toast.error("Please fill in all required fields");
                  }
                }}
                className="w-full bg-fuviiblue py-2.5 rounded-md text-base font-semibold text-white"
              >
                Add Reservation
              </button>
            </div>
          </div>
        </div>
      )}

      {showFloorPlan && (
        <div className="w-full h-dvh bg-black/50 fixed left-0 top-0 z-50 flex items-center justify-center">
          <div className="w-[90%] sm:w-[70%] h-[70%] bg-white p-6 rounded-lg overflow-auto">
            <div className="flex flex-row items-center">
              <h3 className="text-base font-semibold flex-1">
                {tablePopupTitle.current}
              </h3>
              <IoClose
                size={25}
                color="#000"
                onClick={() => setShowFloorPlan(false)}
              />
            </div>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-5">
              {tableNames.map((table, idx) => (
                <div
                  key={idx}
                  className={`border-solid border-[1px] border-black/30 py-6 flex  flex-col items-center justify-center rounded-md cursor-pointer hover:bg-blue-200 hover:text-black ${
                    walkinTables.includes(table.name) ? "bg-green-500" : ""
                  } ${
                    reservedTables.includes(table.name)
                      ? "bg-blue-600 text-white"
                      : ""
                  }`}
                  onClick={() =>
                    tableClickCallback.current?.(table.name, table.id)
                  }
                >
                  <h4 className="font-semibold text-lg text-center">
                    {table.name}
                  </h4>
                  {reservedTables.includes(table.name) && (
                    <>
                      <span className="text-sm text-white text-center block">
                        Reserved
                      </span>
                      <span className="text-sm text-white text-center block">
                        {reservationList.find(
                          (res) => res.tableName === table.name
                        )?.bookDateTime ?? "Unknown"}
                      </span>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
