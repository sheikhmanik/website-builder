"use client";

import { useEffect, useState } from "react";
import { useRestaurant } from "../context/restaurant_context";
import Loading from "../components/loading";
import axios from "axios";
import Link from "next/link";

export default function AdminCrm() {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<any>([]);
  const [activeItem, setActiveItem] = useState<any>(null);
  const [viewFeatures, setViewFeatures] = useState(false);
  const [viewReviews, setViewReviews] = useState(false);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant) return;
    loadCrmData();
  }, [restaurant]);

  const loadCrmData = async () => {
    setLoading(true);
    const { data } = await axios.post(
      "http://localhost:9600/admin/crm/list",
      {}
    );
    setItems(data);
    setLoading(false);
  };

  return (
    <div>
      <h3 className="text-xl font-semibold">Admin Restaurant CRM</h3>
      <div className="flex flex-col sm:flex-row gap-5 mt-5">
        <table cellPadding={0} cellSpacing={0} className="w-full data-table">
          <thead>
            <tr>
              <th>Sno</th>
              <th>Restautant</th>
              <th>Location</th>
              <th>City</th>
              <th>Ratings</th>
              <th>Reviews Count</th>
              <th>Store Status</th>
              <th>CRM Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          {items.length == 0 && (
            <tbody>
              <tr>
                <td colSpan={9}>
                  <p className="text-lg">No items found at this moment</p>
                </td>
              </tr>
            </tbody>
          )}
          {items.map((item: any, idx: number) => (
            <tbody key={item.id}>
              <tr>
                <td>{idx + 1}</td>
                <td>{item.title}</td>
                <td>{item.location}</td>
                <td>{item.city}</td>
                <td>{item.ratings}</td>
                <td>{item.reviewCount}</td>
                <td>{item.storeStatus}</td>
                <td>{item.crmStatus}</td>
                <td>
                  <button
                    onClick={() => setActiveItem(item)}
                    className="text-xs text-fuviiblue underline"
                  >
                    View / Update
                  </button>
                </td>
              </tr>
              {activeItem?.id == item.id && (
                <tr>
                  <td colSpan={9}>
                    <div className="flex flex-row gap-5">
                      <div className="flex-1">
                        <p className="text-sm">
                          <strong>Address:</strong>
                          <br />
                          {item.address}
                        </p>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">
                          <strong>Store Contact:</strong>
                          <br />
                          {item.phone}
                        </p>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">
                          <strong>Website:</strong>
                          <br />
                          {item.website && (
                            <Link
                              className="underline"
                              target="_blank"
                              href={
                                (item.website.indexOf("https")
                                  ? "https://"
                                  : "") + item.website
                              }
                            >
                              {item.website}
                            </Link>
                          )}
                        </p>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">
                          <strong>Store Status:</strong>
                          <br />
                          {item.storeStatus}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-row gap-5 mt-3">
                      <div className="flex-1">
                        <p>
                          <strong>CRM Contacts</strong>
                        </p>
                        <div>
                          <p className="text-sm border-solid border-b-[1px] border-b-[#ccc] py-1.5">
                            <strong>Admin</strong>
                            <br />
                            Prabhu{" "}
                            <button className="text-xs text-black/50 underline inline-block ml-1.5">
                              Edit
                            </button>{" "}
                            |{" "}
                            <button className="text-xs text-black/50 underline">
                              Remove
                            </button>
                            <br />
                            +91 9941542722
                            <br />
                            prabhakar@possier.com
                          </p>
                        </div>
                        <button className="text-sm underline text-fuviiblue mt-2">
                          Add New CRM Contact
                        </button>
                      </div>
                      <div className="flex-1">
                        <p>
                          <strong>Communications</strong>
                        </p>
                        <div>
                          <p className="text-sm py-1.5">
                            <strong>Phone Call</strong>
                            <br />
                            To: Prabhu (Admin)
                            <br />
                            on 21-10-2025 06:35pm
                          </p>
                        </div>
                        <button className="text-xs underline text-fuviiblue mt-2">
                          View all communications
                        </button>
                      </div>
                      <div className="flex-1">
                        <p>
                          <strong>Current Status</strong>
                        </p>
                        <div>
                          <p className="text-sm py-1.5">
                            <strong>{item.crmStatus.toUpperCase()}</strong>
                            <button className="text-xs underline text-fuviiblue inline-block ml-2">
                              Change Status
                            </button>
                            <br />
                            Updated on 21-10-2025 06:35pm
                          </p>
                        </div>
                        <button className="text-xs underline text-fuviiblue">
                          View all updates
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-row gap-5 mt-3">
                      <div className="flex-1">
                        <p>
                          <strong>Email Sent</strong>
                          <br />
                          No
                        </p>
                      </div>
                      <div className="flex-1">
                        <p>
                          <strong>SMS Sent</strong>
                          <br />
                          No
                        </p>
                      </div>
                      <div className="flex-1">
                        <p>
                          <strong>Whatsapp Sent</strong>
                          <br />
                          No
                        </p>
                      </div>
                      <div className="flex-1">
                        <p>
                          <strong>Letter Sent</strong>
                          <br />
                          No
                        </p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm">
                        <strong>Maps Link:</strong>
                        <br />
                        <Link
                          target="_blank"
                          href={item.mapLink}
                          className="text-xs underline"
                        >
                          {item.mapLink.substr(0, 100)}...
                        </Link>
                      </p>
                    </div>
                    <div className="mt-3 flex flex-row gap-7">
                      <div className="flex-1">
                        <p className="text-sm">
                          <strong>Facilities / Features:</strong>
                        </p>
                        <button
                          onClick={() => setViewFeatures((prev) => !prev)}
                          className="text-sm text-fuviiblue underline"
                        >
                          {viewFeatures ? "Hide Details" : "View Details"}
                        </button>
                        {viewFeatures && (
                          <div className="flex flex-col">
                            {item.restaurantAbout.map(
                              (ab: any, ab_idx: number) => (
                                <p
                                  key={ab_idx}
                                  className="text-sm border-solid border-b-[1px] border-b-[#ccc] py-1.5"
                                >
                                  {ab}
                                </p>
                              )
                            )}
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">
                          <strong>Customer Reviews:</strong>
                        </p>
                        <button
                          onClick={() => setViewReviews((prev) => !prev)}
                          className="text-sm text-fuviiblue underline"
                        >
                          {viewReviews ? "Hide Details" : "View Details"}
                        </button>
                        {viewReviews && (
                          <div className="flex flex-col">
                            {item.customerReviews.map(
                              (ab: any, ab_idx: number) => (
                                <p
                                  key={ab_idx}
                                  className="text-sm border-solid border-b-[1px] border-b-[#ccc] py-1.5"
                                >
                                  <strong>{ab.username}</strong>
                                  <br />
                                  {ab.description}
                                </p>
                              )
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          ))}
        </table>
      </div>
      <Loading loading={loading} />
    </div>
  );
}
