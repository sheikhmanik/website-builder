"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Loading from "../components/loading";
import axios from "axios";
import { toast } from "react-toastify";
import { Plus, SquarePen, X } from "lucide-react";
import { format } from "date-fns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import GBP_PostItem from "./gbp_post_item";
import { useRestaurant } from "@/context/restaurant_context";
import { createGbpPost, getGbpLocations, getSavedGbpLocations } from "@/api";

export default function ConnectGBP() {
  const [loading, setLoading] = useState(false);
  const [accountId, setAccountId] = useState<string | null>(null);
  const [accountName, setAccountName] = useState<string | null>(null);
  const [locations, setLocations] = useState<
    {
      name: string;
      title: string;
    }[]
  >([]);
  const [locationId, setLocationId] = useState<string | null>(null);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant) return;
    loadSavedGbpInfo();
  }, [restaurant]);

  const selectedLocation: any = useMemo(() => {
    return locations.find((l) => l.name == locationId);
  }, [locationId]);

  //   useEffect(() => {
  //     if (!selectedLocation) return;
  //     doAnalyzeLocation();
  //   }, [selectedLocation]);

  const loadSavedGbpInfo = async () => {
    if (!restaurant) return;
    setLoading(true);
    const resp = await getSavedGbpLocations(restaurant.brand.businessId);
    if (resp) {
      setAccountId(resp?.[0]?.accountId);
      setAccountName(resp?.[0]?.accountName);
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
      // Load existing posts
      //   loadGooglePosts();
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

  //   const doAnalyzeLocation = async () => {
  //     if (!selectedLocation) return;
  //     setLoading(true);
  //     const { data } = await axios.get(
  //       `https://aiagent.fuvii.com/getplacedetails?place_id=${selectedLocation.metadata.placeId}`
  //     );
  //     setPlacesJson(data);
  //     setLoading(false);
  //   };

  // const doGetLocations = async () => {
  //   setLoading(true);
  //   const { data } = await axios.get(
  //     `https://mybusinessbusinessinformation.googleapis.com/v1/${accountId}/locations?readMask=name,title,storeCode,metadata,phoneNumbers,categories,storefrontAddress,websiteUri,serviceItems,regularHours,latlng,profile`,
  //     {
  //       headers: {
  //         Authorization: `Bearer ${accessToken}`,
  //       },
  //     }
  //   );

  //   if (data?.locations) {
  //     setLocations(data.locations);
  //   }
  //   setLoading(false);
  // };

  // const doGetLocationKeywords = async () => {
  //   const { data } = await axios.get(
  //     `https://businessprofileperformance.googleapis.com/v1/${locationId}/searchkeywords/impressions/monthly?monthly_range.start_month.year=${new Date().getFullYear()}&monthly_range.start_month.month=1&monthly_range.end_month.year=${new Date().getFullYear()}&monthly_range.end_month.month=12`,
  //     {
  //       headers: {
  //         Authorization: `Bearer ${accessToken}`,
  //       },
  //     }
  //   );

  //   setLoctionKeywords(data?.searchKeywordsCounts || []);
  // };

  // const doGetLocationPlacesAction = async () => {
  //   const { data } = await axios.get(
  //     `https://mybusinessplaceactions.googleapis.com/v1/${locationId}/placeActionLinks`,
  //     {
  //       headers: {
  //         Authorization: `Bearer ${accessToken}`,
  //       },
  //     }
  //   );

  //   setPlacesActionLinks(data?.placeActionLinks || []);

  //   const resp = await axios.get(
  //     `https://mybusinessbusinessinformation.googleapis.com/v1/${locationId}/attributes`,
  //     {
  //       headers: {
  //         Authorization: `Bearer ${accessToken}`,
  //       },
  //     }
  //   );
  //   setServices(resp?.data?.attributes);

  //   // const resp1 = await axios.get(
  //   //   `https://mybusiness.googleapis.com/v4/${accountId}/${locationId}/foodMenus`,
  //   //   {
  //   //     headers: {
  //   //       Authorization: `Bearer ${accessToken}`,
  //   //     },
  //   //   }
  //   // );
  // };

  // const doGetAccounts = async () => {
  //   setLoading(true);
  //   const { data } = await axios.get(
  //     "https://mybusinessaccountmanagement.googleapis.com/v1/accounts",
  //     {
  //       headers: {
  //         Authorization: `Bearer ${accessToken}`,
  //       },
  //     }
  //   );

  //   if (data?.accounts) {
  //     setAccounts(data.accounts);
  //     if (data.accounts.length == 1) {
  //       setAccountId(data.accounts[0].name);
  //     }
  //   }
  //   setLoading(false);
  // };

  //   const doCreatePost = async () => {
  //     // if (postContent.length < 80) {
  //     //   toast.error("Post content should contain atleast 80 characters.");
  //     //   return;
  //     // }
  //     if (!restaurant || !accountId || !locationId) return;

  //     const resp = confirm(
  //       "Do you want send this post to your Google Business Profile now?"
  //     );

  //     if (!resp || !gbpContent) return;

  //     setLoading(true);
  //     const data = await createGbpPost({
  //       businessId: restaurant?.brand.businessId,
  //       accountId,
  //       locationId,
  //       summary: gbpContent.summary,
  //       topicType:
  //         postType == "update"
  //           ? "STANDARD"
  //           : postType == "events"
  //           ? "EVENT"
  //           : "OFFER",
  //       callToAction: {
  //         actionType: "LEARN_MORE",
  //         url: "https://fuvii.com",
  //       },
  //     });

  //     if (data?.name) {
  //       await axios.post("https://api.fuvii.com/gbp/post/create", {
  //         businessId: restaurant?.brand.businessId,
  //         postType:
  //           postType == "update"
  //             ? "update"
  //             : postType == "events"
  //             ? "event"
  //             : "offer",
  //         postContent: gbpContent.summary,
  //         accountId,
  //         accountName,
  //         locationId,
  //         locationName: locations.find((l) => l.name == locationId)?.title,
  //         accessToken: "",
  //         postId: data.name,
  //         status: "posted",
  //         postTime: new Date().toISOString(),
  //       });
  //     }

  //     //console.log(data);
  //     setLoading(false);
  //     setPostContent("");
  //     setGbpContent(null);
  //     setPostType(null);
  //     toast.success("Post successfully created");
  //     loadGooglePosts();
  //   };

  //   const doCreateSchedulePost = async () => {
  //     // if (postContent.length < 80) {
  //     //   toast.error("Post content should contain atleast 80 characters.");
  //     //   return;
  //     // }
  //     if (!restaurant || !accountId || !locationId || drafts.length == 0) return;

  //     const resp = confirm(
  //       "Do you want schedule all these posts to your Google Business Profile?"
  //     );

  //     if (!resp || !gbpContent) return;

  //     setLoading(true);
  //     for (let i = 0; i < drafts.length; i++) {
  //       const postItem = drafts[i];
  //       const data = await createGbpPost({
  //         businessId: restaurant?.brand.businessId,
  //         accountId,
  //         locationId,
  //         summary: postItem.summary,
  //         topicType:
  //           postType == "update"
  //             ? "STANDARD"
  //             : postType == "events"
  //             ? "EVENT"
  //             : "OFFER",
  //         callToAction: {
  //           actionType: "LEARN_MORE",
  //           url: "https://fuvii.com",
  //         },
  //       });

  //       if (data?.name) {
  //         await axios.post("https://api.fuvii.com/gbp/post/create", {
  //           businessId: restaurant?.brand.businessId,
  //           postType:
  //             postType == "update"
  //               ? "update"
  //               : postType == "events"
  //               ? "event"
  //               : "offer",
  //           postContent: postItem.summary,
  //           accountId,
  //           accountName,
  //           locationId,
  //           locationName: locations.find((l) => l.name == locationId)?.title,
  //           accessToken: "",
  //           postId: data.name,
  //           status: "posted",
  //           postTime: new Date(
  //             postItem.postDate + postItem.postTime * 1000
  //           ).toISOString(),
  //         });
  //       }
  //     }

  //     //console.log(data);
  //     setLoading(false);
  //     setPostContent("");
  //     setGbpContent(null);
  //     setPostType(null);
  //     toast.success("Post successfully created");
  //     loadGooglePosts();
  //   };

  // const doUpdateProfile = async () => {
  //   if (description.length < 80) {
  //     toast.error("Description should contain atleast 80 characters.");
  //     return;
  //   }

  //   const { data } = await axios.patch(
  //     `https://mybusinessbusinessinformation.googleapis.com/v1/${locationId}?updateMask=profile.description`,
  //     {
  //       profile: {
  //         description,
  //       },
  //     },
  //     {
  //       headers: {
  //         Authorization: `Bearer ${accessToken}`,
  //         "Content-Type": "application/json",
  //       },
  //     }
  //   );

  //   //console.log(data);
  //   setDescription("");
  //   toast.success("Post successfully created");
  // };

  //   function addingNewTopic() {
  //     if (newTopic && newTopic.trim() !== "" && placesJson?.place_id) {
  //       //setItems((prev) => [...prev, newTopic as Item]);
  //       setPlacesJson({
  //         place_id: placesJson.place_id,
  //         extracted_data: placesJson.extracted_data,
  //         place_info: placesJson.place_info,
  //         llm_info: {
  //           ...placesJson.llm_info,
  //           dishes_list: [...placesJson.llm_info.dishes_list, newTopic],
  //         },
  //       });
  //       setSelectedItem(newTopic);
  //       setNewTopic(null);
  //       setIsAddingNewTopic(false);
  //     }
  //   }

  //   const doSchedulePost = async () => {
  //     if (!selectedTime) {
  //       toast.error("Please select a time");
  //       return;
  //     }
  //     if (!gbpContent?.summary) {
  //       //toast.error("Please select a time");
  //       return;
  //     }

  //     let postTime = new Date();
  //     if (selectedDayForMiniSchedule == "Today") {
  //       postTime = new Date(
  //         new Date().setHours(0, 0, 0, 0) + selectedTime * 60 * 1000
  //       );
  //     } else if (selectedDayForMiniSchedule == "Tomorrow") {
  //       postTime = new Date(
  //         new Date().setHours(0, 0, 0, 0) +
  //           24 * 60 * 60 * 1000 +
  //           selectedTime * 60 * 1000
  //       );
  //     } else if (selectedDayForQuickPost) {
  //       postTime = new Date(
  //         selectedDayForQuickPost.setHours(0, 0, 0, 0) + selectedTime * 60 * 1000
  //       );
  //     }

  //     await axios.post("https://api.fuvii.com/gbp/post/create", {
  //       businessId: restaurant?.brand.businessId,
  //       postType:
  //         postType == "update"
  //           ? "update"
  //           : postType == "events"
  //           ? "event"
  //           : "offer",
  //       postContent: gbpContent.summary,
  //       accountId,
  //       accountName,
  //       locationId,
  //       locationName: locations.find((l) => l.name == locationId)?.title,
  //       accessToken: "",
  //       status: "pending",
  //       postTime,
  //     });

  //     setLoading(false);
  //     setSelectedDayForMiniSchedule("Today");
  //     setSelectedDayForQuickPost(null);
  //     setSelectedTime(null);
  //     setPostContent("");
  //     setGbpContent(null);
  //     setPostType(null);
  //     toast.success("Post successfully created");
  //     loadGooglePosts();
  //   };

  //   const doDeletePost = async (postId: string, gbpId: string) => {
  //     //accounts/113988509418825695215/locations/14462480253438467301/localPosts/577296156404908990
  //     // await axios.delete(`https://mybusiness.googleapis.com/v4/${gbpId}`, {
  //     //   headers: {
  //     //     Authorization: `Bearer ${accessToken}`,
  //     //   },
  //     // });

  //     toast.success("Post successfully deleted");
  //   };

  //   const doCreatePostDrafts = async () => {
  //     setLoading(true);
  //     const payload = {
  //       data: {
  //         client_name: "Haven Sampoorna",
  //         city: "Chenani",
  //         neighborhood: "Anna Nagar",
  //         cuisine_type: "",
  //         menu_items: placesJson?.llm_info.dishes_list,
  //         cta_url: "https://havensampoorna.in",
  //       },
  //       highlight_dish: "",
  //       frequency: postSchedule == "week" ? "weekly" : "monthly",
  //       options: {
  //         num_days: numberOfPosts, // how many days per week to post
  //         posts_per_day: 1, // number of posts on each selected day
  //         //selected_days: Array.from({ length: numberOfPosts }, (_, i) => i), // Mon=0, Tue=1... (so Mon & Thu in this case)
  //         start_date: format(startDate, "yyyy-MM-dd"),
  //         end_date: format(endDate, "yyyy-MM-dd"),
  //         post_time: "11:00",
  //       },
  //     };

  //     const { data } = await axios.post(
  //       `https://aiagent.fuvii.com/gbp/schedule/drafts`,
  //       payload
  //     );

  //     if (data?.drafts && data?.drafts?.length > 0) {
  //       const posts: {
  //         summary: string;
  //         highlight_dish: string;
  //         menu_items: string[];
  //         availDates: number[];
  //         postDate: number;
  //         postTime: number;
  //       }[] = [];

  //       // Assign date for posts
  //       // By default schedule from tomorrow
  //       let startDateTime = startDate.getTime() + 24 * 60 * 60 * 1000;
  //       let endDateTime = endDate.getTime();

  //       const postDates: number[] = [];
  //       while (startDateTime <= endDateTime) {
  //         postDates.push(startDateTime);
  //         startDateTime += 24 * 60 * 60 * 1000;
  //       }

  //       data.drafts.forEach((p: any, idx: number) => {
  //         posts.push({
  //           summary: p.content.summary,
  //           highlight_dish: p.content.highlight_dish,
  //           menu_items: placesJson?.llm_info.dishes_list || [],
  //           availDates: postDates,
  //           postDate: postDates[idx],
  //           postTime: 11 * 60,
  //         });
  //       });

  //       // let weekIdx = 0,
  //       //   dayCount = 0;
  //       // while (startDateTime <= endDateTime) {
  //       //   if (!postDates[weekIdx]) {
  //       //     postDates.push([]);
  //       //   }

  //       //   if (dayCount < 7) {
  //       //     postDates[weekIdx].push(startDateTime);
  //       //     dayCount++;
  //       //   }

  //       //   if (dayCount == 7) {
  //       //     dayCount = 0;
  //       //     weekIdx++;
  //       //   }
  //       //   startDateTime += 24 * 60 * 60 * 1000;
  //       // }

  //       // let postIdx = 0;
  //       // postDates.forEach((dates) => {
  //       //   for (let i = 0; i < numberOfPosts; i++) {
  //       //     posts[postIdx].availDates = dates;
  //       //     posts[postIdx].postDate = dates[i];
  //       //     postIdx++;
  //       //   }
  //       // });
  //       /// Show created posts
  //       setDrafts(posts);
  //     }
  //     setLoading(false);
  //   };

  return (
    <div>
      <h3 className="text-xl font-semibold">Manage Google Business Profile</h3>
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
        <>
          {locations.length > 0 && (
            <div className="mt-5">
              <p className="text-base font-medium">
                Choose a Location / GBP Account to Connect to Your Account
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
                        onClick={() => {
                          setLocationId(ac.name);
                          toast.success("GBP account connected");
                        }}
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
        </>
      )}

      <Loading loading={loading} />
    </div>
  );
}
