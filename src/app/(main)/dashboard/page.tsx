"use client";

import { useEffect, useRef, useState } from "react";
import { ReportSummary, SaleSummmaryData, StoreSummaryData } from "./types";
import { useRestaurant } from "./context/restaurant_context";
import { getSalesSumamry } from "./api";
import { format } from "date-fns";
import {
  MonthlyBox,
  WeeklyBox,
  YesterdayBox,
} from "./components/dashboard_sales";
import Link from "next/link";
import LocationCard from "./components/location_card";
import { Calendar, Filter, Search } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // import default styles

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Home() {
  const [summaryReport, setSummaryReport] = useState<SaleSummmaryData | null>(
    null
  );
  const [storeSummary, setStoreSummary] = useState<StoreSummaryData[]>([]);
  const [summary, setSumamry] = useState<ReportSummary>({
    today: 0,
    count: 0,
    yesterday: {
      amount: 0,
      count: 0,
    },
    totalCount: 0,
    totalSales: 0,
    orderTypes: [],
    orderStatus: [],
    payments: [],
  });
  const [loading, setLoading] = useState(false);
  const [isOpenCalender, setIsOpenCalendar] = useState(false);
  const { restaurant, restaurants } = useRestaurant();
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  // const fromDate = useRef(new Date());
  // const toDate = useRef(new Date());

  // 🟩 1️⃣ Chart 1 — Digital Foundation
  const data1 = {
    labels: ["Interactive Dining", "Takeout", "Table Reservations", "Delivery"],
    datasets: [
      {
        label: "Orders",
        data: [125, 125, 125, 125],
        backgroundColor: "#F1A82F", // orange
      },
      {
        label: "Revenue",
        data: [4100, 5300, 2650, 4100],
        backgroundColor: "#4ADE80", // green
      },
    ],
  };
  const options1 = {
    responsive: true,
    maintainAspectRatio: false,
    barThickness: 30, // 📱 smaller bars on mobile
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      title: {
        display: true,
        text: "Digital Foundation",
        align: "start" as const,
        font: {
          size: 18,
          weight: "bold",
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const value = context.parsed.y;
            return value.toLocaleString("en-IN");
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: number) => value.toLocaleString("en-IN"),
        },
        grid: { color: "#eee" },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  // 🟦 2️⃣ Chart 2 — Reputation & SEO
  const options2 = {
    responsive: true,
    maintainAspectRatio: false,
    barThickness: 30, // 📱 smaller bars on mobile
    plugins: {
      legend: { position: "top" as const },
      title: {
        display: true,
        text: "Reputation & SEO",
        align: "start",
        font: {
          size: 18,
          weight: "bold",
        },
      },
    },
  };
  const data2 = {
    labels: ["Reviews Collected", "GBP Posts Made", "Auto Replies Sent"],
    datasets: [
      {
        label: "Reputation & SEO",
        data: [4100, 5300, 2659],
        backgroundColor: "rgba(34, 197, 94, 0.6)", // Tailwind green-500
      },
    ],
  };

  // 🟧 3️⃣ Chart 3 — Marketing & Retention
  const options3 = {
    responsive: true,
    maintainAspectRatio: false,
    barThickness: 30, // 📱 smaller bars on mobile
    plugins: {
      legend: { position: "top" as const },
      title: {
        display: true,
        text: "Marketing & Retention",
        align: "start",
        font: {
          size: 18,
          weight: "bold",
        },
      },
    },
  };
  const data3 = {
    labels: [
      "Retention messages sent",
      "Retention emails sent",
      "Retention whatsapp sent",
      "Social posts made",
      "Loyalty redemptions",
      "Referrals made",
    ],
    datasets: [
      {
        label: "Marketing & Retention",
        data: [4100, 5300, 2650, 2650, 2650, 2650],
        backgroundColor: "rgba(245, 158, 11, 0.6)", // Tailwind amber-500
      },
    ],
  };

  const data = [
    { outlet: "Anna Nagar", orders: 5800, value: 15400 },
    { outlet: "Saidapet", orders: 5600, value: 15400 },
    { outlet: "Alwarpet", orders: 4350, value: 21000 },
    { outlet: "Pudhupet", orders: 3700, value: 15400 },
    { outlet: "Alandur", orders: 3400, value: 15400 },
    { outlet: "Velachery", orders: 2990, value: 15400 },
    { outlet: "Royapuram", orders: 2500, value: 15400 },
    { outlet: "Vadapalani", orders: 2450, value: 15400 },
  ];

  useEffect(() => {
    if (!restaurant) return;
    // if (dataFetched.current) return;
    // dataFetched.current = true;
    const fDate = document?.getElementById("from_date");
    if (fDate) {
      (fDate as HTMLInputElement).valueAsDate = new Date();
    }
    const tDate = document?.getElementById("to_date");
    if (tDate) {
      (tDate as HTMLInputElement).valueAsDate = new Date();
    }

    loadReport(true);
  }, [restaurant]);

  const loadReport = async (isFirstLoading: boolean) => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await getSalesSumamry({
      restaurantId: restaurant?.id,
      brandId: restaurant?.brandId,
      businessId: restaurant.brand.businessId,
      from_date: fromDate.toISOString(),
      to_date: toDate.toISOString(),
      reportType: "consolidated",
      dayType: "orderday",
      orderTypes: [],
    });

    const orderTypeSummary: Record<string, ReportSummary["orderTypes"][0]> = {};
    resp.orderTypes.forEach((ot) => {
      orderTypeSummary[ot.id] = {
        name: ot.name,
        count: 0,
        total: 0,
      };
    });
    resp.overallTypes?.forEach((item) => {
      orderTypeSummary[item.orderTypeId].total += parseFloat(
        item._sum.total?.toString() || "0"
      );
      orderTypeSummary[item.orderTypeId].count += parseFloat(
        item._count?.toString() || "0"
      );
    });

    const orderStatusSummary: Record<string, ReportSummary["orderStatus"][0]> =
      {};
    resp.overAllStatus?.forEach((item) => {
      if (!orderStatusSummary[item.status]) {
        orderStatusSummary[item.status] = {
          name: item.status,
          total: 0,
        };
      }

      orderStatusSummary[item.status].total += parseFloat(
        item._sum?.total?.toString() || "0"
      );
    });

    const paymentSummary: Record<string, ReportSummary["payments"][0]> = {};
    resp.payments.forEach((ot) => {
      paymentSummary[ot.id] = {
        name: ot.name,
        total: 0,
      };
    });
    resp.overallPayments?.forEach((item) => {
      paymentSummary[item.paymentId].total += parseFloat(
        item._sum.amount?.toString() || "0"
      );
    });

    if (isFirstLoading) {
      setSumamry({
        today: resp.data.reduce((acc, item) => {
          return acc + (item._sum?.total || 0);
        }, 0),
        count: resp.data.reduce((acc, item) => {
          return acc + (item._count || 0);
        }, 0),
        totalSales: resp.data.reduce((acc, item) => {
          return acc + (item._sum?.total || 0);
        }, 0),
        totalCount: resp.data.reduce((acc, item) => {
          return acc + (item._count || 0);
        }, 0),
        orderTypes: Object.values(orderTypeSummary),
        orderStatus: Object.values(orderStatusSummary),
        payments: Object.values(paymentSummary),
        apc: {
          covers: Object.values(resp.apc).reduce(
            (acc, item) => acc + parseFloat(item.covers?.toString() || "0"),
            0
          ),
          count: Object.values(resp.apc).reduce(
            (acc, item) => acc + parseFloat(item.count?.toString() || "0"),
            0
          ),
          total: Object.values(resp.apc).reduce(
            (acc, item) => acc + parseFloat(item.total?.toString() || "0"),
            0
          ),
        },
      });
    } else {
      setSumamry((p) => {
        p.totalSales = resp.data.reduce((acc, item) => {
          return acc + (item._sum?.total || 0);
        }, 0);
        p.totalCount = resp.data.reduce((acc, item) => {
          return acc + (item._count || 0);
        }, 0);
        p.orderTypes = Object.values(orderTypeSummary);
        p.orderStatus = Object.values(orderStatusSummary);
        p.payments = Object.values(paymentSummary);
        p.apc = {
          covers: Object.values(resp.apc).reduce(
            (acc, item) => acc + parseFloat(item.covers?.toString() || "0"),
            0
          ),
          count: Object.values(resp.apc).reduce(
            (acc, item) => acc + parseFloat(item.count?.toString() || "0"),
            0
          ),
          total: Object.values(resp.apc).reduce(
            (acc, item) => acc + parseFloat(item.total?.toString() || "0"),
            0
          ),
        };
        return p;
      });
    }

    // const data = await dailyReport({
    //   brandId: restaurant.brandId,
    //   //restaurantId: restaurant.id,
    // });

    setSummaryReport(resp);
    // setReport(data);
    setLoading(false);
  };

  useEffect(() => {
    if (summaryReport) {
      const tmpStoreSummary: StoreSummaryData[] = [];

      const totalSales =
        summaryReport.overAllStatus?.reduce((acc, d) => {
          if (d.status == "completed") acc += d._sum.total || 0;
          return acc;
        }, 0) || 0;

      summaryReport.overAllStatus?.forEach((item) => {
        const idx = tmpStoreSummary.findIndex(
          (ex) => ex.storeId == item.restaurantId
        );

        const data: StoreSummaryData =
          idx >= 0
            ? tmpStoreSummary[idx]
            : {
                storeId: item.restaurantId,
                storeName: summaryReport.stores[item.restaurantId],
                netSales:
                  summaryReport.overAllStatus?.reduce((acc, d) => {
                    if (
                      d.status == "completed" &&
                      item.restaurantId == d.restaurantId
                    )
                      acc = d._sum.total || 0;
                    return acc;
                  }, 0) || 0,
                percentage: totalSales,
                orderWise: {
                  total: { count: 0, amount: 0 },
                },
                orderTypeWise: {},
              };

        data.orderWise[item.status] = {
          count: item._count || 0,
          amount: item._sum.total || 0,
        };

        data.orderWise["total"].count += item._count || 0;
        data.orderWise["total"].amount += item._sum.total || 0;

        if (totalSales > 0)
          data.percentage = (data.netSales / totalSales) * 100;

        if (idx < 0) {
          tmpStoreSummary.push(data);
        } else {
          tmpStoreSummary[idx] = data;
        }
      });

      summaryReport.overallTypes?.forEach((item) => {
        const idx = tmpStoreSummary.findIndex(
          (ex) => ex.storeId == item.restaurantId
        );

        const data: StoreSummaryData =
          idx >= 0
            ? tmpStoreSummary[idx]
            : {
                storeId: item.restaurantId,
                storeName: summaryReport.stores[item.restaurantId],
                netSales:
                  summaryReport.overAllStatus?.reduce((acc, d) => {
                    if (
                      d.status == "completed" &&
                      item.restaurantId == d.restaurantId
                    )
                      acc = d._sum.total || 0;
                    return acc;
                  }, 0) || 0,
                percentage: totalSales,
                orderWise: {
                  total: { count: 0, amount: 0 },
                },
                orderTypeWise: {},
              };

        const ot =
          summaryReport.orderTypes.find((exOt) => exOt.id == item.orderTypeId)
            ?.name || "NA";
        data.orderTypeWise[ot] = {
          count: item._count || 0,
          amount: item._sum.total || 0,
        };

        if (totalSales > 0)
          data.percentage = (data.netSales / totalSales) * 100;

        if (idx < 0) {
          tmpStoreSummary.push(data);
        } else {
          tmpStoreSummary[idx] = data;
        }
      });

      setStoreSummary(tmpStoreSummary);
    }
  }, [summaryReport]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <main className="flex flex-col w-full flex-1">
        <div className="flex flex-row">
          <h1 className="text-[25px] text-black font-bold flex-1">Dashboard</h1>
          <LocationCard />
          {/* <div>
            <div className="flex flex-row items-center gap-3">
              <p className="text-xs flex-1">Current Location:</p>
              <button
                onClick={() => setRestaurant(null)}
                className="text-xs text-fuviiblue underline"
              >
                Change
              </button>
            </div>
            <p className="text-sm font-medium">
              {restaurant?.name}, {restaurant?.area}{" "}
            </p>
          </div> */}
        </div>
        {/* <div className="flex flex-col sm:flex-row mt-5 gap-8">
          <div className="flex-1 border-solid border-[1px] border-[#ccc] rounded-md p-5">
            <h3 className="text-lg font-semibold">New Online Orders</h3>
            <p className="text-3xl font-normal text-center mt-2">0</p>
            <Link
              href={"/dashboard/onlineorder/manage"}
              className="text-sm text-fuviiblue underline block text-center"
            >
              View Orders
            </Link>
          </div>
          <div className="flex-1 border-solid border-[1px] border-[#ccc] rounded-md p-5">
            <h3 className="text-lg font-semibold">Today's Bookings</h3>
            <p className="text-3xl font-normal text-center mt-2">0</p>
            <Link
              href={"/dashboard/booking/floorview"}
              className="text-sm text-fuviiblue underline block text-center"
            >
              View Bookings
            </Link>
          </div>
          <div className="flex-1 border-solid border-[1px] border-[#ccc] rounded-md p-5">
            <h3 className="text-lg font-semibold">Upcoming Bookings</h3>
            <p className="text-3xl font-normal text-center mt-2">0</p>
            <Link
              href={"/dashboard/booking/floorview"}
              className="text-sm text-fuviiblue underline block text-center"
            >
              View Bookings
            </Link>
          </div>
        </div>
        <div className="columns-2 sm:flex sm:flex-row sm:flex-wrap justify-between gap-4 mt-5">
          <div className="bg-[#b2c9fd] border-solid border-[3px] border-[#b2c9fd] rounded-md flex flex-row flex-1 w-full mb-4 break-inside-avoid">
            <div className="flex-1 px-5 py-5">
              <h3 className="text-[15px] font-semibold">Today's Sales</h3>
              <p className="text-black text-sm">
                {format(new Date(), "dd-MM-yyyy")}
              </p>
              <p className="text-[18px] mt-4 font-semibold">
                ₹{" "}
                {summary.today.toLocaleString(undefined, {
                  maximumFractionDigits: 2,
                })}
              </p>
              <p className="text-black text-base mt-3">
                {summary.count} Orders
              </p>
            </div>
          </div>
          {restaurant && (
            <>
              <YesterdayBox {...{ brandId: restaurant?.brandId }} />
              <WeeklyBox {...{ brandId: restaurant?.brandId }} />
              <MonthlyBox {...{ brandId: restaurant?.brandId }} />
            </>
          )}
        </div>
        <div className="border-solid border-[1px] border-[#ccc] shadow-md p-5 flex flex-col mt-5">
          <h2 className="text-[18px] font-semibold text-[#2B6AD0]">
            Sales wise Top Outlets
          </h2>
          <table
            cellPadding="0"
            cellSpacing="0"
            className="w-full mt-4 data-table"
          >
            <tbody>
              <tr>
                <th className="bg-slate-100 text-black font-semibold text-[13px] px-4 py-4 border-solid border-[1px] w-[50%]">
                  Store Name
                </th>
                <th className="bg-slate-100 text-black font-semibold text-[13px] px-4 py-4 border-solid border-[1px]">
                  Total Amount
                </th>
                <th className="bg-slate-100 text-black font-semibold text-[13px] px-4 py-4 border-solid border-[1px]">
                  Sales %
                </th>
              </tr>
              {storeSummary
                .sort((a, b) => b.netSales - a.netSales)
                .map((item) => (
                  <tr key={item.storeId}>
                    <td className="text-[14px] px-2 py-2 border-solid border-[1px] capitalize">
                      {item.storeName.split(", ")[1].toLowerCase()}
                    </td>
                    <td className="text-[14px] px-2 py-2 border-solid border-[1px] text-right whitespace-nowrap">
                      ₹ {item.netSales.toFixed(2)}
                    </td>
                    <td className="text-[14px] px-2 py-2 border-solid border-[1px] text-right">
                      {item.percentage.toFixed(2)}%
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div> */}

        <div className="w-full flex gap-3 mt-5 relative">
          {/* <div className="flex flex-col items-start justify-start">
            <p className="text-2xl font-semibold">Admin Dashboard</p>
            <p className="text-lg font-medium">Today</p>
          </div> */}
          <div
            className="flex gap-1 items-center justify-center border-solid border-[1px] border-[#ccc] rounded-md px-3 py-2 cursor-pointer"
            onClick={() => setIsOpenCalendar(!isOpenCalender)}
          >
            <Calendar size={14} />
            <p className="text-xs">
              {format(fromDate, "dd MMM yyyy")} -{" "}
              {format(toDate, "dd MMM yyyy")}
            </p>
          </div>
          <select className="text-base border-solid border-[1px] border-[#ccc] rounded-md p-1.5">
            <option value={""}>All Outlets</option>
            {restaurants.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}, {r.area}
              </option>
            ))}
          </select>
          <button className="bg-fuviiblue rounded-md text-sm font-medium text-white px-5">
            Submit
          </button>

          {isOpenCalender && (
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row bg-black/50 rounded-md gap-2 items-center absolute left-0 top-[100%] mt-1 z-50 w-fit p-3">
              <div>
                <DatePicker
                  inline // shows the calendar inline instead of a popup
                  onChange={(e) => {
                    if (e) {
                      setFromDate(e);
                    }
                  }}
                />
              </div>
              <p className="text-base font-semibold px-2 text-white">To</p>
              <div>
                <DatePicker
                  inline // shows the calendar inline instead of a popup
                  onChange={(e) => {
                    if (e) {
                      setToDate(e);
                    }
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 w-full mt-5">
          <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#1CC0CB] p-3 text-white rounded-md">
            <p className="">Total Outlets</p>
            <p className="text-2xl font-semibold">{restaurants.length}</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#46D822] p-3 text-white rounded-md">
            <p className="">Today&apos;s Orders</p>
            <div className="text-2xl font-semibold flex items-end gap-[2px]">
              <p>{summary.count}</p>
              <span className="text-xs pb-[2px]">Orders</span>
            </div>
            <p className="text-2xl font-semibold">
              ₹
              {summary.today.toLocaleString(undefined, {
                maximumFractionDigits: 2,
              })}
            </p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#405FF0] p-3 text-white rounded-md">
            <p className="">Yesterday&apos;s Orders</p>
            <div className="text-2xl font-semibold flex items-end gap-[2px]">
              <p>{summary.yesterday?.count || 0}</p>
              <span className="text-xs pb-[2px]">Orders</span>
            </div>
            <p className="text-2xl font-semibold">
              ₹
              {(summary.yesterday?.amount || 0).toLocaleString(undefined, {
                maximumFractionDigits: 2,
              })}
            </p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center bg-[#F1A82F] p-3 text-white rounded-md">
            <p className="">New Signups</p>
            <p className="text-2xl font-semibold">125</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Table Reservations</p>
            <div className="text-2xl font-semibold flex items-end gap-[2px]">
              <p>650</p>
              <span className="text-xs pb-[2px]">Orders</span>
            </div>
            <p className="text-2xl font-semibold">₹2,50,000</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Interactive Dining Orders</p>
            <div className="text-2xl font-semibold flex items-end gap-[2px]">
              <p>780</p>
              <span className="text-xs pb-[2px]">Orders</span>
            </div>
            <p className="text-2xl font-semibold">₹2,50,000</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Takeout Orders</p>
            <div className="text-2xl font-semibold flex items-end gap-[2px]">
              <p>5000</p>
              <span className="text-xs pb-[2px]">Orders</span>
            </div>
            <p className="text-2xl font-semibold">₹2,50,000</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Delivery Orders</p>
            <div className="text-2xl font-semibold flex items-end gap-[2px]">
              <p>3000</p>
              <span className="text-xs pb-[2px]">Orders</span>
            </div>
            <p className="text-2xl font-semibold">₹2,50,000</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Reviews Collected</p>
            <p className="text-2xl font-semibold">10250</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">GBP Posts Made</p>
            <p className="text-2xl font-semibold">760</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Auto Replies Sent</p>
            <p className="text-2xl font-semibold">9500</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Smart Upsell Added</p>
            <p className="text-2xl font-semibold">750</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Retention Messages Sent</p>
            <p className="text-2xl font-semibold">7500</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Retention Emails Sent</p>
            <p className="text-2xl font-semibold">120</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Retention Whatsapp Sent</p>
            <p className="text-2xl font-semibold">120</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Referrals Made</p>
            <p className="text-2xl font-semibold">120</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Social Posts Made</p>
            <p className="text-2xl font-semibold">2350</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Loyalty Redemptions</p>
            <p className="text-2xl font-semibold">370</p>
          </div>

          <div className="flex flex-col text-start items-start min-h-24 justify-center border border-gray-300 p-3 rounded-md">
            <p className="text-[#999999]">Website’s Live</p>
            <p className="text-2xl font-semibold">120</p>
          </div>
        </div>

        <div className="flex flex-col gap-5 sm:gap-7 lg:gap-10 pt-10 w-full">
          <div className="w-full h-[250px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
            {
              //@ts-ignore
              <Bar options={options1} data={data1} />
            }
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-5">
            <div className="lg:col-span-2 w-full h-[250px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
              {
                //@ts-ignore
                <Bar options={options2} data={data2} />
              }
            </div>
            <div className="lg:col-span-4 w-full h-[250px] sm:h-[350px] lg:h-[400px] flex items-center justify-center">
              {
                //@ts-ignore
                <Bar options={options3} data={data3} />
              }
            </div>
          </div>
        </div>

        <div className="w-full bg-white rounded-md p-3 shadow-sm border border-gray-200 overflow-hidden mt-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 gap-3">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-gray-800">
                Haven Sampoorna
              </h2>
              <button className="flex items-center gap-1 text-sm bg-gray-100 px-2.5 py-1.5 rounded-md hover:bg-gray-200">
                <Calendar className="w-4 h-4" /> Today
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full sm:w-44 pl-8 pr-3 py-1.5 border rounded-md text-sm focus:ring-1 focus:ring-gray-300 outline-none"
                />
              </div>
              <button className="flex items-center gap-1 border rounded-md px-2.5 py-1.5 text-sm hover:bg-gray-50">
                <Filter className="w-4 h-4" /> Filter
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border-t">
              <thead className="bg-gray-50 text-gray-800">
                <tr>
                  <th className="text-left px-4 py-3 font-medium">
                    Restaurant Name
                  </th>
                  <th className="text-left px-4 py-3 font-medium">Outlet</th>
                  <th className="text-left px-4 py-3 font-medium">
                    Today’s Orders
                  </th>
                  <th className="text-left px-4 py-3 font-medium">
                    Order Value
                  </th>
                  <th className="text-left px-4 py-3 font-medium">
                    Interactive Dining
                  </th>
                  <th className="text-left px-4 py-3 font-medium">Takeout</th>
                  <th className="text-left px-4 py-3 font-medium">
                    Table Reservations
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr
                    key={i}
                    className="border-t hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3 text-gray-700">Haven Sampoorna</td>
                    <td className="px-4 py-3 text-gray-700">{row.outlet}</td>
                    <td className="px-4 py-3 text-gray-700">
                      {row.orders.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {row.value.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {row.value.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {row.value.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {row.value.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
