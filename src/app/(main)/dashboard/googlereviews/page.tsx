"use client";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import Loading from "../components/loading";
import { format } from "date-fns";
import StarRating from "../components/star_rating";
import GoogleReviewCard from "./review_card";
import Link from "next/link";
import { getGbpLocations, getGbpReviews, getSavedGbpLocations } from "@/api";
import { useRestaurant } from "@/context/restaurant_context";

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
    // const { data } = await axios.get(
    //   `https://mybusiness.googleapis.com/v4/${accountId}/${locationId}/reviews`,
    //   {
    //     headers: {
    //       Authorization: `Bearer ${accessToken}`,
    //     },
    //   }
    // );
    const data = await getGbpReviews({
      businessId: restaurant?.brand.businessId,
      locationId,
      accountId,
    });
    setReviews(data?.reviews ?? []);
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
            <div className="mt-5 flex flex-row flex-wrap gap-5">
              {locations.map((ac) => (
                <div
                  key={ac.name}
                  className="w-[30%] max-w-[400px] p-5 border-solid border-[1px] border-[#aaa] rounded-md"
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

        {accountId && locationId && restaurant && reviews.length > 0 && (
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
        )}
      </div>
      <Loading loading={loading} />
    </div>
  );
}
