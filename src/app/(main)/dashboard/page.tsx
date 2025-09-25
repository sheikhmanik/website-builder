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

export default function Home() {
  const [summaryReport, setSummaryReport] = useState<SaleSummmaryData | null>(
    null
  );
  const [storeSummary, setStoreSummary] = useState<StoreSummaryData[]>([]);
  const [summary, setSumamry] = useState<ReportSummary>({
    today: 0,
    count: 0,
    totalCount: 0,
    totalSales: 0,
    orderTypes: [],
    orderStatus: [],
    payments: [],
  });
  const [loading, setLoading] = useState(false);
  const { restaurant, setRestaurant } = useRestaurant();
  const fromDate = useRef(new Date());
  const toDate = useRef(new Date());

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
      from_date: fromDate.current.toISOString(),
      to_date: toDate.current.toISOString(),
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
          <div>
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
          </div>
        </div>
        <div className="flex flex-col sm:flex-row mt-5 gap-8">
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
        </div>
      </main>
    </div>
  );
}
