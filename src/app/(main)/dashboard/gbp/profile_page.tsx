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

export default function GoogleProfilePage() {
  const params = useSearchParams();
  const [refreshToken, setRefreshToken] = useState(params.get("refresh_token"));
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [tokenFound, setTokenFound] = useState(false);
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
  const [posts, setPosts] = useState<
    {
      id: string;
      postType: string;
      postContent: string;
      accountName: string;
      accountId: string;
      locationName: string;
      locationId: string;
      accessToken?: string;
      postId?: string;
      status: string;
      postTime?: string;
      createdAt: string;
    }[]
  >([]);
  const [postContent, setPostContent] = useState("");
  const [description, setDescription] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<
    Array<{ description: string; place_id: string }>
  >([]);
  const [place, setPlace] = useState<{
    description: string;
    place_id: string;
  } | null>(null);
  const [placesJson, setPlacesJson] = useState<{
    place_id: string;
    place_info: any;
    llm_info: {
      locality: string[];
      dishes_list: string[];
    };
    extracted_data: {
      user_reviews_summary: string[];
      most_relevant_descriptions: string[];
    };
  } | null>(null);
  const [postTime, setPostTime] = useState<"now" | "schedule">("now");
  const [postSchedule, setPostSchedule] = useState<"week" | "month">("week");
  const [postType, setPostType] = useState<
    "update" | "offers" | "events" | null
  >(null);
  const [numberOfPosts, setNumberOfPosts] = useState<number>(2);
  const [selectedItem, setSelectedItem] = useState("");
  const [isChoosingItem, setIsChoosingItem] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isAddingNewTopic, setIsAddingNewTopic] = useState(false);
  const [newTopic, setNewTopic] = useState<string | null>(null);
  const [schedule, setSchedule] = useState(false);
  const [gbpContent, setGbpContent] = useState<{
    summary: string;
    highlight_dish: string;
  } | null>(null);
  const [selectedDayForMiniSchedule, setSelectedDayForMiniSchedule] = useState<
    "Today" | "Tomorrow" | null
  >("Today");
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [selectedDayForQuickPost, setSelectedDayForQuickPost] =
    useState<Date | null>(null);
  const [selectedTimeForQuickPost, setSelectedTimeForQuickPost] = useState<
    string | null
  >(null);
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  // Scheduled drafts
  const [drafts, setDrafts] = useState<
    {
      summary: string;
      highlight_dish: string;
      menu_items: string[];
      availDates: number[];
      postDate: number;
      postTime: number;
    }[]
  >([]);
  const [locationKeywords, setLoctionKeywords] = useState<
    {
      searchKeyword: string;
      insightsValue: {
        value: string;
      };
    }[]
  >([]);
  const [placesActionLinks, setPlacesActionLinks] = useState<
    {
      name: string;
      providerType: string;
      uri: string;
      placeActionType: string;
    }[]
  >([]);
  const [services, setServices] = useState<
    {
      name: string;
      valueType: "BOOL" | "URL";
      values: any;
      uriValues: {
        uri: string;
      }[];
    }[]
  >([]);
  // const hourlyTimes = Array.from({ length: 24 }, (_, i) => {
  //   const hour = i % 12 === 0 ? 12 : i % 12;
  //   const period = i < 12 ? "AM" : "PM";
  //   return `${hour}:00 ${period}`;
  // });

  const hourlyTimes = Array.from({ length: 24 * 4 }, (_, i) => {
    const hour24 = Math.floor(i / 4); // 0–23
    const minutes = (i % 4) * 15; // 0, 15, 30, 45
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    const period = hour24 < 12 ? "AM" : "PM";
    return {
      value: hour24 * 60 + minutes,
      text: `${hour12}:${minutes.toString().padStart(2, "0")} ${period}`,
    };
  });

  useEffect(() => {
    if (!refreshToken) {
      setRefreshToken(window.localStorage.getItem("gbpToken"));
    }
  }, []);

  useEffect(() => {
    if (refreshToken) {
      // Update in local storage
      window.localStorage.setItem("gbpToken", refreshToken);
      getAccessToken();
    }
  }, [refreshToken]);

  useEffect(() => {
    if (refreshToken && accessToken) {
      setTokenFound(true);
    }
  }, [accessToken, refreshToken]);

  useEffect(() => {
    if (tokenFound) {
      loadGooglePosts();
      doGetAccounts();
    }
  }, [tokenFound]);

  useEffect(() => {
    const interval = setInterval(() => {
      loadGooglePosts();
    }, 10000);

    return () => {
      clearInterval(interval);
    };
  }, [tokenFound]);

  useEffect(() => {
    if (!accountId) return;
    doGetLocations();
  }, [accountId]);

  useEffect(() => {
    if (locationId && accountId) {
      doGetLocationKeywords();
      doGetLocationPlacesAction();
    }
  }, [locationId, accountId]);

  useEffect(() => {
    // Search via API with debounce
    const delayDebounceFn = setTimeout(() => {
      if (query.length > 2) {
        doAutoComplete(query);
      } else {
        doAutoComplete(null);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  useEffect(() => {
    if (!postType) return;
    doCreateGBP_Post();
  }, [postType]);

  const selectedLocation: any = useMemo(() => {
    return locations.find((l) => l.name == locationId);
  }, [locationId]);

  const hours = useMemo(() => {
    return selectedLocation?.regularHours?.periods?.reduce(
      (acc: any, item: any) => {
        if (!acc[item.openDay]) {
          acc[item.openDay] = [];
        }
        acc[item.openDay].push(
          `${item.openTime.hours}:${item.openTime.minutes ?? "00"}`
        );
        acc[item.openDay].push(
          `${item.closeTime.hours}:${item.closeTime.minutes ?? "00"}`
        );
        return acc;
      },
      {}
    );
  }, [selectedLocation]);

  const { startDate, endDate } = useMemo(() => {
    let startDate = new Date();
    let endDate = new Date();
    if (postSchedule == "week") {
      endDate = new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000);
    }
    if (postSchedule == "month") {
      endDate = new Date(startDate.getTime() + 28 * 24 * 60 * 60 * 1000);
    }

    return { startDate, endDate };
  }, [postSchedule]);

  // const doGetLocationInfoV4 = async () => {
  //   const { data } = await axios.get(
  //     `https://mybusiness.googleapis.com/v4/${accountId}/${locationId}`,
  //     {
  //       headers: {
  //         Authorization: `Bearer ${accessToken}`,
  //       },
  //     }
  //   );
  // };

  const getAccessToken = async () => {
    setLoading(true);
    const { data } = await axios.post("https://api.fuvii.com/gbp/post/token", {
      token: refreshToken,
    });
    if (data) {
      setAccessToken(data);
    }
    setLoading(false);
  };

  const loadGooglePosts = async () => {
    const { data } = await axios.post(
      "https://api.fuvii.com/gbp/post/list",
      {}
    );

    setPosts(data);
  };

  const doCreateGBP_Post = async () => {
    setLoading(true);
    try {
      const { data } = await axios.post(
        `https://aiagent.fuvii.com/gbp/post/create`,
        {
          post_type:
            postType == "update"
              ? "update"
              : postType == "events"
              ? "event"
              : "offer",
          json_data: placesJson,
          highlight_dish: selectedItem,
        }
      );

      if (data?.summary || data?.text) {
        setGbpContent({
          summary: data.summary || data.text,
          highlight_dish: data.highlight_dish,
        });
        setSelectedItem(data.highlight_dish);
      }
    } catch (error) {
      console.error("Error fetching autocomplete results:", error);
    }

    setLoading(false);
  };

  const doAutoComplete = async (input: string | null) => {
    if (!input) {
      setResults([]);
      return;
    }

    try {
      const { data } = await axios.get(
        `https://aiagent.fuvii.com/autocomplete?input_text=${input}`,
        {
          headers: { "ngrok-skip-browser-warning": "1" },
        }
      );
      if (data) {
        setResults(data);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.error("Error fetching autocomplete results:", error);
    }
  };

  const doAnalyzeLocation = async () => {
    if (!place) return;
    setLoading(true);
    const { data } = await axios.get(
      `https://aiagent.fuvii.com/getplacedetails?place_id=${place.place_id}`
    );
    setPlacesJson(data);
    setLoading(false);

    // Get GBP connected accounts
    doGetAccounts();
  };

  const doGetLocations = async () => {
    setLoading(true);
    const { data } = await axios.get(
      `https://mybusinessbusinessinformation.googleapis.com/v1/${accountId}/locations?readMask=name,title,storeCode,metadata,phoneNumbers,categories,storefrontAddress,websiteUri,serviceItems,regularHours,latlng,profile`,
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

  const doGetLocationKeywords = async () => {
    const { data } = await axios.get(
      `https://businessprofileperformance.googleapis.com/v1/${locationId}/searchkeywords/impressions/monthly?monthly_range.start_month.year=${new Date().getFullYear()}&monthly_range.start_month.month=1&monthly_range.end_month.year=${new Date().getFullYear()}&monthly_range.end_month.month=12`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    setLoctionKeywords(data?.searchKeywordsCounts || []);
  };

  const doGetLocationPlacesAction = async () => {
    const { data } = await axios.get(
      `https://mybusinessplaceactions.googleapis.com/v1/${locationId}/placeActionLinks`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    setPlacesActionLinks(data?.placeActionLinks || []);

    const resp = await axios.get(
      `https://mybusinessbusinessinformation.googleapis.com/v1/${locationId}/attributes`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    setServices(resp?.data?.attributes);

    // const resp1 = await axios.get(
    //   `https://mybusiness.googleapis.com/v4/${accountId}/${locationId}/foodMenus`,
    //   {
    //     headers: {
    //       Authorization: `Bearer ${accessToken}`,
    //     },
    //   }
    // );
  };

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

  const doCreatePost = async () => {
    // if (postContent.length < 80) {
    //   toast.error("Post content should contain atleast 80 characters.");
    //   return;
    // }

    const resp = confirm(
      "Do you want send this post to your Google Business Profile now?"
    );

    if (!resp || !gbpContent) return;

    setLoading(true);
    const { data } = await axios.post(
      `https://mybusiness.googleapis.com/v4/${accountId}/${locationId}/localPosts`,
      {
        summary: gbpContent.summary,
        topicType:
          postType == "update"
            ? "STANDARD"
            : postType == "events"
            ? "EVENT"
            : "OFFER",
        /*STANDARD → general announcement / news
        EVENT → event post
        OFFER → promotion or discount
        PRODUCT → product-specific post*/
        callToAction: {
          actionType: "LEARN_MORE",
          url: "https://fuvii.com",
        },
        languageCode: "en-US",
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (data?.name) {
      await axios.post("https://api.fuvii.com/gbp/post/create", {
        postType:
          postType == "update"
            ? "update"
            : postType == "events"
            ? "event"
            : "offer",
        postContent: gbpContent.summary,
        accountId,
        accountName: accounts.find((a) => a.name == accountId)?.accountName,
        locationId,
        locationName: locations.find((l) => l.name == locationId)?.title,
        accessToken: refreshToken,
        postId: data.name,
        status: "posted",
        postTime: new Date().toISOString(),
      });
    }

    //console.log(data);
    setLoading(false);
    setPostContent("");
    setGbpContent(null);
    setPostType(null);
    toast.success("Post successfully created");
    loadGooglePosts();
  };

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

  function addingNewTopic() {
    if (newTopic && newTopic.trim() !== "" && placesJson?.place_id) {
      //setItems((prev) => [...prev, newTopic as Item]);
      setPlacesJson({
        place_id: placesJson.place_id,
        extracted_data: placesJson.extracted_data,
        place_info: placesJson.place_info,
        llm_info: {
          ...placesJson.llm_info,
          dishes_list: [...placesJson.llm_info.dishes_list, newTopic],
        },
      });
      setSelectedItem(newTopic);
      setNewTopic(null);
      setIsAddingNewTopic(false);
    }
  }

  const doSchedulePost = async () => {
    if (!selectedTime) {
      toast.error("Please select a time");
      return;
    }
    if (!gbpContent?.summary) {
      //toast.error("Please select a time");
      return;
    }

    let postTime = new Date();
    if (selectedDayForMiniSchedule == "Today") {
      postTime = new Date(
        new Date().setHours(0, 0, 0, 0) + selectedTime * 60 * 1000
      );
    } else if (selectedDayForMiniSchedule == "Tomorrow") {
      postTime = new Date(
        new Date().setHours(0, 0, 0, 0) +
          24 * 60 * 60 * 1000 +
          selectedTime * 60 * 1000
      );
    } else if (selectedDayForQuickPost) {
      postTime = new Date(
        selectedDayForQuickPost.setHours(0, 0, 0, 0) + selectedTime * 60 * 1000
      );
    }

    await axios.post("https://api.fuvii.com/gbp/post/create", {
      postType:
        postType == "update"
          ? "update"
          : postType == "events"
          ? "event"
          : "offer",
      postContent: gbpContent.summary,
      accountId,
      accountName: accounts.find((a) => a.name == accountId)?.accountName,
      locationId,
      locationName: locations.find((l) => l.name == locationId)?.title,
      accessToken: refreshToken,
      status: "pending",
      postTime,
    });

    setLoading(false);
    setSelectedDayForMiniSchedule("Today");
    setSelectedDayForQuickPost(null);
    setSelectedTime(null);
    setPostContent("");
    setGbpContent(null);
    setPostType(null);
    toast.success("Post successfully created");
    loadGooglePosts();
  };

  const doDeletePost = async (postId: string, gbpId: string) => {
    //accounts/113988509418825695215/locations/14462480253438467301/localPosts/577296156404908990
    await axios.delete(`https://mybusiness.googleapis.com/v4/${gbpId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    toast.success("Post successfully deleted");
  };

  const doCreatePostDrafts = async () => {
    setLoading(true);
    const payload = {
      data: {
        client_name: "Haven Sampoorna",
        city: "Chenani",
        neighborhood: "Anna Nagar",
        cuisine_type: "",
        menu_items: placesJson?.llm_info.dishes_list,
        cta_url: "https://havensampoorna.in",
      },
      highlight_dish: "",
      frequency: postSchedule == "week" ? "weekly" : "monthly",
      options: {
        num_days: numberOfPosts, // how many days per week to post
        posts_per_day: 1, // number of posts on each selected day
        //selected_days: Array.from({ length: numberOfPosts }, (_, i) => i), // Mon=0, Tue=1... (so Mon & Thu in this case)
        start_date: format(startDate, "yyyy-MM-dd"),
        end_date: format(endDate, "yyyy-MM-dd"),
        post_time: "11:00",
      },
    };

    const { data } = await axios.post(
      `https://aiagent.fuvii.com/gbp/schedule/drafts`,
      payload
    );

    if (data?.drafts && data?.drafts?.length > 0) {
      const posts: {
        summary: string;
        highlight_dish: string;
        menu_items: string[];
        availDates: number[];
        postDate: number;
        postTime: number;
      }[] = [];

      // Assign date for posts
      // By default schedule from tomorrow
      let startDateTime = startDate.getTime() + 24 * 60 * 60 * 1000;
      let endDateTime = endDate.getTime();

      const postDates: number[] = [];
      while (startDateTime <= endDateTime) {
        postDates.push(startDateTime);
        startDateTime += 24 * 60 * 60 * 1000;
      }

      data.drafts.forEach((p: any, idx: number) => {
        posts.push({
          summary: p.content.summary,
          highlight_dish: p.content.highlight_dish,
          menu_items: placesJson?.llm_info.dishes_list || [],
          availDates: postDates,
          postDate: postDates[idx],
          postTime: 11 * 60,
        });
      });

      // let weekIdx = 0,
      //   dayCount = 0;
      // while (startDateTime <= endDateTime) {
      //   if (!postDates[weekIdx]) {
      //     postDates.push([]);
      //   }

      //   if (dayCount < 7) {
      //     postDates[weekIdx].push(startDateTime);
      //     dayCount++;
      //   }

      //   if (dayCount == 7) {
      //     dayCount = 0;
      //     weekIdx++;
      //   }
      //   startDateTime += 24 * 60 * 60 * 1000;
      // }

      // let postIdx = 0;
      // postDates.forEach((dates) => {
      //   for (let i = 0; i < numberOfPosts; i++) {
      //     posts[postIdx].availDates = dates;
      //     posts[postIdx].postDate = dates[i];
      //     postIdx++;
      //   }
      // });
      /// Show created posts
      setDrafts(posts);
    }
    setLoading(false);
  };

  return (
    <div>
      <h3 className="text-xl font-semibold">Manage Google Business Profile</h3>
      {!tokenFound && (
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

      {tokenFound && (
        <div className="mt-5">
          <p className="text-base font-medium">Tell us about your restaurant</p>
          <div className="flex flex-col items-start justify-center w-full gap-4">
            <div className="flex flex-row gap-3 mt-2.5 w-full max-w-[600px]">
              {place ? (
                <div className="px-4 py-4 rounded-md border border-[#999999] outline-0">
                  <div className="flex flex-row items-center">
                    <p className="text-sm flex-1">
                      <strong>Selected Restaurant</strong>
                    </p>
                    {!placesJson?.place_id && (
                      <button
                        onClick={() => setPlace(null)}
                        className="text-sm underline text-fuviiblue"
                      >
                        Change Location
                      </button>
                    )}
                  </div>
                  <p className="text-base mt-1.5">{place.description}</p>
                  {!placesJson?.place_id && (
                    <button
                      onClick={() => doAnalyzeLocation()}
                      className="flex items-center justify-center px-10 py-3 bg-[#7061F0] text-white rounded-md font-semibold text-base mt-2"
                    >
                      Analyze
                    </button>
                  )}
                </div>
              ) : (
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Enter Your Restaurant Name"
                  className="px-4 py-4 rounded-md border border-[#999999] outline-0 w-full"
                />
              )}
            </div>
            {results.length > 0 && (
              <div className="w-full max-h-72 overflow-y-auto border border-[#999999] rounded-xl">
                {results.map((item) => (
                  <div
                    key={item.place_id}
                    onClick={async () => {
                      setQuery("");
                      setPlace(item);
                    }}
                    className="p-4 border-b border-[#999999] cursor-pointer hover:bg-gray-300 "
                  >
                    {item.description}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {(placesJson?.place_id || accounts.length > 1) && (
        <>
          {accounts.length > 1 && (
            <div className="mt-5">
              <p className="text-base font-medium">
                Choose an Account to Manage
              </p>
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

          {/* {locationId && (
            <div className="mt-5" id="gbp_print_area">
              <div className="flex flex-col gap-6 border-b-1 border-[#D6D6D6] pb-7 pl-5 pt-5">
                <p className="text-2xl font-medium text-[#4A4D50]">
                  GBP Business Details
                </p>
                <div>
                  <table
                    cellPadding={0}
                    cellSpacing={0}
                    className="w-full data-table"
                  >
                    <tbody>
                      <tr>
                        <th>Description</th>
                        <td>{selectedLocation?.profile.description}</td>
                      </tr>
                      <tr>
                        <th>Address</th>
                        <td>
                          {selectedLocation?.storefrontAddress.addressLines.join(
                            ", "
                          )}
                        </td>
                      </tr>
                      <tr>
                        <th>City</th>
                        <td>{selectedLocation?.storefrontAddress.locality}</td>
                      </tr>
                      <tr>
                        <th>Pincode / Zipcode</th>
                        <td>
                          {selectedLocation?.storefrontAddress.postalCode}
                        </td>
                      </tr>
                      <tr>
                        <th>Phone</th>
                        <td>{selectedLocation?.phoneNumbers.primaryPhone}</td>
                      </tr>
                      <tr>
                        <th>Website</th>
                        <td>{selectedLocation?.websiteUri}</td>
                      </tr>
                      <tr>
                        <th>Places ID</th>
                        <td>{selectedLocation?.metadata.placeId}</td>
                      </tr>
                      <tr>
                        <th>LatLng</th>
                        <td>
                          {selectedLocation?.latlng.latitude},{" "}
                          {selectedLocation?.latlng.longitude}
                        </td>
                      </tr>
                      <tr>
                        <th>Maps Url</th>
                        <td>{selectedLocation?.metadata.mapsUri}</td>
                      </tr>
                      <tr>
                        <th>New Review Url</th>
                        <td>{selectedLocation?.metadata.newReviewUri}</td>
                      </tr>
                      <tr>
                        <th>Category</th>
                        <td>
                          {
                            selectedLocation?.categories?.primaryCategory
                              ?.displayName
                          }
                        </td>
                      </tr>
                      <tr>
                        <th>Timings</th>
                        <td>
                          {Object.keys(hours || {}).map((key, idx) => (
                            <p className="" key={key}>
                              {key}: {hours[key].join(", ")}
                            </p>
                          ))}
                        </td>
                      </tr>
                      <tr>
                        <th>Services / Facilities</th>
                        <td>
                          <table
                            cellPadding={0}
                            cellSpacing={0}
                            className="w-full data-table"
                          >
                            <thead>
                              <tr>
                                <th>Service / Facilty</th>
                                <th>Value</th>
                              </tr>
                            </thead>
                            <tbody>
                              {services.map((item, idx) => (
                                <tr key={idx}>
                                  <td>{item.name}</td>
                                  <td>
                                    {item.valueType == "BOOL"
                                      ? item.values?.[0]
                                        ? "Yes"
                                        : "No"
                                      : item.uriValues?.[0]?.uri}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <th>Action Calls</th>
                        <td>
                          <table
                            cellPadding={0}
                            cellSpacing={0}
                            className="w-full data-table"
                          >
                            <thead>
                              <tr>
                                <th>Service Type</th>
                                <th>Uri</th>
                              </tr>
                            </thead>
                            <tbody>
                              {placesActionLinks.map((item, idx) => (
                                <tr key={idx}>
                                  <td>{item.placeActionType}</td>
                                  <td>{item.uri}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <th>Search Keywords</th>
                        <td>
                          <table
                            cellPadding={0}
                            cellSpacing={0}
                            className="w-full data-table"
                          >
                            <thead>
                              <tr>
                                <th>Keyword</th>
                                <th>Impressions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {locationKeywords.map((item, idx) => (
                                <tr key={idx}>
                                  <td>{item.searchKeyword}</td>
                                  <td>{item.insightsValue.value}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )} */}

          {locationId && (
            <div className="mt-5">
              <div className="flex flex-col gap-6 border-b-1 border-[#D6D6D6] pb-7 pl-5 pt-5">
                <p className="text-2xl font-medium text-[#4A4D50]">
                  Choose GBP Post Type below
                </p>
                <div className="flex flex-wrap gap-3 text-md md:text-lg">
                  <button
                    className={`${
                      postType === "update"
                        ? "bg-[#7061F0] text-white"
                        : "bg-[#E9E9E9] text-[#4A4D50]"
                    } py-2 px-10 rounded-lg font-semibold cursor-pointer`}
                    onClick={() => setPostType("update")}
                  >
                    Update
                  </button>
                  <button
                    className={`${
                      postType === "offers"
                        ? "bg-[#7061F0] text-white"
                        : "bg-[#E9E9E9] text-[#4A4D50]"
                    } py-2 px-10 rounded-lg font-semibold cursor-pointer`}
                    onClick={() => setPostType("offers")}
                  >
                    Offers
                  </button>
                  <button
                    className={`${
                      postType === "events"
                        ? "bg-[#7061F0] text-white"
                        : "bg-[#E9E9E9] text-[#4A4D50]"
                    } py-2 px-10 rounded-lg font-semibold cursor-pointer`}
                    onClick={() => setPostType("events")}
                  >
                    Events
                  </button>
                </div>

                {postType && (
                  <>
                    <p className="text-lg text-[#4A4D50]">
                      Post Updates for your Business
                    </p>
                    <div>
                      <div className="flex gap-5 md:gap-10 text-sm md:text-lg">
                        <button
                          className={`${
                            postTime === "now"
                              ? "text-[#1E73E8] border-[#1E73E8] border-b-2"
                              : "text-[#4A4D50]"
                          } font-semibold cursor-pointer pb-1`}
                          onClick={() => setPostTime("now")}
                        >
                          Post an update now
                        </button>
                        <button
                          className={`${
                            postTime === "schedule"
                              ? "text-[#1E73E8] border-[#1E73E8] border-b-2"
                              : "text-[#4A4D50]"
                          } font-semibold cursor-pointer pb-1`}
                          onClick={() => setPostTime("schedule")}
                        >
                          Schedule a post update
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {postTime == "schedule" && (
                  <div className="flex flex-col items-start w-full gap-5 bg-[#F4F6F9] px-3 md:px-7 py-5 rounded-xl">
                    <div className="bg-white p-3 rounded-xl flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                      <button
                        onClick={() => setPostSchedule("week")}
                        className={`${
                          postSchedule == "week"
                            ? "bg-[#1E73E8] text-white"
                            : "bg-white text-black"
                        } px-4 py-3 sm:py-4 rounded-xl font-bold cursor-pointer w-full sm:w-auto`}
                      >
                        Post Weekly
                      </button>
                      <button
                        onClick={() => setPostSchedule("month")}
                        className={`${
                          postSchedule == "month"
                            ? "bg-[#1E73E8] text-white"
                            : "bg-white text-black"
                        } px-4 py-3 sm:py-4 rounded-xl font-bold cursor-pointer w-full sm:w-auto`}
                      >
                        Post Monthly
                      </button>
                    </div>
                    <div className="bg-white rounded-xl px-4 sm:px-5 py-5 sm:py-6 space-y-4 sm:space-y-5 flex flex-col items-start w-full sm:w-auto">
                      <p className="text-[#4A4D50] font-semibold text-sm sm:text-base md:text-lg">
                        Post between
                      </p>

                      <div className="flex flex-col sm:flex-row items-center justify-center p-3 sm:p-4 border border-[#D2D2D2] rounded-xl gap-3 sm:gap-7 w-full">
                        <p className="text-[#1E73E8] font-semibold text-sm sm:text-base md:text-lg">
                          {format(startDate, "MMM dd, EEE")}
                        </p>
                        <p className="text-[#4A4D50] font-semibold text-sm sm:text-base md:text-lg">
                          To
                        </p>
                        <p className="text-[#1E73E8] font-semibold text-sm sm:text-base md:text-lg">
                          {format(endDate, "MMM dd, EEE")}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-start gap-4 sm:gap-5 bg-white rounded-xl p-5 sm:p-7 w-full sm:w-auto">
                      <p className="text-[#4A4D50] font-semibold text-sm sm:text-base md:text-lg">
                        Select number of posts per{" "}
                        {postSchedule == "week" ? "week" : "month"}
                      </p>
                      <div className="flex flex-wrap items-center md:items-start justify-center lg:justify-start gap-3 sm:gap-4">
                        {Array.from(
                          { length: postSchedule == "week" ? 7 : 28 },
                          (_, i) => i + 1
                        ).map((number, idx) => (
                          <div
                            key={idx}
                            className={`${
                              numberOfPosts === number
                                ? "bg-[#1E73E8] text-white"
                                : "bg-[#E9E9E9] text-black"
                            } w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full font-bold flex items-center justify-center cursor-pointer text-sm sm:text-base md:text-lg`}
                            onClick={() => setNumberOfPosts(number)}
                          >
                            {number}
                          </div>
                        ))}
                      </div>
                    </div>
                    {drafts.length == 0 && (
                      <button
                        onClick={() => doCreatePostDrafts()}
                        className="flex items-center justify-center px-10 py-3 bg-[#7061F0] text-white rounded-md font-semibold text-base mt-2"
                      >
                        Create Post Drafts
                      </button>
                    )}
                  </div>
                )}
              </div>

              {drafts.length > 0 && postTime == "schedule" && (
                <>
                  <div className="flex flex-col gap-5">
                    <div className="px-5 py-7 bg-[#F4F6F9] rounded-xl space-y-5">
                      <p className="text-[#4A4D50]">
                        Our Ai Agent has drafted post updates for your business
                      </p>
                      <div className="mt-5 flex flex-col gap-10">
                        {drafts.map((drfat, idx) => (
                          <GBP_PostItem
                            key={idx}
                            setDrafts={setDrafts}
                            postType={postType}
                            placesJson={placesJson}
                            index={idx}
                            item={drfat}
                          />
                        ))}
                      </div>
                      <div className="flex items-center justify-end mt-3">
                        <div className="flex gap-3 text-sm md:text-lg">
                          <button
                            onClick={() => doCreatePost()}
                            className="py-2 px-10 rounded-lg bg-[#7061F0] text-white font-semibold cursor-pointer"
                          >
                            Schedule Posts
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {gbpContent?.summary && postTime == "now" && (
                <div className="flex flex-col gap-5">
                  <div className="px-5 py-7 bg-[#F4F6F9] rounded-xl space-y-5">
                    <p className="text-[#4A4D50]">
                      Our Ai Agent has drafted a post update for your business
                    </p>
                    <div className="bg-white border-solid border-[1px] border-fuviiblue/50 flex flex-col items-start w-full max-w-[315px] rounded-xl p-5 gap-3">
                      <div className="flex items-center justify-center gap-3">
                        <img
                          src="/images/google.png"
                          alt="Google Icon"
                          className="w-7"
                        />
                        <p className="text-[#3D3D3D] text-sm">
                          Today, {format(new Date(), "hh:mm a")}
                        </p>
                      </div>
                      <p className="text-sm">{gbpContent?.summary}</p>
                      {/* <p className="text-sm text-[#1E73E8]">#SebsCafe #LotusStemManchurian #LotusStemManji #CrispyDelights #FoodieLove #SpicyAndCrispy #Foodinspire</p>
                      <img src="/images/postfood.png" alt="" /> */}
                    </div>
                    <div className="px-5 bg-white rounded-xl w-full max-w-[315px] flex items-center justify-center gap-5">
                      <p className="font-bold text-lg">
                        Post is about{" "}
                        <a href="#" className="underline">
                          {gbpContent?.highlight_dish}
                        </a>
                      </p>
                      <div
                        className="flex items-center justify-center text-[#1E73E8] gap-1 text-xl cursor-pointer"
                        onClick={() => setIsChoosingItem(true)}
                      >
                        <SquarePen size={20} />
                        <p>Edit</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-end ">
                    <div className="flex gap-3 text-sm md:text-lg">
                      <button
                        className="py-2 px-10 rounded-lg bg-[#E9E9E9] text-[#4A4D50] font-semibold cursor-pointer"
                        onClick={() => setSchedule(true)}
                      >
                        Schedule later
                      </button>
                      <button
                        onClick={() => doCreatePost()}
                        className="py-2 px-10 rounded-lg bg-[#7061F0] text-white font-semibold cursor-pointer"
                      >
                        Post now
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* {locationId && (
            <div className="mt-5 flex flex-row w-full gap-8 border-solid border-[1px] border-[#bbb] rounded-md">
              <div className="flex-1 p-5">
                <p className="text-lg font-medium">Update Profile</p>
                <textarea
                  className="w-full border-solid border-[1px] border-[#ccc] rounded-md p-3 mt-3"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter Your Description"
                ></textarea>
                <button
                  onClick={() => doUpdateProfile()}
                  className="py-2 px-5 bg-fuviiblue text-white font-medium text-base rounded-md mt-3"
                >
                  Update Profile
                </button>
              </div>
              <div className="flex-1 p-5">
                <p className="text-lg font-medium">Create Post</p>
                <textarea
                  className="w-full border-solid border-[1px] border-[#ccc] rounded-md p-3 mt-3"
                  rows={3}
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="Enter Post Content"
                ></textarea>
                <button
                  onClick={() => doCreatePost()}
                  className="py-2 px-5 bg-fuviiblue text-white font-medium text-base rounded-md mt-3"
                >
                  Create Post
                </button>
              </div>
            </div>
          )} */}
        </>
      )}

      <div className="mt-10">
        <h3 className="text-lg font-semibold">Google Business Profile Posts</h3>
        <table
          cellPadding={0}
          cellSpacing={0}
          className="w-full data-table mt-3"
        >
          <thead>
            <tr>
              <th>Sno</th>
              <th>Post for</th>
              <th>Post Type</th>
              <th>Content</th>
              <th>Status</th>
              <th>Scheduled At</th>
              <th>Created At</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post, idx) => (
              <tr key={post.id}>
                <td>{idx + 1}</td>
                <td>{post.locationName}</td>
                <td>{post.postType}</td>
                <td>{post.postContent.substring(0, 200)}...</td>
                <td>{post.status}</td>
                <td>
                  {post.status == "pending" &&
                    format(new Date(post.postTime!), "dd-MM-yyyy hh:mm a")}
                </td>
                <td>
                  {format(new Date(post.createdAt), "dd-MM-yyyy hh:mm a")}
                </td>
                <td>
                  {post.postId && (
                    <button
                      onClick={() => doDeletePost(post.id, post.postId!)}
                      className="text-sm underline text-fuviiblue"
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isChoosingItem && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="bg-[#F4F6F9] rounded-xl shadow-lg p-6 w-[90%] max-w-md space-y-5">
            <p className="text-[#3D3D3D] text-xl font-semibold">
              Choose an item to re-generate
            </p>
            <div className="flex items-center justify-between w-full border-[#979797] border-b">
              <input
                type="text"
                className="w-full py-2 outline-0 font-semibold"
                placeholder={selectedItem}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button
                className="cursor-pointer"
                onClick={() => setInputValue("")}
              >
                <X />
              </button>
            </div>
            <div className="flex flex-wrap items-start gap-2">
              {placesJson?.llm_info.dishes_list
                .filter(
                  (item) =>
                    !inputValue ||
                    item.toLowerCase().includes(inputValue.toLowerCase())
                )
                .map((item, idx) => (
                  <button
                    className={`${
                      item === selectedItem
                        ? "bg-[#1E73E8] text-white"
                        : "border-[#979797] border text-[#979797]"
                    } px-6 py-2 rounded-full`}
                    onClick={() => setSelectedItem(item)}
                    key={idx}
                  >
                    {item}
                  </button>
                ))}
            </div>
            <div className="flex items-start w-full">
              {isAddingNewTopic ? (
                <div className="flex items-center justify-between w-full border-[#979797] border">
                  <input
                    type="text"
                    className="w-full p-2 outline-0"
                    placeholder="Add a fantastic item"
                    value={newTopic ?? ""}
                    onChange={(e) => setNewTopic(e.target.value)}
                  />
                  <button
                    className="px-4 py-2 bg-[#1E73E8] text-white cursor-pointer"
                    onClick={() => addingNewTopic()}
                  >
                    Add
                  </button>
                </div>
              ) : (
                <div
                  className="flex items-center justify-center text-[#1E73E8] font-bold gap-1 cursor-pointer"
                  onClick={() => setIsAddingNewTopic(true)}
                >
                  <Plus size={15} className="font-bold" />
                  <p>Add New Dish</p>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button
                onClick={() => setIsChoosingItem(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 w-full sm:w-auto"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setIsChoosingItem(false);
                  doCreateGBP_Post();
                }}
                className="px-4 py-2 rounded-lg bg-[#7061F0] text-white w-full sm:w-auto"
              >
                Re-generate Post
              </button>
            </div>
          </div>
        </div>
      )}

      {schedule && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4">
          <div className="bg-[#F4F6F9] rounded-xl shadow-lg p-4 sm:p-6 w-full max-w-lg space-y-5">
            <div className="flex flex-col items-start gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-2xl">
              <p className="text-lg sm:text-xl font-medium">Select Date</p>
              <div className="flex flex-wrap gap-2 w-full">
                <button
                  className={`${
                    selectedDayForMiniSchedule === "Today"
                      ? "bg-[#1E73E8] text-white"
                      : "border border-[#D2D2D2] text-[#979797]"
                  } flex-1 sm:flex-none min-w-[90px] px-3 py-2 rounded-lg font-semibold`}
                  onClick={() => setSelectedDayForMiniSchedule("Today")}
                >
                  Today
                </button>
                <button
                  className={`${
                    selectedDayForMiniSchedule === "Tomorrow"
                      ? "bg-[#1E73E8] text-white"
                      : "border border-[#D2D2D2] text-[#979797]"
                  } flex-1 sm:flex-none min-w-[90px] px-3 py-2 rounded-lg font-semibold`}
                  onClick={() => setSelectedDayForMiniSchedule("Tomorrow")}
                >
                  Tomorrow
                </button>
                <div className="flex w-full sm:w-auto gap-2">
                  <button
                    className="flex-1 sm:flex-none min-w-[110px] px-3 py-2 rounded-lg border-2 border-[#1E73E8] text-[#1E73E8] font-semibold"
                    onClick={() => setIsDatePickerOpen((prev) => !prev)}
                  >
                    {selectedDayForQuickPost
                      ? format(selectedDayForQuickPost, "MMM dd, EEE") // Sept 25, Thu
                      : "Select date"}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-center w-full">
                {isDatePickerOpen && (
                  <DatePicker
                    selected={selectedDayForQuickPost}
                    onChange={(date) => {
                      setSelectedDayForMiniSchedule(null);
                      setSelectedDayForQuickPost(date);
                      setIsDatePickerOpen(false);
                    }}
                    inline // shows the calendar inline instead of a popup
                  />
                )}
              </div>
            </div>
            <div className="flex flex-col items-start gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-2xl">
              <p className="text-lg sm:text-xl font-medium">Select Time</p>
              <div className="flex flex-wrap gap-2 w-full">
                {/* <button
                  className={`${
                    selectedTime === "12:00 AM"
                      ? "bg-[#1E73E8] text-white"
                      : "border border-[#D2D2D2] text-[#979797]"
                  } flex-1 sm:flex-none min-w-[90px] px-3 py-2 rounded-lg font-semibold`}
                  onClick={() => setSelectedTime("12:00 AM")}
                >
                  12:00 AM
                </button>

                <button
                  className={`${
                    selectedTime === "1:00 AM"
                      ? "bg-[#1E73E8] text-white"
                      : "border border-[#D2D2D2] text-[#979797]"
                  } flex-1 sm:flex-none min-w-[90px] px-3 py-2 rounded-lg font-semibold`}
                  onClick={() => setSelectedTime("1:00 AM")}
                >
                  1:00 AM
                </button> */}
                <div className="relative flex flex-col w-full max-w-[150px]">
                  <div className="relative w-full sm:w-auto">
                    <button
                      className="flex-1 sm:flex-none min-w-[110px] px-3 py-2 rounded-lg border-2 border-[#1E73E8] text-[#1E73E8] font-semibold w-full"
                      onClick={() => setIsTimePickerOpen((prev) => !prev)}
                    >
                      {!selectedTime
                        ? "Select time"
                        : hourlyTimes.find((h) => h.value == selectedTime)
                            ?.text}
                    </button>

                    {isTimePickerOpen && (
                      <div className="absolute top-full left-0 z-50 mt-1 w-full max-h-60 overflow-y-auto bg-white border border-gray-300 rounded-xl shadow-lg">
                        {hourlyTimes.map((time) => (
                          <button
                            key={time.value}
                            className={`w-full text-left px-4 py-2 rounded-lg ${
                              selectedTime === time.value
                                ? "bg-[#1E73E8] text-white"
                                : "bg-white text-gray-700 hover:bg-[#1E73E8] hover:text-white"
                            }`}
                            onClick={() => {
                              setSelectedTime(time.value);
                              setIsTimePickerOpen(false);
                            }}
                          >
                            {time.text}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <button
                onClick={() => setSchedule(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 w-full sm:w-auto"
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-lg bg-[#7061F0] text-white w-full sm:w-auto"
                onClick={() => {
                  setSchedule(false);
                  doSchedulePost();
                }}
              >
                Schedule Post
              </button>
            </div>
          </div>
        </div>
      )}

      <Loading loading={loading} />
    </div>
  );
}
