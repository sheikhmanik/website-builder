"use client";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Loading from "../../components/loading";
import ModalWindow from "../../components/modal_window";
import { useRestaurant } from "../../context/restaurant_context";
import {
  getKeywordAnalysis,
  removeTargetKeyword,
  saveKeywordAnalysis,
  saveTargetKeyword,
} from "../../api";
import { KeywordAnalysis } from "../../types";
import { useParams, useSearchParams } from "next/navigation";

export default function CreateKeywordAnalysis() {
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<
    Array<{ description: string; place_id: string }>
  >([]);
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
      //primary_keywords: string[];
      //long_tail_keywords: string[];
      primary_keywords: string[];
      positive_keywords: string[];
      negative_keywords: string[];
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
  const [showAddCustomKeyword, setShowAddCustomKeyword] = useState(false);
  const [KeywordAnalysisId, setKeywordAnalysisId] = useState<string | null>(
    null
  );
  const [newKeyword, setNewKeyword] = useState("");
  const [customKeywords, setCustomKeywords] = useState<string[]>([]);
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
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
        }[];
      }
    >
  >({});
  const params = useSearchParams();
  const { restaurant } = useRestaurant();
  const sessionToken = useRef(
    [...Array(24)].map(() => Math.random().toString(36)[2]).join("")
  );
  const existingId = params.get("id");

  useEffect(() => {
    if (!existingId) return;
    loadSavedKeywordAnalysis();
  }, [existingId]);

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

  const loadSavedKeywordAnalysis = async () => {
    if (!restaurant) return;
    setLoading(true);
    try {
      const resp = await getKeywordAnalysis(restaurant.brand.businessId);
      //setItems(resp);
      const item: KeywordAnalysis = resp.find(
        (r: KeywordAnalysis) => r.id == existingId
      );
      if (item) {
        setPlace({
          place_id: item.placeId,
          description: item.placeTitle,
        });
        setResult(item.placesInfo);
        setCustomKeywords(
          item.TargetKeywords.filter(
            (t) => !item.placesInfo.keywords.includes(t.keyword)
          ).map((t) => t.keyword)
        );
        setSelectedKeywords(item.TargetKeywords.map((t) => t.keyword));
        setKeywordAnalysisId(existingId);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const doAutoComplete = async (input: string | null) => {
    if (!input) {
      setResults([]);
      return;
    }

    try {
      const { data } = await axios.get(
        `https://aiagent.fuvii.com/autocomplete?input_text=${input}&sessionToken=${sessionToken.current}`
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

  const doGetKeywords = async () => {
    if (!place || !restaurant) return;
    setLoading(true);
    try {
      const { data: competitorsData } = await axios.get(
        `https://aiagent.fuvii.com/pipeline?place_id=${place.place_id}`
      );

      setResult({
        title: place.description,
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

      const resp = await saveKeywordAnalysis({
        businessId: restaurant.brand.businessId,
        placeId: place.place_id,
        placeTitle: place.description,
        placesInfo: competitorsData,
        allKeywords: mixArrays(
          competitorsData.seo_keywords.negative_keywords,
          competitorsData.seo_keywords.positive_keywords,
          3,
          competitorsData.llm_info.locality
        ),
      });
      if (resp?.id) {
        setKeywordAnalysisId(resp.id);
      }
      //   loadSavedKeywordAnalysis();
      // } else {
      //   setLoading(false);
      //   alert("Error saving place. Please try again.");
      // }
    } catch (error) {
      console.error("Error saving place:", error);
    } finally {
      setLoading(false);
    }
  };

  const doAnalyseKeyword = async (keyword: string) => {
    if (!place) return;
    setLoading(true);
    try {
      const { data } = await axios.get(
        `https://aiagent.fuvii.com/competitors?place_id=${place.place_id}&keyword=${keyword}`
      );

      if (data && data[keyword] && data[keyword]?.competitors?.length > 0) {
        setCompetition((prev) => ({ ...prev, ...data }));
      }
    } catch (error) {
      console.error("Error saving place:", error);
    } finally {
      setLoading(false);
    }
  };

  const doRemoveKeywordFromTarget = async (keyword: string) => {
    if (!place || !restaurant || !result || !KeywordAnalysisId) return;
    const resp = confirm(
      "Do you want to add this keyword to your target list?"
    );
    if (!resp) return;

    setLoading(true);
    try {
      // Save keyword
      await removeTargetKeyword({
        businessId: restaurant.brand.businessId,
        id: KeywordAnalysisId,
        keyword,
      });
      setSelectedKeywords((prev) => prev.filter((k) => k != keyword));
      //loadSavedKeywordAnalysis();
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const doAddKeywordToTarget = async (keyword: string) => {
    if (!place || !restaurant || !result || !KeywordAnalysisId) return;
    const resp = confirm(
      "Do you want to add this keyword to your target list?"
    );
    if (!resp) return;

    setLoading(true);
    try {
      let myRank = competition[keyword]?.my_rank;
      if (myRank?.toString()?.includes("Not")) {
        myRank = 0;
      }
      if (!competition[keyword]) {
        const { data } = await axios.get(
          `https://aiagent.fuvii.com/competitors?place_id=${place.place_id}&keyword=${keyword}`
        );

        if (data && data[keyword] && data[keyword]?.competitors?.length > 0) {
          myRank = data.my_rank;
          if (myRank?.toString()?.includes("Not")) {
            myRank = 0;
          }
          setCompetition((prev) => ({ ...prev, ...data }));
        }
      }

      // Save keyword
      await saveTargetKeyword({
        businessId: restaurant.brand.businessId,
        id: KeywordAnalysisId,
        keyword,
        myRank,
      });
      setSelectedKeywords((prev) => [...prev, keyword]);
      //loadSavedKeywordAnalysis();
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-xl font-semibold flex-1">
          Keywords & Competition Analysis
        </h2>
      </div>
      <div className="mt-5">
        <h3 className="text-base font-medium">
          Check your restaurant&apos;s ranking on Google Maps and Search &ndash;
          and compare it with nearby competitors.
        </h3>
        <div className="flex flex-col items-start justify-center w-full sm:max-w-[50%] gap-4 mt-4">
          {place ? (
            <div>
              <p className="text-left text-base font-medium">
                Selected Restaurant:
              </p>
              <p className="text-left text-base">{place.description}</p>
              {!existingId && (
                <button
                  onClick={() => {
                    setResult(null);
                    setPlace(null);
                  }}
                  className="text-sm text-fuviiblue underline text-left block mt-2"
                >
                  Change Restaurant
                </button>
              )}
            </div>
          ) : (
            <>
              <input
                type="text"
                //ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                //onFocus={handleFocus}
                placeholder="Enter Your Restaurant Name"
                className="px-4 py-4 rounded-xl border border-[#999999] outline-0 w-full"
              />
              {results.length > 0 && (
                <div className="w-full max-h-72 overflow-y-auto border border-[#999999] rounded-xl">
                  {results.map((item) => (
                    <div
                      key={item.place_id}
                      onClick={async () => {
                        setQuery("");
                        setPlace(item);
                        //setShowSignup(true);
                      }}
                      className="p-4 border-b border-[#999999] cursor-pointer hover:bg-gray-300 "
                    >
                      {item.description}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
          {!result?.title && (
            <button
              onClick={() => {
                if (!place) return;
                doGetKeywords();
              }}
              className="flex items-center justify-center px-10 py-2 bg-[#7061F0] text-white rounded-lg font-bold text-lg w-full"
            >
              Get Keywords for My Restaurant
            </button>
          )}
        </div>
        {result?.title && (
          <div className="mt-5">
            <div className="flex flex-row items-center w-full sm:max-w-[75%]">
              <h3 className="text-base flex-1">
                We have found <strong>{result.keywords.length} keywords</strong>{" "}
                for your restaurant.
              </h3>
              <button
                onClick={() => setShowAddCustomKeyword(true)}
                className="bg-fuviiblue text-sm font-medium text-white px-5 py-3 rounded-md"
              >
                Add Your Custom Keyword
              </button>
            </div>
            <div className="flex flex-col gap-5 mt-5">
              {[...customKeywords, ...result.keywords].map((keyword, index) => (
                <div key={index}>
                  <div className="border-solid border-[1px] border-[#ccc] rounded-md w-full sm:max-w-[75%] px-5 py-3 flex flex-row items-center gap-5">
                    <div className="flex-1">
                      {customKeywords.includes(keyword) && (
                        <p className="bg-black text-xs text-white w-fit px-3 py-1 rounded-md mb-1">
                          Added by you
                        </p>
                      )}
                      <p className="text-lg font-medium flex-1">{keyword}</p>
                      {selectedKeywords.includes(keyword) ? (
                        <button
                          onClick={() => doRemoveKeywordFromTarget(keyword)}
                          className="text-xs text-fuviired underline  mt-2 cursor-pointer"
                        >
                          Remove Keyword
                        </button>
                      ) : (
                        <button
                          onClick={() => doAddKeywordToTarget(keyword)}
                          className="text-xs text-fuviigreen underline mt-2 cursor-pointer"
                        >
                          Add this Keyword to My Target List
                        </button>
                      )}
                    </div>
                    <button
                      onClick={() => doAnalyseKeyword(keyword)}
                      className="text-base text-fuviiblue border-solid border-[1px] border-fuviiblue rounded-md px-5 py-3 cursor-pointer font-medium flex flex-col max-w-[50%]"
                    >
                      <span>Analyse Keyword</span>
                      <span className="text-xs text-black/40">
                        Get your Google ranking for this keyword & your
                        competitors rankings.
                      </span>
                    </button>
                  </div>
                  {competition?.[keyword] && (
                    <table className="w-full border-separate border-spacing-y-4 text-sm md:text-base">
                      <thead>
                        <tr>
                          <th className="text-left whitespace-nowrap px-4 py-2">
                            <div className="inline-flex items-center gap-1">
                              <span>Keyword</span>
                              <img
                                src="/images/i.png"
                                alt=""
                                className="w-3 h-3"
                              />
                            </div>
                          </th>
                          <th className="text-left whitespace-nowrap px-4 py-2">
                            <div className="inline-flex items-center gap-1">
                              <span>Your Rank</span>
                              <img
                                src="/images/i.png"
                                alt=""
                                className="w-3 h-3"
                              />
                            </div>
                          </th>
                          <th className="text-left whitespace-nowrap px-4 py-2">
                            <div className="inline-flex items-center gap-1">
                              <span>Competitor #1</span>
                              <img
                                src="/images/i.png"
                                alt=""
                                className="w-3 h-3"
                              />
                            </div>
                          </th>
                          <th className="text-left whitespace-nowrap px-4 py-2">
                            <div className="inline-flex items-center gap-1">
                              <span>Competitor #2</span>
                              <img
                                src="/images/i.png"
                                alt=""
                                className="w-3 h-3"
                              />
                            </div>
                          </th>
                          <th className="text-left whitespace-nowrap px-4 py-2">
                            <div className="inline-flex items-center gap-1">
                              <span>Competitor #3</span>
                              <img
                                src="/images/i.png"
                                alt=""
                                className="w-3 h-3"
                              />
                            </div>
                          </th>
                          <th className="text-left whitespace-nowrap px-4 py-2">
                            <div className="inline-flex items-center gap-1">
                              <span>Competitor #4</span>
                              <img
                                src="/images/i.png"
                                alt=""
                                className="w-3 h-3"
                              />
                            </div>
                          </th>
                          <th className="text-left whitespace-nowrap px-4 py-2">
                            <div className="inline-flex items-center gap-1">
                              <span>Competitor #5</span>
                              <img
                                src="/images/i.png"
                                alt=""
                                className="w-3 h-3"
                              />
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-[#ECEAFF] rounded-2xl">
                          <td className="px-5 py-2">
                            <div className="flex flex-col gap-1">
                              <span>{keyword}</span>
                            </div>
                          </td>
                          <td className="px-5 py-2 text-[#329552] font-bold">
                            {competition[keyword]?.my_rank}
                          </td>
                          {/* <td className="px-5 py-2">+$2.7K</td> */}
                          {competition[keyword]?.competitors.map(
                            (item, idx) => (
                              <td
                                key={idx}
                                className="px-5 py-2 text-black font-bold"
                              >
                                <p>{item.name}</p>
                                <p className="font-normal text-xs">
                                  {item.address}
                                </p>
                              </td>
                            )
                          )}
                        </tr>
                      </tbody>
                    </table>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ModalWindow
        showWindow={showAddCustomKeyword}
        onCloseWindow={() => setShowAddCustomKeyword(false)}
      >
        <div className="p-5">
          <h2 className="text-lg font-medium">Add Your Custom Keyword</h2>
          <div className="flex flex-row mt-5 gap-2">
            <input
              type="text"
              placeholder="Type your custom keyword"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              className="border-solid border-[1px] border-[#ccc] rounded-md text-base font-medium px-3 py-2.5 flex-1 sm:max-w-[50%]"
            />
            <button
              className="bg-fuviiblue text-white font-medium text-sm rounded-md px-5"
              onClick={async () => {
                if (!newKeyword || !restaurant || !place) return;
                setLoading(true);
                await saveKeywordAnalysis({
                  businessId: restaurant.brand.businessId,
                  placeId: place.place_id,
                  placeTitle: place.description,
                  placesInfo: result,
                  allKeywords: [
                    ...customKeywords,
                    newKeyword,
                    ...(result?.keywords ?? []),
                  ],
                });
                //loadSavedKeywordAnalysis();
                setCustomKeywords((prev) => [...prev, newKeyword]);
                setNewKeyword("");
                setLoading(false);
                setShowAddCustomKeyword(false);
              }}
            >
              Add My Custom Keyword
            </button>
          </div>
        </div>
      </ModalWindow>

      <Loading loading={loading} />
    </div>
  );
}
