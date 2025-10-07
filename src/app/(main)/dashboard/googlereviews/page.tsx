"use client";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import Loading from "../components/loading";
import { format } from "date-fns";
import StarRating from "../components/star_rating";
import GoogleReviewCard from "./review_card";
import Link from "next/link";

export default function ManageGoogleReviews() {
  const [loading, setLoading] = useState(false);
  const [gbpToken, setGbpToken] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<
    {
      name: string;
      accountName: string;
      type: string;
      verificationState: string;
    }[]
  >([]);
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

  useEffect(() => {
    setGbpToken(window.localStorage.getItem("gbpToken"));
  }, []);

  useEffect(() => {
    if (gbpToken) {
      doGetAccessToken();
    }
  }, [gbpToken]);

  useEffect(() => {
    if (accessToken) {
      doGetAccounts();
    }
  }, [accessToken]);

  useEffect(() => {
    if (!accountId) return;
    doGetLocations();
  }, [accountId]);

  useEffect(() => {
    if (accountId && locationId) {
      doGetReviews();
    }
  }, [accountId, locationId]);

  const doGetAccessToken = async () => {
    if (!gbpToken) return;

    setLoading(true);
    const { data } = await axios.post("https://api.fuvii.com/gbp/post/token", {
      token: gbpToken,
    });
    if (data) {
      setAccessToken(data);
    }
    setLoading(false);
  };

  const selectedLocation: any = useMemo(() => {
    return locations.find((l) => l.name == locationId);
  }, [locationId]);

  const doGetAccounts = async () => {
    setLoading(true);
    const { data } = await axios.get(
      "https://mybusinessaccountmanagement.googleapis.com/v1/accounts",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (data?.accounts) {
      setAccounts(data.accounts);
      if (data.accounts.length == 1) {
        setAccountId(data.accounts[0].name);
      }
    }
    setLoading(false);
  };

  const doGetLocations = async () => {
    setLoading(true);
    const { data } = await axios.get(
      `https://mybusinessbusinessinformation.googleapis.com/v1/${accountId}/locations?readMask=name,title,storeCode,metadata,storefrontAddress,websiteUri`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (data?.locations) {
      setLocations(data.locations);
    }
    setLoading(false);
  };

  const doGetReviews = async () => {
    if (!accountId || !locationId) return;

    setLoading(true);
    const { data } = await axios.get(
      `https://mybusiness.googleapis.com/v4/${accountId}/${locationId}/reviews`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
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
        {accounts.length == 0 && (
          <div className="mt-5">
            <p className="text-base font-medium">
              Connect Your Google Business Profile
            </p>
            <Link
              className="inline-block bg-fuviiblue px-5 py-3 text-base font-medium text-white rounded-md mt-3"
              href="https://possier.com/oauth2"
            >
              Connect Now
            </Link>
          </div>
        )}
        {accounts.length > 1 && (
          <div className="mt-5">
            <p className="text-base font-medium">Choose an Account to Manage</p>
            <div className="mt-5 flex flex-row flex-wrap gap-5">
              {accounts.map((ac) => (
                <div
                  key={ac.accountName}
                  className="w-[30%] max-w-[400px] p-5 border-solid border-[1px] border-[#aaa] rounded-md"
                >
                  <p className="text-sm">Account Name:</p>
                  <h2 className="text-lg font-medium">{ac.accountName}</h2>
                  <p className="text-xs font-medium mt-1">
                    {ac.verificationState}
                  </p>
                  {accountId == ac.name ? (
                    <button className="w-full py-2 bg-black text-white font-medium text-base rounded-md mt-3">
                      Selected Account
                    </button>
                  ) : (
                    <button
                      onClick={() => setAccountId(ac.name)}
                      className="w-full py-2 bg-fuviiblue text-white font-medium text-base rounded-md mt-3"
                    >
                      Select this Account
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {locations.length > 0 && (
          <div className="mt-5">
            <p className="text-base font-medium">
              Choose a Location / GBP Account to Create GBP Post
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

        {reviews.length > 0 && (
          <>
            <h2 className="text-lg font-medium mt-5">Latest Reviews</h2>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {reviews.map((r) => (
                <GoogleReviewCard
                  key={r.reviewId}
                  item={r}
                  accessToken={accessToken}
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
