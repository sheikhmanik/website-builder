import Auth from "@/components/auth";
import BounceLoading from "@/components/bounce_loading";
import Loading from "@/components/shimmer_loading";
import { useUser } from "@/context/user_context";
import axios from "axios";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IoCheckmark } from "react-icons/io5";

export default function KeywordAnalisysReport() {
  const [loading, setLoading] = useState(true);
  const [loadText, setLoadText] = useState("Analyzing...");
  const [place, setPlace] = useState<{
    description: string;
    place_id: string;
  } | null>(null);
  const [result, setResult] = useState<{
    title: string;
    keywords: string[];
    llm_info: {
      locality: string[];
      dishes_list: string[];
    };
    seo_keywords: {
      primary_keywords: string[];
      positive_keywords: string[];
      negative_keywords: string[];
      //long_tail_keywords: string[];
    };
    extracted_data: {
      user_reviews_summary: string[];
      most_relevant_descriptions: string[];
    };
    competition: Record<
      string,
      {
        my_rank: number;
        competitors: {
          name: string;
          address: string;
          rating: number;
          reviews: number;
          distance_km: number;
        }[];
      }
    >;
  } | null>(null);
  const [competition, setCompetition] = useState<
    Record<
      string,
      {
        my_rank: number;
        competitors: {
          name: string;
          address: string;
          rating: number;
          reviews: number;
          distance_km: number;
          place_id: string;
        }[];
      }
    >
  >({});
  const [showAllKeywords, setShowAllKeywords] = useState(false);
  const [showAddNewKeyword, setShowAddNewKeyword] = useState(false);
  const [newKeyword, setNewKeyword] = useState("");
  const [customKeywords, setCustomKeywords] = useState<string[]>([]);
  const [processKeywordText, setProcessKeywordText] = useState("");
  const [processKeyword, setProcessKeyword] = useState(false);
  const [keywordsToProcess, setKeywordsToProcess] = useState<string[]>([]);
  const [showSignup, setShowSignup] = useState(false);
  const { userId } = useUser();
  const fetchStarted = useRef(false);
  const params = useSearchParams();
  const placeId = params.get("id");
  const description = params.get("description");

  useEffect(() => {
    if (!placeId) return;
    doLoadAnalisys();
  }, [placeId]);

  useEffect(() => {
    if (keywordsToProcess.length == 0) return;
    doProcessKeywords();
  }, [keywordsToProcess]);

  const onAddKeyword = () => {
    if (!newKeyword && newKeyword.length < 10) {
      alert("Keyword should have atleast 10 characters");
      return;
    }

    setCustomKeywords([...customKeywords, newKeyword]);
    setNewKeyword("");
    setShowAddNewKeyword(false);
  };

  const doProcessKeywords = async () => {
    if (!place) return;

    if (Object.keys(competition).length == 10 && !userId) {
      setShowSignup(true);
      return;
    }

    setLoading(true);
    setProcessKeyword(true);
    for (let i = 0; i < keywordsToProcess.length; i++) {
      const { data } = await axios.get(
        `https://aiagent.fuvii.com/competitors?place_id=${place?.place_id}&keyword=${keywordsToProcess[i]}`
      );

      if (
        data &&
        data[keywordsToProcess[i]] &&
        data[keywordsToProcess[i]]?.competitors?.length > 0
      ) {
        setCompetition((prev) => ({ ...prev, ...data }));
        // Scroll to position
      }
    }
    setProcessKeyword(false);
    setLoading(false);

    setTimeout(() => {
      // const keyword = keywordsToProcess[0].toLowerCase().replaceAll(" ", "_");
      // alert(keyword);
      const el = document.getElementById("competition_results");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 500);
  };

  const doLoadAnalisys = async () => {
    const { data } = await axios.post(
      "https://api.fuvii.com/campaign/competition/analysis/get",
      { placeId }
    );
    if (
      data &&
      data?.placeId &&
      (data?.placesInfo?.keywords?.length ?? 0) > 0
    ) {
      setPlace({
        place_id: data.placeId,
        description: data.placeTitle,
      });
      setResult(data.placesInfo);
      setCompetition(data.placesInfo.competition);
      setLoading(false);
    } else {
      if (placeId && description) {
        setPlace({
          place_id: placeId,
          description: description,
        });
        doAnalysePlace();
      }
    }
  };

  function mixArrays(
    arr1: string[],
    arr2: string[],
    chunkSize = 3,
    locality = []
  ) {
    const resultArr = [];
    const location = locality[locality.length - 1];
    let i = 0,
      j = 0;

    while (i < arr1.length || j < arr2.length) {
      // take chunk from arr1
      if (i < arr1.length) {
        resultArr.push(...arr1.slice(i, i + chunkSize));
        i += chunkSize;
      }
      // take chunk from arr2
      if (j < arr2.length) {
        resultArr.push(...arr2.slice(j, j + chunkSize));
        j += chunkSize;
      }
    }

    return resultArr.map((r) => {
      if (r.includes("near me") && location) {
        r = r.replace("near me", `in ${location}`);
      }
      return r;
    });
  }

  const doAnalysePlace = async () => {
    if (!placeId || fetchStarted.current) return;
    fetchStarted.current = true;
    setLoading(true);
    try {
      setLoadText("Analyzing keywords. Please wait...");
      const { data: competitorsData } = await axios.get(
        //`https://aiagent.fuvii.com/key-competition?filename=${filename}&competitor_limit=5`,
        `https://aiagent.fuvii.com/pipeline?place_id=${placeId}`
      );
      setLoadText("Analyzing results...");
      setResult({
        title: place?.description || "",
        //keywords: competitorsData.primary_keywords,
        llm_info: competitorsData.llm_info,
        seo_keywords: {
          positive_keywords: competitorsData.seo_keywords.positive_keywords,
          negative_keywords: competitorsData.seo_keywords.negative_keywords,
          primary_keywords: mixArrays(
            competitorsData.seo_keywords.negative_keywords,
            competitorsData.seo_keywords.positive_keywords,
            3,
            competitorsData.llm_info.locality
          ),
        },
        extracted_data: competitorsData.extracted_data,
        keywords: mixArrays(
          competitorsData.seo_keywords.negative_keywords,
          competitorsData.seo_keywords.positive_keywords,
          3,
          competitorsData.llm_info.locality
        ),
        competition: {},
        //competition: competitorsData.competition,
      });

      const keywords = mixArrays(
        competitorsData.seo_keywords.negative_keywords,
        competitorsData.seo_keywords.positive_keywords,
        3,
        competitorsData.llm_info.locality
      );
      setKeywordsToProcess([keywords[0], keywords[1], keywords[2]]);
      setLoadText("Analysing competitors for first 3 keywords for you...");
    } catch (error) {
      console.error("Error saving place:", error);
    } finally {
      setLoading(false);
    }
  };

  const doShareReport = async () => {
    if (navigator.share) {
      const message = `Hey there, we checked how ${place?.description} ranks on Google — your competitors are showing up higher on key searches.

Your free visibility report is ready: ${document.location.href}

Fuvii AI helps restaurants rank higher and get more customers automatically.`;

      navigator
        .share({
          text: message,
        })
        .then(() => console.log("Share successful"))
        .catch((error) => console.error("Share failed:", error));
    } else {
      console.log("Web Share API not supported in this browser.");
    }
  };

  // if (loading) {
  //   return <Loading />;
  // }

  return (
    <div className="flex flex-col w-full">
      <div className="w-[90%] mx-auto flex flex-col mt-3">
        <h1 className="text-3xl text-black font-bold">
          Keyword & Competition Analysis Report
        </h1>
        <p className="text-lg mt-2">
          For, <span className="font-medium">{place?.description}</span>
        </p>

        <h2 className="text-2xl font-semibold mt-5">
          Here's Your Free Local Google Ranking Audit
        </h2>
        <p className="text-base mt-1.5">
          We actually ran a quick visibility audit for your restaurant. Here's
          what we found:
        </p>
        {result?.keywords.length && (
          <div className="border-solid border-[1px] border-[#999] rounded-md p-5 mt-4">
            <h3 className="text-lg font-medium">
              We have found top {result.keywords.length} keywords for your
              business
            </h3>
            <p className="text-sm">
              You can analyse upto <strong>10 keywords</strong>. To analyse more
              keywords, please{" "}
              <strong
                className="underline cursor-pointer"
                onClick={() => setShowSignup(true)}
              >
                signup.
              </strong>
            </p>
            <div className="bg-[#ddd] rounded-md px-5 py-2.5 border-solid border-[1px] border-[#ccc] mt-5 flex flex-col sm:flex-row items-center gap-3">
              <p className="flex-1 text-lg font-medium">
                Download your keyword analysis report in PDF format.
              </p>
              <button
                className="text-base font-medium text-white bg-orange-500 px-5 py-2.5 rounded-md w-[75%] sm:w-fit"
                onClick={() => setShowSignup(true)}
              >
                Download as PDF
              </button>
              <button
                className="text-base font-medium text-orange-500 border-orange-500 border-solid border-[2px] bg-white px-5 py-2.5 rounded-md w-[75%] sm:w-fit"
                onClick={() => doShareReport()}
              >
                Share Report
              </button>
            </div>
            <div className="flex flex-wrap gap-4 mt-7">
              {" "}
              {!showAllKeywords &&
                Object.keys(competition).map((kw, idx) => (
                  <button
                    key={idx}
                    className={`relative flex flex-row items-center gap-2 border-solid border-[1px] px-4 rounded-md text-sm font-medium text-left ${
                      competition[kw] ? "border-fuviigreen" : "border-[#bbb]"
                    }`}
                  >
                    <IoCheckmark size={18} className="text-fuviigreen" />
                    <span className={`inline-block py-2 text-fuviigreen`}>
                      {kw}
                    </span>
                    <span className="text-xs absolute left-2.5 -top-2.5 text-black/70 bg-white px-1.5 font-normal">
                      This keyword is analysed
                    </span>
                  </button>
                ))}
              {showAllKeywords &&
                result.keywords.map((kw, idx) => (
                  <>
                    {competition[kw] ? (
                      <button
                        key={idx}
                        className={`relative flex flex-row items-center gap-2 border-solid border-[1px] px-4 rounded-md text-sm font-medium text-left ${
                          competition[kw]
                            ? "border-fuviigreen"
                            : "border-[#bbb]"
                        }`}
                      >
                        <IoCheckmark size={18} className="text-fuviigreen" />
                        <span className={`inline-block py-2 text-fuviigreen`}>
                          {kw}
                        </span>
                        <span className="text-xs absolute left-2.5 -top-2.5 text-black/70 bg-white px-1.5 font-normal">
                          This keyword is analysed
                        </span>
                      </button>
                    ) : (
                      <button
                        key={idx}
                        className={`border-solid border-[1px] border-[#bbb] rounded-md text-sm font-medium text-left flex flex-row items-center`}
                      >
                        <span
                          className={`inline-block px-5 ${
                            competition[kw] && "py-2"
                          }`}
                        >
                          {kw}
                        </span>
                        {!competition[kw] && (
                          <span
                            className="bg-fuviiblue inline-block text-sm text-white px-2 py-2"
                            onClick={() => {
                              if (!userId) {
                                setShowSignup(true);
                              } else {
                                if (Object.keys(competition).length >= 10) {
                                  alert(
                                    "Please upgrade your plan to analyse more keywords"
                                  );
                                  return;
                                }
                                setProcessKeywordText(
                                  "Analysing your keyword..."
                                );
                                setKeywordsToProcess([kw]);
                              }
                            }}
                          >
                            Analyse
                          </span>
                        )}
                      </button>
                    )}
                  </>
                ))}
              {customKeywords
                .filter((kw) => !competition[kw])
                .map((kw, idx) => (
                  <button
                    key={idx}
                    className={`border-solid border-[1px] border-[#bbb] rounded-md text-sm font-medium text-left flex flex-row items-center`}
                  >
                    <span className="inline-block px-5">{kw}</span>
                    {!competition[kw] && (
                      <span
                        className="bg-fuviiblue inline-block text-sm text-white px-2 py-2"
                        onClick={() => {
                          if (Object.keys(competition).length >= 10) {
                            alert(
                              "Please upgrade your plan to analyse more keywords"
                            );
                            return;
                          }
                          setProcessKeywordText("Analysing your keyword...");
                          setKeywordsToProcess([kw]);
                        }}
                      >
                        Analyse
                      </span>
                    )}
                  </button>
                ))}
            </div>
            <div className="flex flex-row mt-6 w-full gap-4 border-solid border-t-[1px] border-t-fuviigreen pt-5">
              <div>
                <button
                  onClick={() => setShowAllKeywords((prev) => !prev)}
                  className="text-base font-medium text-fuviiblue underline"
                >
                  {showAllKeywords
                    ? "Hide / Close Keywords"
                    : "View All Keywords"}
                </button>
              </div>
              <button
                onClick={() => setShowAddNewKeyword((prev) => !prev)}
                className="text-base font-medium text-fuviiblue underline"
              >
                {showAddNewKeyword ? "Hide / Close" : "Add a New Keyword"}
              </button>
            </div>
            {showAddNewKeyword && (
              <div className="flex flex-row mt-2 w-full gap-2">
                <input
                  type="text"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  placeholder="Enter keyword"
                  className="border-solid border-[1px] border-[#aaa] rounded-md text-base font-medium p-2 flex-1 sm:max-w-[30%]"
                />
                <button
                  className="bg-black text-xs sm:text-base font-medium text-white py-2 px-3 rounded-md cursor-pointer"
                  onClick={() => onAddKeyword()}
                >
                  Add New Keyword
                </button>
              </div>
            )}
          </div>
        )}

        <div
          id="competition_results"
          style={{ scrollMarginTop: "300px" }}
        ></div>
        <h2 className="w-full border border-x-0 border-b-0 border-transparent mt-8 text-2xl font-bold">
          Here are the keyword analysis results for{" "}
          {Object.keys(competition).length} keywords
        </h2>
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-5">
          {/* Mobile view */}
          <div className="visible sm:hidden w-full flex flex-col gap-4 mt-4 mb-5">
            {Object.keys(competition).map((keyword) => (
              <div
                id={keyword.toLowerCase().replaceAll(" ", "_")}
                key={keyword}
                className="border-solid border-[1px] border-[#bbb] rounded-md p-4"
              >
                <p className="text-xs">Keyword:</p>
                <h2 className="text-xl font-medium">{keyword}</h2>
                <p className="text-sm">
                  Your Rank for this keyword:{" "}
                  <strong className="bg-fuviiblue text-white px-3 rounded-md">
                    {competition[keyword]?.my_rank}
                  </strong>
                </p>
                {/* <p className="text-base font-medium mt-2">
                  Revenue Opportunities: <strong>+$2.1K</strong>
                </p>
                <p className="text-xs">
                  If you are on top in search for this keywword
                </p> */}
                <div className="mt-3 flex flex-col gap-4">
                  {competition[keyword]?.competitors.map((item, idx) => (
                    <div
                      key={idx}
                      className={` text-black font-bold ${
                        competition[keyword]?.my_rank == idx + 1 &&
                        "bg-fuviigreen text-white rounded-md px-3 py-2"
                      }`}
                    >
                      <h4 className="text-sm font-bold underline">
                        Competitor #{idx + 1}
                      </h4>
                      <p className="text-base font-medium">
                        {item.name}{" "}
                        {/* {competition[keyword]?.my_rank == idx + 1 && (
                        <span className="bg-fuviigreen text-white font-normal px-3 py-0.5 rounded-md">
                          You
                        </span>
                      )} */}
                      </p>
                      <p className="font-normal text-xs">{item.address}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="hidden sm:flex overflow-x-auto w-full border-[#B7B7B7]">
            <table className="w-full border-separate border-spacing-y-4 text-sm md:text-base">
              <thead>
                <tr>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Keywords</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Your Rank</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  {/* <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Revenue Opportunities</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th> */}
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Competitor #1</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Competitor #2</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Competitor #3</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Competitor #4</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Competitor #5</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>

                  {/* <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Avg. Price</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Conversion</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th> */}
                </tr>
              </thead>
              {Object.keys(competition).map((keyword) => (
                <tbody
                  key={keyword}
                  id={keyword.toLowerCase().replaceAll(" ", "_")}
                >
                  <tr className="bg-[#ECEAFF] rounded-2xl">
                    <td className="px-5 py-2">
                      <div className="flex flex-col gap-1">
                        <span>{keyword}</span>
                        {/* <span className="text-gray-500 text-sm">
                          {item.searches}
                        </span> */}
                      </div>
                    </td>
                    <td className="px-5 py-2 text-[#329552] font-bold">
                      {competition[keyword]?.my_rank}
                    </td>
                    {/* <td className="px-5 py-2">+$2.7K</td> */}
                    {competition[keyword]?.competitors.map((item, idx) => (
                      <td
                        key={idx}
                        className={`px-5 py-2 text-black font-bold ${
                          competition[keyword]?.my_rank == idx + 1 &&
                          "bg-fuviigreen text-white"
                        }`}
                      >
                        <p>{item.name}</p>
                        <p className="font-normal text-xs">{item.address}</p>
                      </td>
                    ))}
                  </tr>
                </tbody>
              ))}
              {/* <tbody>
                {keywordData.map((item, index) => (
                  <tr key={index} className="bg-[#ECEAFF] rounded-2xl">
                    <td className="px-5 py-2">
                      <div className="flex flex-col gap-1">
                        <span>{item.keyword}</span>
                        <span className="text-gray-500 text-sm">
                          {item.searches}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-2 text-[#329552] font-bold">
                      {item.rank}
                    </td>
                    <td className="px-5 py-2 text-[#FD4343] font-bold">
                      {item.competition}
                    </td>
                    <td className="px-5 py-2">{item.avgPrice}</td>
                    <td className="px-5 py-2">{item.revenue}</td>
                    <td className="px-5 py-2">{item.conversion}</td>
                  </tr>
                ))}
              </tbody> */}
            </table>
          </div>
          {/* <div className="w-full lg:w-1/3 max-w-[400px] lg:max-w-[400px] lg:pt-5">
            <div className="flex flex-col bg-[#F0F1FF] p-5 rounded-2xl gap-3">
              <div className="flex gap-3">
                <img src="/images/tick.png" alt="" className="w-5 h-5" />
                <p className="text-xl font-semibold">
                  Outrank competitors without lifting a finger
                </p>
              </div>
              <p>
                Our AI SEO Agent turns your keyword and competitor data into
                action - optimizing your site, boosting Google Maps rank, and
                bringing in more customers
              </p>
              <img src="/images/ai-agent-2.png" alt="" />
              <button className="bg-[#7061F0] text-white py-3 w-full rounded-md font-bold">
                Start Free
              </button>
            </div>
          </div> */}
        </div>

        {Object.keys(competition).length > 0 && (
          // <div className="w-full mx-auto bg-black/20 rounded-xl py-10 px-2">
          //   <h3 className="text-2xl text-black text-center font-bold">
          //     To analyse more keywords & improve your Google rankings,
          //     <br />
          //     please provide your details below.
          //   </h3>
          //   <div className="mt-7">
          //     <Auth inlineWindow={true} onClose={() => setShowSignup(false)} />
          //   </div>
          // </div>
          <div className="bg-[#ddd] rounded-md px-5 py-2.5 border-solid border-[1px] border-[#ccc] mt-5 flex flex-col sm:flex-row items-center gap-3">
            <p className="flex-1 text-lg font-medium">
              To analyse all 40 keywords for your business, please signup.
            </p>
            <button
              className="text-base font-medium text-white bg-orange-500 px-5 py-2.5 rounded-md w-[75%] sm:w-fit"
              onClick={() => setShowSignup(true)}
            >
              Signup Now
            </button>
            <button
              className="text-base font-medium text-orange-500 border-orange-500 border-solid border-[2px] bg-white px-5 py-2.5 rounded-md w-[75%] sm:w-fit"
              onClick={() => doShareReport()}
            >
              Share Report
            </button>
          </div>
        )}

        <h1 className="text-3xl font-bold mt-7">
          Why You Should Signup with Fuvii
        </h1>
        <h2 className="text-2xl font-semibold mt-7">
          You Could Be Serving the Best Food in Town — But If People Can't Find
          You, They'll Eat <span className="underline">Somewhere</span> Else.
        </h2>
        <p className="text-base italic mt-2">
          7 AI Agents Work 24/7 as Your Invisible Marketing Team — Growing
          Customers, Filling Tables, and Boosting Profits Automatically.
          <br />
          No Hiring. No Training. No Drama. Just results.
        </p>
        <p className="text-base italic mt-2">
          (Special November Offer for the First 20 Restaurants!)
        </p>

        <div className="border-solid border-t-[1px] border-b-[1px] border-t-[#ccc] border-b-[#ccc] mt-5 text-base py-5 flex flex-col gap-3">
          <p className="font-medium">Dear Restaurant Owner,</p>
          <p>
            Let me ask you something painful. When people nearby search{" "}
            <span className="font-semibold">
              “{Object.keys(competition)[0]},”
            </span>{" "}
            <span className="font-semibold">
              “{Object.keys(competition)[1]},”
            </span>{" "}
            or{" "}
            <span className="font-semibold">
              “{Object.keys(competition)[2]},”
            </span>{" "}
            — does your restaurant appear in the top 3 results on Google for
            your relevant keywords?
          </p>
          <p>
            If not, here's the harsh truth:
            <br />
            <strong>
              Those top 3 spots grab 70% of all clicks — and 100% of new
              customers.
            </strong>
            <br />
            <span className="italic">
              (Source: BrightLocal 2024 - Local Consumer Behavior Report)
            </span>
          </p>
          <p>
            So while you're serving amazing food, those spots are feeding your{" "}
            <strong>competitors</strong> with all the traffic, phone calls, and
            table bookings that should've been yours.
          </p>
          <p>
            Yo've spent years perfecting your menu, hiring the best chefs, and
            creating a dining experience your customers rave about.
            <br />
            And yet... on a weekday night, tables are empty.
            <br />
            Not because your food isn't great — but because{" "}
            <strong>nobody can find you online.</strong>
          </p>
          <p>
            Meanwhile, your competitors show up first.
            <br />
            And they take every customer who shoul've been yours
          </p>
        </div>
        <div className="border-solid border-t-[1px] border-b-[1px] border-t-[#ccc] border-b-[#ccc] mt-5 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">It's Not Your Fault</h3>
          <p>
            You're a business person, chef, a creator, a host — not a full-time
            Marketing and growth strategist.
            <br />
            And you shouldn't have to be.
          </p>
          <p>
            <strong>92% of restaurant owners</strong> say marketing is their
            biggest struggle after staff retention.
            <br />
            <span className="italic">
              (National Restaurant Association, 2024)
            </span>
          </p>
          <p>That's exactly why we built Fuvii</p>
          <h4 className="font-semibold text-lg">Flip the Script with Fuvii</h4>
          <ul className="list-disc list-inside">
            <li>
              Take your restaurant into the top 5 on Google Maps and Search
            </li>
            <li>Keep getting you more reviews, sparkling 5★</li>
            <li>Turn one-time diners into loyal regulars</li>
            <li>Post engaging social content daily with AI</li>
            <li>Build and maintain a stunning SEO-optimized website</li>
            <li>Keep your Google Business Profile irresistible</li>
            <li>Quietly increase every order's value</li>
            <li>
              All while you focus on what you do best —{" "}
              <strong>running your restaurant.</strong>
            </li>
          </ul>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">
            Meet Fuvii — Your 7 AI Agents That Grow Your Restaurant
            Automatically
          </h3>
          <p>
            Fuvii gives you a full AI-powered marketing team that never sleeps,
            never complains, and never quits.
          </p>
          <p className="italic">
            “You don't need more hours in the day. You need smarter soldiers
            fighting for you — 24/7.”
          </p>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">1. The Visibility Agent</h3>
          <p>
            <strong>Mission:</strong> Get you found before your competitors even
            show up.
          </p>
          <p>
            This agent hunts every keyword your hungry locals are typing — “
            {Object.keys(competition)[0]},” “{Object.keys(competition)[1]},” “
            {Object.keys(competition)[2]}.”
            <br /> Then it pushes your restaurant into the{" "}
            <strong>top 3 spots</strong> on Google Maps and Search —
            automatically
          </p>
          <ul className="list-disc list-inside">
            <li>Ranks you higher in local searches</li>
            <li>Updates your Google & social profiles automatically</li>
            <li>Uses AI-driven keywords to outperform competitors</li>
          </ul>
          <p className="italic">
            “Restaurants using this Agent move from page 3 to Top 5 within 30
            days — with zero manual posting”
          </p>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">2. The Review Boost Agent</h3>
          <p>
            <strong>Mission:</strong> Turn your reputation into gold.
          </p>
          <p>
            It collects, filters, and replies to reviews — automatically.
            <br />
            Negative ones? Handled politely.
            <br />
            Positive ones? Amplified across platforms.
          </p>
          {/* <p className="italic bg-[#ccc] w-fit p-3 rounded-md">
            “We gained 130 new Google reviews in 6 weeks — rating jumped from
            4.0★ to 4.4★"
            <br />
            &mdash; Batter, Chennai
          </p> */}
          <ul className="list-disc list-inside">
            <li>40% more reviews in the first month</li>
            <li>4.5★+ average within 60 days</li>
          </ul>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">3. The Retention Agent</h3>
          <p>
            <strong>Mission:</strong> Bring back past customers — automatically
          </p>
          <p>
            Most restaurants lose <strong>70% of first-time diners.</strong>
            This agent fixes that by sending personalized WhatsApp, SMS, and
            email offers at the perfect time.
          </p>
          <ul className="list-disc list-inside">
            <li>Celebrates birthdays & anniversaries</li>
            <li>Rewards loyalty</li>
            <li>Triggers smart offers when customers go inactive</li>
          </ul>
          <p className="italic bg-[#ccc] w-fit p-3 rounded-md">
            “Our repeat orders grew 32% last quarter. The AI remembered
            birthdays I forgot!"
            <br />
            &mdash; Haran, Café Aroma
          </p>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">4. The Social Reach Agent</h3>
          <p>
            <strong>Mission:</strong> Keep you visible, daily.
          </p>
          <p>
            This agent writes, designs, and posts local content for your
            restaurant — automatically. It even replies to DMs and comments
            instantly
          </p>
          {/* <p className="italic bg-[#ccc] w-fit p-3 rounded-md">
            “We save 25 hours a week in posting. Our Instagram grew 3x in 60
            days"
            <br />
            &mdash; Haven Sampoorna, Anna Nagar
          </p> */}
          <ul className="list-disc list-inside">
            <li>Keyword-rich daily posts</li>
            <li>Auto-replies to all DMs/comments</li>
            <li>3x increase in engagement in 45 days</li>
          </ul>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">
            5. The AI Website + Chatbot Agent
          </h3>
          <p>
            <strong>Mission:</strong> Build and run your website — instantly.
          </p>
          <p>
            Creates a <strong>stunning SEO website in 5 minutes</strong>, with
            your dishes, offers, and AI chatbot that chats, recommends dishes,
            books tables, and takes orders.
          </p>
          <ul className="list-disc list-inside">
            <li>SEO-optimized</li>
            <li>
              Collects payments for bookings and orders in your website and in
              chatbot
            </li>
            <li>Handles customer questions 24/7</li>
          </ul>
          <p className="italic bg-[#ccc] w-fit p-3 rounded-md">
            “We didn't have a website. Now 22% of our orders come directly — no
            commissions to third party"
            <br />
            &mdash; Zaika
          </p>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">
            6. Google Business Profile Agent
          </h3>
          <p>
            <strong>Mission:</strong> Keep your Google listing fresh and
            irresistible
          </p>
          <p>
            It updates menus, adds photos, posts offers, and ranks you higher —
            automatically.
          </p>
          <ul className="list-disc list-inside">
            <li>3x more calls and direction requests</li>
            <li>2x increase in listing views</li>
          </ul>
          <p className="italic"> (Google My Business Data, 2023)</p>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">7. The Upsell Agent</h3>
          <p>
            <strong>Mission:</strong> Quietly increase your order value.
          </p>
          <p>
            While taking orders, it suggests smart add-ons:
            <br />
            “Add fries for ₹99?” “Try our signature dessert?”
            <br />
            Small additions that add up.
          </p>
          <ul className="list-disc list-inside">
            <li>+₹80&ndash;₹120 per customer average</li>
            <li>+₹10K&ndash;₹25K/month in extra revenue</li>
          </ul>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">But That's Just the Beginning.</h3>
          <p>
            Fuvii isn't just about AI agents - it's a complete growth engine.
          </p>
          <p>You also get:</p>
          <ul className="list-disc list-inside">
            <li>
              <strong>Online Ordering:</strong> Accept direct orders from your
              own website - no commissions, no middlemen.
            </li>
            <li>
              <strong>Interactive Dining:</strong> Engage guests with digital
              menus, QR dining ordering, and instant feedback tools.
            </li>
            <li>
              <strong>Loyalty Program:</strong> Reward frequent diners with
              points, perks, and exclusive deals.
            </li>
            <li>
              <strong>Referral Program:</strong> Turn your happiest customers
              into your best marketers - with automated rewards.
            </li>
            <li>
              <strong>And much more:</strong> Every tool designed to help you
              earn more, retain more, and grow faster
            </li>
          </ul>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">The Bottom Line</h3>
          <p>
            While you cook, serve, and run your restaurant - Fuvii's AI Dream
            Team is working behind the scenes to:
          </p>
          <ul className="list-disc list-inside">
            <li>
              Get you <strong>found</strong>
            </li>
            <li>
              Get you <strong>loved</strong>
            </li>
            <li>
              Get you <strong>booked</strong>
            </li>
            <li>
              And get you <strong>paid</strong>
            </li>
          </ul>
          <p>
            No marketing agencies. No endless management.
            <br />
            Just 7 agents and a full suite of revenue tools - working together
            to make your restaurant unstoppable.
          </p>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">The Fuvii Effect</h3>
          <p>
            Restaurants using Fuvii's agents see results like these - often
            within the first 30 days:
          </p>
          <ul className="list-disc list-inside">
            <li>
              <strong>2-3x more visibility</strong> in local searches
            </li>
            <li>
              <strong>20-30% increase in orders</strong> (both dine-in and
              online)
            </li>
            <li>
              <strong>4.5★+ average review ratings</strong> in Google{" "}
            </li>
            <li>
              <strong>15-25% more repeat customers</strong> through loyalty and
              referral tools.
            </li>
          </ul>
          <p>All automated. All measurable. All handled by your AI agents.</p>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl"> Why This Works</h3>
          <p>
            Because your competitors rely on unreliable social media marketing.
            <br />
            You rely on{" "}
            <strong>
              AI agents that understand your business goals and never sleep.
            </strong>
          </p>
          <p>
            No hiring. No staff turnover. No human error.
            <br />
            Just results — 24/7
          </p>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">
            Special November Offer — Limited to 20 Restaurants
          </h3>
          <p>
            Regular Price: ₹5,000/month
            <br />
            <strong>Offer Price:</strong> ₹2,000/month (billed yearly)
          </p>
          <p>Includes your full 7-AI-Agent team + all growth tools:</p>
          <ul className="list-disc list-inside">
            <li>SEO + Google Map ranking</li>
            <li>Review collection automation</li>
            <li>Loyalty & referral programs</li>
            <li>Social posting and replies</li>
            <li>Website + Chatbot</li>
            <li>Upselling automation</li>
            <li>Online ordering </li>
            <li>Table reservation</li>
            <li>QR interactive dining</li>
          </ul>
          <p>
            (We're limiting it to 20 because each setup requires manual data
            verification and AI customization — this isn't a marketing gimmick,
            just capacity issue.)
          </p>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <h3 className="font-bold text-xl">Call for a Demo</h3>
          <p>
            <Link href={"tel:919176655717"}>
              <strong>+91-9176655717</strong>
            </Link>
            , or
          </p>
          <p>
            <strong>Book your free audit call</strong> — we'll show your live
            keyword gaps and how Fuvii fills them in 30-45 days
          </p>
        </div>

        <div className="border-solid border-b-[1px] border-b-[#ccc] mt-3 text-base py-5 flex flex-col gap-3">
          <p>
            <strong>P.S.</strong> Every day you're off the top 3, you're losing
            real customers — not clicks. Fuvii's 7 AI agents work nonstop to put
            your restaurant where it belongs: right at the top.
          </p>
          <p>
            <strong>P.P.S.</strong> Only 20 spots per city. Once filled, the
            price jumps to ₹5,000/month. Don't let your competitors grab this
            before you do.
          </p>
          <p>
            Call Now &mdash;{" "}
            <Link href={"tel:919176655717"}>
              <strong>+91-9176655717</strong>
            </Link>
          </p>
        </div>
      </div>
      {showSignup && <Auth onClose={() => setShowSignup(false)} />}

      {loading && (
        <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-12 rounded-lg shadow-lg flex flex-col items-center">
            <p className="text-lg font-medium">{place?.description}</p>
            <p className="text-sm font-normal mb-4 mt-1.5">{loadText}</p>
            <BounceLoading loading={loading} />
            {/* <div className="loader mt-4"></div> */}
            <p className="text-lg font-medium mt-1.5">
              This may take upto 2 minutes to complete.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
