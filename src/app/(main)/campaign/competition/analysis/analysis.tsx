import Auth from "@/components/auth";
import BounceLoading from "@/components/bounce_loading";
import Loading from "@/components/shimmer_loading";
import { useUser } from "@/context/user_context";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IoCheckmark } from "react-icons/io5";

export default function KeywordAnalisysForPlace() {
  const [loading, setLoading] = useState(false);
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
          Keyword & Competition Analysis
        </h1>
        <p className="text-lg mt-2">
          For, <span className="font-medium">{place?.description}</span>
        </p>

        {result?.keywords.length && (
          <div className="border-solid border-[1px] border-[#999] rounded-md p-5 mt-5">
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
                className="text-base font-medium text-white bg-orange-500 px-5 py-2.5 rounded-md"
                onClick={() => setShowSignup(true)}
              >
                Download as PDF
              </button>
              <button
                className="text-base font-medium text-orange-500 border-orange-500 border-solid border-[2px] bg-white px-5 py-2.5 rounded-md"
                onClick={() => doShareReport()}
              >
                Share Report
              </button>
            </div>
            <div className="flex flex-wrap gap-4 mt-7">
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
                </p>*/}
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
          <div className="w-full mx-auto bg-black/20 rounded-xl py-10 px-2">
            <h3 className="text-2xl text-black text-center font-bold">
              To analyse more keywords & improve your Google rankings,
              <br />
              please provide your details below.
            </h3>
            <div className="mt-7">
              <Auth inlineWindow={true} onClose={() => setShowSignup(false)} />
            </div>
          </div>
        )}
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
