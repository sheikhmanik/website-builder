"use client";
import {
  getBookingSettings,
  getDiningTables,
  saveBookingSettings,
} from "../../api";
import {
  BookingSettingData,
  DiningSpaceData,
  DiningTableApiData,
} from "../../types";
import { FC, useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { IoClose } from "react-icons/io5";

type Props = object;

const BookingSettings: FC<Props> = () => {
  const restaurantId = "cm2yr7k0b05lzu078hao7ngxv";
  const brandId = "cm1wdlft100a5u0j8w7dke35y";
  const restaurant = {
    id: restaurantId,
    brandId: brandId,
    name: "Best Dine Restaurant",
    area: "Adyar",
  };
  const [data, setData] = useState<BookingSettingData[]>([]);
  const [spaces, setSpaces] = useState<DiningSpaceData[]>([]);
  const [loading, setLoading] = useState(false);
  const [copyTo, setCopyTo] = useState<string[]>([restaurantId]);
  const [assignTable, setAssignTable] = useState<{
    show: boolean;
    //assigned: string[];
    dataIdx: number;
  }>({
    show: false,
    //assigned: [],
    dataIdx: 0,
  });
  const dataLoaded = useRef(false);

  const weekDays = [
    { id: 0, name: "Sunday" },
    { id: 1, name: "Monday" },
    { id: 2, name: "Tuesday" },
    { id: 3, name: "Wednesday" },
    { id: 4, name: "Thursday" },
    { id: 5, name: "Friday" },
    { id: 6, name: "Saturday" },
  ];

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

  useEffect(() => {
    if (!restaurant) return;

    if (dataLoaded.current) return;
    dataLoaded.current = true;

    setData(
      weekDays.map((d) => ({
        weekDay: d.id,
        name: d.name,
        isOn: true,
        slots: [
          {
            name: "",
            start: null,
            end: null,
          },
        ],
        avgDiningDuration: 60,
        maxCovers: 0,
        tables: [],
        minTime: null,
        maxTime: null,
        preBookingFee: false,
        feeType: "",
        fee: null,
      }))
    );

    (async () => {
      const resp: BookingSettingData[] = await getBookingSettings(
        restaurant.id
      );
      if (resp && resp.length > 0) {
        const newData = [...data];
        resp.forEach((item) => {
          newData[item.weekDay] = {
            ...item,
            tables: item.tables ?? [],
            name: weekDays.find((w) => w.id == item.weekDay)?.name ?? "NA",
          };
        });
        setData(newData);
      }

      const resp1: {
        tables: DiningTableApiData[];
        spaces: { id: string; name: string }[];
      } = await getDiningTables(restaurant.id);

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
    })();
  }, [restaurant]);

  //   const handleOnOff = (restId: string, status: boolean) => {
  //     if (status) {
  //       setCopyTo((p) => [...p, restId]);
  //     } else {
  //       setCopyTo((p) => p.filter((key) => key !== restId));
  //     }
  //   };

  const onSaveChanges = async () => {
    if (!restaurant) return;
    setLoading(true);
    await saveBookingSettings(restaurant.id, {
      settings: data,
      restaurants: copyTo,
    });
    setLoading(false);
    toast("Changes successfully saved", { type: "success" });
  };

  return (
    <div className="w-full">
      <div className="flex flex-col w-full">
        <div className="flex flex-row gap-3 items-center">
          <h2 className="text-base font-bold flex-1">
            Manage Table Booking Settings
          </h2>
        </div>
        <h2 className="text-sm">
          Outlet: {restaurant?.name}, {restaurant?.area}
        </h2>

        <div className="flex flex-row flex-wrap gap-4 mt-5 w-full">
          {data.map((day, idx) => (
            <div
              key={day.weekDay}
              className="flex flex-col w-full sm:w-[32%] border-solid border-[1px] border-[#ccc] bg-[#eee] p-3 rounded-md"
            >
              <div className="flex flex-row items-center">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{day.name}</h3>
                  <button
                    className="text-sm text-blue-500 underline"
                    onClick={() => {
                      let newData = [...data];
                      newData = newData.map((d, didx) => {
                        if (didx != idx) {
                          return {
                            ...newData[idx],
                            weekDay: d.weekDay,
                            name: d.name,
                          };
                        } else {
                          return d;
                        }
                      });
                      setData(newData);
                      // Success
                      toast.success("Settings copied to all days");
                    }}
                  >
                    Copy this setting for all days
                  </button>
                </div>
                <label className="switch">
                  <input
                    onChange={(e) => {
                      const newData = [...data];
                      newData[idx].isOn = e.target.checked;
                      setData(newData);
                    }}
                    type="checkbox"
                    checked={day.isOn}
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="flex flex-col mt-5 border-solid border-[1px] border-[#999] bg-white px-3 py-3 rounded-md">
                <p className="text-base mb-3">Set booking start & end time</p>
                {day.slots.map((s, sidx) => (
                  <div
                    key={sidx}
                    className={`${
                      sidx > 0
                        ? "mt-5 pt-5 border-solid border-t-[2px] border-t-[#999]"
                        : "mt-0"
                    }`}
                  >
                    <p className="text-sm mb-1">
                      Set booking slot name (Ex: Breakfast, lunch, dinner)
                    </p>
                    <input
                      type="text"
                      className="flex-[2] border-solid border-[1px] border-[#999] rounded-md w-full p-3"
                      placeholder="Set booking slot name"
                      value={s.name}
                      onChange={(e) => {
                        const newData = [...data];
                        newData[idx].slots[sidx].name = e.target.value;
                        setData(newData);
                      }}
                    />
                    <div className="flex flex-row gap-3 mt-3">
                      <div className="flex-1">
                        <p className="text-sm mb-1">Start Time</p>
                        <select
                          className="outline outline-[1px] outline-[#999] rounded-md w-full text-sm py-3 px-1 custom_indent"
                          //placeholder="Pre-booking fee per person"
                          value={s.start || ""}
                          onChange={(e) => {
                            const newData = [...data];
                            newData[idx].slots[sidx].start = +e.target.value;
                            setData(newData);
                          }}
                        >
                          <option value={""}>Choose start time</option>
                          {bookingTimes.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm mb-1">End Time</p>
                        <select
                          className="outline outline-[1px] outline-[#999] rounded-md w-full text-sm py-3 px-1 custom_indent"
                          //placeholder="Pre-booking fee per person"
                          value={s.end || ""}
                          onChange={(e) => {
                            const newData = [...data];
                            newData[idx].slots[sidx].end = +e.target.value;
                            setData(newData);
                          }}
                        >
                          <option value={""}>Choose end time</option>
                          {bookingTimes.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    {day.slots.length > 1 && (
                      <button
                        className="text-sm text-red-500 underline mt-3"
                        onClick={() => {
                          const newData = [...data];
                          newData[idx].slots = newData[idx].slots.filter(
                            (v, vidx) => vidx != sidx
                          );
                          setData(newData);
                        }}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                <button
                  className="text-left text-sm text-blue-500 underline mt-5"
                  onClick={() => {
                    const newData = [...data];
                    newData[idx].slots.push({
                      name: "",
                      start: null,
                      end: null,
                    });
                    setData(newData);
                  }}
                >
                  Add one more time slot
                </button>
              </div>

              <div className="flex flex-col mt-5 border-solid border-[1px] border-[#999] bg-white px-3 py-3 rounded-md">
                <p className="text-base mb-3">Booking Settings</p>

                <p className="text-sm mb-1">Set Average Dining Duration</p>
                <select
                  className="outline outline-[1px] outline-[#999] rounded-md w-full p-3 text-sm custom_indent"
                  //placeholder="Pre-booking fee per person"
                  value={day.avgDiningDuration || ""}
                  onChange={(e) => {
                    const newData = [...data];
                    newData[idx].avgDiningDuration = +e.target.value;
                    setData(newData);
                  }}
                >
                  <option value={""}>Set Avg. Dining Duration</option>
                  <option value={60}>60 Mins</option>
                  <option value={90}>90 Mins</option>
                  <option value={120}>120 Mins</option>
                  <option value={180}>3 Hours</option>
                </select>

                <p className="text-sm mt-3">Set Maximum Covers for this Slot</p>
                <input
                  type="text"
                  className="flex-[2] border-solid border-[1px] border-[#999] rounded-md w-full p-3 mt-1"
                  placeholder="Set maximum covers for this slot"
                  value={day.maxCovers || ""}
                  onChange={(e) => {
                    const newData = [...data];
                    newData[idx].maxCovers = +e.target.value;
                    setData(newData);
                  }}
                />

                <p className="text-sm mt-3">
                  Assigned Tables for Online Reservation for this Slot
                </p>
                <button
                  onClick={() =>
                    setAssignTable({
                      show: true,
                      //assigned: day.tables,
                      dataIdx: idx,
                    })
                  }
                  className="text-xs underline text-blue-600 text-left"
                >
                  Add / Remove Tables
                </button>
                <div className="border-solid border-[1px] border-[#999] rounded-md w-full p-3 mt-2">
                  {day.tables?.length > 0 ? (
                    <div className="flex flex-row flex-wrap gap-3">
                      {day.tables.map((tableId) => {
                        const table = spaces
                          .flatMap((sp) => sp.tables)
                          .find((t) => t.id === tableId);
                        return (
                          <p
                            key={tableId}
                            className="text-base font-semibold border-solid border-black/30 border-[1px] rounded-md px-3 py-2"
                          >
                            {table ? `${table.name}` : "Unknown Table"}
                          </p>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-xs">No tables assigned yet.</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col mt-5 border-solid border-[1px] border-[#999] bg-white px-3 py-3 rounded-md">
                <p className="text-base mb-2">
                  Allow advance booking time with custom limits
                </p>
                <select
                  className="outline outline-[1px] outline-[#999] custom_indent rounded-md w-full p-3"
                  //placeholder="Pre-booking fee per person"
                  value={day.minTime || ""}
                  onChange={(e) => {
                    const newData = [...data];
                    newData[idx].minTime = +e.target.value;
                    setData(newData);
                  }}
                >
                  <option value={""}>Choose min time limit</option>
                  <option value={60}>1 Hour</option>
                  <option value={120}>2 Hours</option>
                  <option value={180}>3 Hours</option>
                  <option value={240}>4 Hours</option>
                  <option value={360}>6 Hours</option>
                  <option value={480}>8 Hours</option>
                  <option value={720}>12 Hours</option>
                  <option value={24 * 60}>1 Day</option>
                  <option value={2 * 24 * 60}>2 Days</option>
                  <option value={3 * 24 * 60}>3 Days</option>
                  <option value={5 * 24 * 60}>5 Days</option>
                  <option value={7 * 24 * 60}>7 Days</option>
                </select>
              </div>

              <div className="flex flex-col mt-3 border-solid border-[1px] border-[#999] bg-white px-3 py-3 rounded-md">
                <p className="text-base mb-2">
                  Set advance booking maximum time limit
                </p>
                <select
                  className="outline outline-[1px] outline-[#999] custom_indent rounded-md w-full p-3"
                  //placeholder="Pre-booking fee per person"
                  value={day.maxTime || ""}
                  onChange={(e) => {
                    const newData = [...data];
                    newData[idx].maxTime = +e.target.value;
                    setData(newData);
                  }}
                >
                  <option value={""}>Choose max time limit</option>
                  <option value={1 * 24 * 60}>1 Day</option>
                  <option value={2 * 24 * 60}>2 Days</option>
                  <option value={3 * 24 * 60}>3 Days</option>
                  <option value={4 * 24 * 60}>5 Days</option>
                  <option value={7 * 24 * 60}>7 Days</option>
                  <option value={14 * 24 * 60}>14 Days</option>
                </select>
              </div>

              <div className="flex flex-col mt-3 border-solid border-[1px] border-[#999] bg-white px-3 py-3 rounded-md">
                <div className="flex flex-row items-center">
                  <h3 className="flex-1 text-base">Enable pre-booking fee</h3>
                  <label className="switch">
                    <input
                      onChange={(e) => {
                        const newData = [...data];
                        newData[idx].preBookingFee = e.target.checked;
                        setData(newData);
                      }}
                      type="checkbox"
                      checked={day.preBookingFee}
                    />
                    <span className="slider round"></span>
                  </label>
                </div>
                <div className="flex flex-col mt-3">
                  <p className="text-base mb-2">Set pre-booking fee</p>
                  <div className="flex flex-row items-center">
                    <select
                      className="flex-1 outline outline-[1px] outline-[#999] custom_indent rounded-md w-full p-3"
                      //placeholder="Pre-booking fee per person"
                      value={day.feeType || ""}
                      onChange={(e) => {
                        const newData = [...data];
                        newData[idx].feeType = e.target.value;
                        setData(newData);
                      }}
                    >
                      <option value={""}>Choose</option>
                      <option value={"fixed"}>Fixed Amount</option>
                      <option value={"person"}>Per Person</option>
                    </select>
                    <input
                      type="text"
                      className="flex-[2] border-solid border-[1px] border-[#999] rounded-md w-full p-3"
                      placeholder="Set pre-booking fee"
                      value={day.fee || ""}
                      onChange={(e) => {
                        const newData = [...data];
                        newData[idx].fee = +e.target.value;
                        setData(newData);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8">
          {/* <div className="border-solid border-[1px] border-[#ccc] p-5">
            <div className="flex flex-row items-center gap-5">
              <p className="underline text-base">Apply Changes To:</p>
              <button
                onClick={() =>
                  setCopyTo(
                    restaurants
                      .filter((it) => it.id !== restaurant?.id)
                      .map((it) => it.id)
                  )
                }
                className="text-sm text-blue-500 underline"
              >
                Select All
              </button>
              <button
                onClick={() => setCopyTo([])}
                className="text-sm text-blue-500 underline"
              >
                Deselect All
              </button>
            </div>
            <div className="flex flex-row flex-wrap gap-3 mt-3">
              {restaurants
                .filter((it) => it.id !== restaurant?.id)
                .map((item) => (
                  <div key={item.id}>
                    <label className="flex items-center gap-3 border-solid border-[1px] border-[#ccc] bg-white py-4 px-10 rounded-md">
                      <input
                        type="checkbox"
                        checked={copyTo.indexOf(item.id) >= 0}
                        onChange={(e) => handleOnOff(item.id, e.target.checked)}
                        className="w-[20px] h-[20px]"
                      />{" "}
                      <p className="text-base">
                        {item.name}
                        <br />
                        <span className="text-xsm">{item.area}</span>
                      </p>
                    </label>
                  </div>
                ))}
            </div>
          </div> */}
          <button
            className="bg-green-500 px-8 py-3 w-full sm:w-fit rounded-md text-lg text-white mt-0 sm:mt-8"
            onClick={() => onSaveChanges()}
          >
            Save Changes
          </button>
        </div>
      </div>

      {assignTable.show && (
        <div className="w-full h-dvh bg-black/30 fixed left-0 top-0 z-50">
          <div className="w-full h-[70%] bg-white absolute left-0 bottom-0 overflow-auto p-5">
            <div className="flex flex-row items-center">
              <h3 className="flex-1 text-base font-bold">
                Assign Tables for Online Reservation
              </h3>
              <button
                onClick={() => setAssignTable({ show: false, dataIdx: 0 })}
              >
                <IoClose size={25} color="#000" />
              </button>
            </div>
            <p className="text-base mt-2">
              Click on the tables you want to assign for online reservation
            </p>
            <div>
              {spaces.map((space) => (
                <div key={space.id} className="mt-5">
                  <h2 className="text-base font-bold">{space.name}</h2>
                  <div className="flex flex-row flex-wrap gap-3 mt-3">
                    {space.tables.map((table) => (
                      <div
                        key={table.id}
                        className={`border-solid border-[1px] border-black/30 p-2 w-fit text-center rounded-md px-3 ${
                          data[assignTable.dataIdx]?.tables?.includes(table.id)
                            ? "bg-green-500 text-white"
                            : ""
                        }`}
                        onClick={() => {
                          const newData = [...data];
                          if (
                            newData[assignTable.dataIdx].tables?.includes(
                              table.id
                            )
                          ) {
                            newData[assignTable.dataIdx].tables = newData[
                              assignTable.dataIdx
                            ].tables.filter((id) => id !== table.id);
                          } else {
                            newData[assignTable.dataIdx].tables.push(table.id);
                          }
                          setData(newData);
                        }}
                      >
                        <h3 className="text-sm font-semibold">{table.name}</h3>
                        <p className="text-xs">
                          Min: {table.minCapacity}, Max: {table.maxCapacity}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setAssignTable({ show: false, dataIdx: 0 })}
              className="bg-fuviiblue text-base font-medium text-white px-10 py-2.5 rounded-md mt-7"
            >
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingSettings;
