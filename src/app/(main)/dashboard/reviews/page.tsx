"use client";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import Loading from "../components/loading";
import { format } from "date-fns";
import StarRating from "../components/star_rating";
import GoogleReviewCard from "./review_card";
import Link from "next/link";
import {
  getGbpLocations,
  getGbpReviews,
  getGbpSummary,
  getSavedGbpLocations,
} from "@/api";
import { useRestaurant } from "@/context/restaurant_context";
import { startOfMonth, subMonths, endOfMonth } from "date-fns";
import ModalWindow from "../components/modal_window";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function ManageGoogleReviews() {
  const [loading, setLoading] = useState(false);
  const [accountId, setAccountId] = useState<string | null>(null);
  const [locations, setLocations] = useState<
    {
      name: string;
      title: string;
    }[]
  >([]);
  const [locationId, setLocationId] = useState<string | null>(null);
  const [reviewSummary, setReviewSummary] = useState<{
    thisMonth: {
      repliedCount: number;
      summary: {
        _count: number;
        reviewRating: number;
      }[];
    };
    lastMonth: {
      repliedCount: number;
      summary: {
        _count: number;
        reviewRating: number;
      }[];
    };
  }>({
    thisMonth: {
      repliedCount: 0,
      summary: [],
    },
    lastMonth: {
      repliedCount: 0,
      summary: [],
    },
  });
  const [reviews, setReviews] = useState<
    {
      reviewId: string;
      reviewer: {
        profilePhotoUrl: string;
        displayName: string;
      };
      reviewReply?: {
        comment: string;
        updateTime: string;
      };
      starRating: string;
      comment: string;
      createTime: string;
      updateTime: string;
      name: string;
    }[]
  >([]);
  const { restaurant } = useRestaurant();

  // 1️⃣ Today
  const today = new Date();
  // 2️⃣ 1st of this month
  const firstOfThisMonth = startOfMonth(today);
  // 3️⃣ Start of last month
  const startOfLastMonth = startOfMonth(subMonths(today, 1));
  // 4️⃣ End of last month
  const endOfLastMonth = endOfMonth(subMonths(today, 1));

  useEffect(() => {
    if (!restaurant) return;
    loadSavedGbpInfo();
  }, [restaurant]);

  useEffect(() => {
    if (accountId && locationId) {
      doGetReviews();
    }
  }, [accountId, locationId]);

  const loadSavedGbpInfo = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await getSavedGbpLocations(restaurant.brand.businessId);
    if (resp) {
      setAccountId(resp?.[0]?.accountId);
      const data = await getGbpLocations(
        restaurant.brand.businessId,
        resp?.[0]?.accountId
      );

      const locs = resp.map((r: any) => ({
        name: r.locationId,
        title: r.locationName,
      }));

      setLocations(
        data.locations.filter((d: any) =>
          locs.find((l: any) => l.name == d.name)
        ) || []
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    if (locations.length == 1) {
      setLocationId(locations[0].name);
    }
  }, [locations]);

  const connectGbpAccount = () => {
    const windowRef = window.open(
      "https://possier.com/oauth2",
      "_blank",
      "width=700,height=600"
    );

    const checkChildClosed = setInterval(() => {
      if (windowRef?.closed) {
        clearInterval(checkChildClosed);
        console.log("Child window was closed");
        // Do any cleanup or state update here
        loadSavedGbpInfo();
      }
    }, 500);
  };

  const selectedLocation: any = useMemo(() => {
    return locations.find((l) => l.name == locationId);
  }, [locationId]);

  const doGetReviews = async () => {
    if (!accountId || !locationId || !restaurant) return;

    setLoading(true);
    const data = await Promise.all([
      getGbpSummary({
        businessId: restaurant?.brand.businessId,
        locationId,
        accountId,
        startDate: firstOfThisMonth.toISOString(),
        endDate: today.toISOString(),
      }),
      getGbpSummary({
        businessId: restaurant?.brand.businessId,
        locationId,
        accountId,
        startDate: startOfLastMonth.toISOString(),
        endDate: endOfLastMonth.toISOString(),
      }),
    ]);
    setReviewSummary({
      thisMonth: data[0],
      lastMonth: data[1],
    });
    //setReviews(data?.reviews ?? []);
    setLoading(false);
  };

  const doGetFeedbacks = async (reviewRating: number, duration: string) => {
    if (!accountId || !locationId || !restaurant) return;
    setLoading(true);
    const resp = await getGbpReviews({
      businessId: restaurant?.brand.businessId,
      locationId,
      accountId,
      startDate:
        duration == "thismonth"
          ? firstOfThisMonth.toISOString()
          : startOfLastMonth.toISOString(),
      endDate:
        duration == "thismonth"
          ? today.toISOString()
          : endOfLastMonth.toISOString(),
      reviewRating,
    });
    setReviews(resp);
    setLoading(false);
  };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-xl font-semibold flex-1">
          Manage Your Google Reviews
        </h2>
      </div>
      <div className="mt-5">
        {locations.length == 0 && (
          <div className="mt-5">
            <p className="text-base font-medium">
              Connect Your Google Business Profile
            </p>
            <button
              onClick={() => connectGbpAccount()}
              className="inline-block bg-fuviiblue px-5 py-3 text-base font-medium text-white rounded-md mt-3"
              //href="https://possier.com/oauth2"
            >
              Connect Now
            </button>
          </div>
        )}

        {locations.length > 0 && (
          <div className="mt-5">
            <p className="text-base font-medium">
              Choose a Location / GBP Account to view Reviews
            </p>
            <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap gap-5">
              {locations.map((ac) => (
                <div
                  key={ac.name}
                  className="w-full sm:w-[30%] sm:max-w-[400px] p-5 border-solid border-[1px] border-[#aaa] rounded-md"
                >
                  <p className="text-sm">Location / Account Name:</p>
                  <h2 className="text-lg font-medium">{ac.title}</h2>
                  {locationId == ac.name ? (
                    <button className="w-full py-2 bg-black text-white font-medium text-base rounded-md mt-3">
                      Selected Location
                    </button>
                  ) : (
                    <button
                      onClick={() => setLocationId(ac.name)}
                      className="w-full py-2 bg-fuviiblue text-white font-medium text-base rounded-md mt-3"
                    >
                      Select this Location
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {accountId && locationId && (
          <>
            <div className="flex flex-col sm:flex-row gap-10 mt-7">
              <div className="flex-1 p-5 border-solid border-[1px] border-[#ccc] rounded-md">
                <p>This Month</p>
                <h2 className="text-lg font-medium">
                  {format(firstOfThisMonth, "MMM dd, yyyy")} &ndash;{" "}
                  {format(today, "MMM dd, yyyy")}
                </h2>
                <div className="flex flex-row">
                  <div className="flex-1">
                    <p className="mt-3">Total Reviews</p>
                    <p className="text-lg font-medium">
                      {reviewSummary.thisMonth.summary.reduce(
                        (acc, r) => acc + r._count || 0,
                        0
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="mt-3">Reviews Replied</p>
                    <p className="text-lg font-medium">
                      {reviewSummary.thisMonth.repliedCount ?? 0}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col mt-2">
                  {[5, 4, 3, 2, 1].map((key) => (
                    <div
                      key={key}
                      className="flex flex-row items-center border-solid border-b-[1px] border-b-[#ddd] py-2.5"
                    >
                      <div className="flex-1">
                        <StarRating value={key} />
                      </div>
                      <button
                        className="text-lg font-medium cursor-pointer underline"
                        onClick={() => doGetFeedbacks(key, "thismonth")}
                      >
                        {reviewSummary.thisMonth.summary.find(
                          (r) => r.reviewRating == key
                        )?._count || 0}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 p-5 border-solid border-[1px] border-[#ccc] rounded-md">
                <p>Last Month</p>
                <h2 className="text-lg font-medium">
                  {format(startOfLastMonth, "MMM dd, yyyy")} &ndash;{" "}
                  {format(endOfLastMonth, "MMM dd, yyyy")}
                </h2>
                <div className="flex flex-row">
                  <div className="flex-1">
                    <p className="mt-3">Total Reviews</p>
                    <p className="text-lg font-medium">
                      {reviewSummary.lastMonth.summary.reduce(
                        (acc, r) => acc + r._count || 0,
                        0
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="mt-3">Reviews Replied</p>
                    <p className="text-lg font-medium">
                      {reviewSummary.lastMonth.repliedCount ?? 0}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col mt-2">
                  {[5, 4, 3, 2, 1].map((key) => (
                    <div
                      key={key}
                      className="flex flex-row items-center border-solid border-b-[1px] border-b-[#ddd] py-2.5"
                    >
                      <div className="flex-1">
                        <StarRating value={key} />
                      </div>
                      <button
                        className="text-lg font-medium cursor-pointer underline"
                        onClick={() => doGetFeedbacks(key, "lastmonth")}
                      >
                        {reviewSummary.lastMonth.summary.find(
                          (r) => r.reviewRating == key
                        )?._count || 0}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {(reviewSummary?.thisMonth?.summary.length > 0 ||
              reviewSummary.lastMonth?.summary.length > 0) && (
              <div className="mt-7 flex flex-col sm:flex-row items-center gap-7">
                <div className="flex-1 flex flex-col gap-7">
                  <Pie
                    options={{
                      responsive: true,
                      plugins: {
                        legend: { position: "bottom" },
                        title: { display: true, text: "This Month" },
                      },
                    }}
                    data={{
                      labels: ["1★", "2★", "3★", "4★", "5★"],
                      datasets: [
                        {
                          label: "This Month",
                          data: [1, 2, 3, 4, 5].reduce((acc: number[], key) => {
                            acc.push(
                              reviewSummary.thisMonth.summary.find(
                                (r) => r.reviewRating == key
                              )?._count || 0
                            );
                            return acc;
                          }, []),
                          backgroundColor: [
                            "#FF6384",
                            "#FF9F40",
                            "#FFCD56",
                            "#4BC0C0",
                            "#36A2EB",
                          ],
                        },
                      ],
                    }}
                  />
                  <Pie
                    options={{
                      responsive: true,
                      plugins: {
                        legend: { position: "bottom" },
                        title: { display: true, text: "Last Month" },
                      },
                    }}
                    data={{
                      labels: ["1★", "2★", "3★", "4★", "5★"],
                      datasets: [
                        {
                          label: "Last Month",
                          data: [1, 2, 3, 4, 5].reduce((acc: number[], key) => {
                            acc.push(
                              reviewSummary.lastMonth.summary.find(
                                (r) => r.reviewRating == key
                              )?._count || 0
                            );
                            return acc;
                          }, []),
                          backgroundColor: [
                            "#FF6384",
                            "#FF9F40",
                            "#FFCD56",
                            "#4BC0C0",
                            "#36A2EB",
                          ],
                        },
                      ],
                    }}
                  />
                </div>
                <div className="w-full sm:flex-[2]">
                  <Bar
                    options={{
                      responsive: true,
                      plugins: {
                        legend: { position: "bottom" },
                        title: {
                          display: true,
                          text: "This Month vs Last Month",
                        },
                      },
                    }}
                    data={{
                      labels: ["1★", "2★", "3★", "4★", "5★"],
                      datasets: [
                        {
                          label: "This Month",
                          data: [1, 2, 3, 4, 5].reduce((acc: number[], key) => {
                            acc.push(
                              reviewSummary.thisMonth.summary.find(
                                (r) => r.reviewRating == key
                              )?._count || 0
                            );
                            return acc;
                          }, []),
                          backgroundColor: "rgba(54, 162, 235, 1)",
                        },
                        {
                          label: "Last Month",
                          data: [1, 2, 3, 4, 5].reduce((acc: number[], key) => {
                            acc.push(
                              reviewSummary.lastMonth.summary.find(
                                (r) => r.reviewRating == key
                              )?._count || 0
                            );
                            return acc;
                          }, []),
                          backgroundColor: "rgba(255, 99, 132, 1)",
                        },
                      ],
                    }}
                  />
                </div>
              </div>
            )}
          </>
        )}

        {/* {accountId && locationId && restaurant && reviews.length > 0 && (
          <>
            <h2 className="text-lg font-medium mt-5">Latest Reviews</h2>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {reviews.map((r) => (
                <GoogleReviewCard
                  key={r.reviewId}
                  accountId={accountId}
                  locationId={locationId}
                  businessId={restaurant.brand.businessId!}
                  item={r}
                  location={selectedLocation}
                />
              ))}
            </div>
          </>
        )} */}
      </div>

      <ModalWindow
        showWindow={reviews.length > 0}
        onCloseWindow={() => setReviews([])}
      >
        <div className="max-h-[400px] overflow-auto">
          <h2 className="text-lg font-medium">Customer Reviews</h2>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reviews.map((r) => (
              <GoogleReviewCard
                key={r.reviewId}
                accountId={accountId!}
                locationId={locationId!}
                businessId={restaurant!.brand.businessId!}
                item={r}
                location={selectedLocation}
              />
            ))}
          </div>
        </div>
      </ModalWindow>
      <Loading loading={loading} />
    </div>
  );
}
