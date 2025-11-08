"use client";
import { useEffect, useState } from "react";
import AiAgent1 from "./comps/AiAgent1";
import AiAgent2 from "./comps/AiAgent2";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import BounceLoading from "../bounce_loading";

export default function AiAgent() {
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
  const payload = useSearchParams();

  useEffect(() => {
    if (payload.get("place_id") && payload.get("description")) {
      setPlace({
        place_id: payload.get("place_id")!,
        description: payload.get("description")!,
      });
    }
  }, [payload]);

  useEffect(() => {
    if (!place) return;
    setLoading(true);
    doSavePlace();
  }, [place]);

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

  const doSavePlace = async () => {
    if (!place) return;
    setLoading(true);
    try {
      /*const { data } = await axios.get(
        `https://aiagent.fuvii.com/save-place-details?place_id=${place.place_id}`,
        {
          headers: { "ngrok-skip-browser-warning": "1" },
        }
      );

      // Analyze keywords
      const filename = data?.filename;
      //const filename = "place_16747910430417942352.json"; // For testing purpose, use static file
      if (filename) {
        setLoadText("Analyzing keywords...");
        const { data } = await axios.get(
          `https://aiagent.fuvii.com/generate-meta-tags?filename=${filename}`,
          {
            headers: { "ngrok-skip-browser-warning": "1" },
          }
        );*/

      setLoadText("Analyzing keywords. Please wait...");
      const { data: competitorsData } = await axios.get(
        //`https://aiagent.fuvii.com/key-competition?filename=${filename}&competitor_limit=5`,
        `https://aiagent.fuvii.com/pipeline?place_id=${place.place_id}`
      );

      setLoadText("Analyzing results...");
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

  return (
    <>
      <div className="space-y-30 pb-32">
        {place ? (
          <div className="container mx-auto p-5">
            <AiAgent2 result={result} place={place} />
          </div>
        ) : (
          <AiAgent1 setPlace={setPlace} />
        )}
      </div>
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
    </>
  );
}
