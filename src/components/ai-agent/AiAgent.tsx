"use client";
import { useEffect, useState } from "react";
import AiAgent1 from "./comps/AiAgent1";
import AiAgent2 from "./comps/AiAgent2";
import axios from "axios";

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
      primary_keywords: string[];
      long_tail_keywords: string[];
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

  useEffect(() => {
    if (!place) return;
    setLoading(true);
    doSavePlace(place);
  }, [place]);

  const doSavePlace = async (place: {
    description: string;
    place_id: string;
  }) => {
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

      setLoadText("Analyzing keywords...");
      const { data: competitorsData } = await axios.get(
        //`https://aiagent.fuvii.com/key-competition?filename=${filename}&competitor_limit=5`,
        `https://aiagent.fuvii.com/pipeline?place_id=${place.place_id}`,
        {
          headers: { "ngrok-skip-browser-warning": "1" },
        }
      );

      setLoadText("Analyzing results...");
      setResult({
        title: place.description,
        //keywords: competitorsData.primary_keywords,
        llm_info: competitorsData.llm_info,
        seo_keywords: competitorsData.seo_keywords,
        extracted_data: competitorsData.extracted_data,
        keywords: competitorsData.seo_keywords.primary_keywords,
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
          <AiAgent2 result={result} place={place} />
        ) : (
          <AiAgent1 setPlace={setPlace} />
        )}
      </div>
      {loading && (
        <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-12 rounded-lg shadow-lg flex flex-col items-center">
            <p className="text-lg font-semibold">{loadText}</p>
            <div className="loader mt-4"></div>
          </div>
        </div>
      )}
    </>
  );
}
