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
import Link from "next/link";
import { format } from "date-fns";

export default function KeywordGrowthDashboard() {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<KeywordAnalysis[]>([]);
  const { restaurant } = useRestaurant();

  useEffect(() => {
    if (!restaurant) return;
    loadSavedKeywordAnalysis();
  }, [restaurant]);

  const loadSavedKeywordAnalysis = async () => {
    if (!restaurant) return;
    setLoading(true);
    try {
      const resp = await getKeywordAnalysis(restaurant.brand.businessId);
      setItems(resp);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const doRemoveKeyword = async (
    keyword: string,
    keywordAnalysisId: string
  ) => {
    if (!restaurant) return;
    const resp = confirm("Do you want to remove this keyword?");
    if (resp) {
      setLoading(true);
      try {
        // Save keyword
        await removeTargetKeyword({
          businessId: restaurant.brand.businessId,
          id: keywordAnalysisId,
          keyword,
        });
        loadSavedKeywordAnalysis();
        //loadSavedKeywordAnalysis();
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div>
      <div className="flex flex-row gap-3 items-center">
        <h2 className="text-xl font-semibold flex-1">
          Targetted Keywords Growth
        </h2>
        {/* <Link
          className="text-base text-fuviiblue border-solid border-[1px] border-fuviiblue px-5 py-2 rounded-md"
          href={"/dashboard/keyword-analysis/create"}
        >
          Add New Location / Business
        </Link> */}
      </div>
      <div className="mt-5 flex flex-col gap-8">
        {items.length == 0 && (
          <div>
            <p className="text-base">No items found at this moment.</p>
            <Link
              className="text-sm text-fuviiblue underline"
              href={"/dashboard/keyword-analysis/create"}
            >
              Click here to create a new keyword analysis
            </Link>
          </div>
        )}
        {items.map((item) => (
          <div
            key={item.id}
            className="border-solid border-[1px] border-[#ccc] rounded-lg p-5"
          >
            <h3 className="text-sm text-black/50">Keywords Growth For</h3>
            <p className="text-base">{item.placeTitle}</p>
            <div className="mt-5">
              <h4 className="text-sm font-medium underline">
                Selected / Target Keywords:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                {item.TargetKeywords.map((t) => (
                  <div
                    key={t.id}
                    className="border-solid border-[1px] border-[#ccc] rounded-lg px-5 py-3"
                  >
                    <p className="text-xs">Keyword:</p>
                    <p className="font-medium text-lg">{t.keyword}</p>
                    {/* <button
                      className="text-xs text-fuviiblue underline cursor-pointer"
                      onClick={() => doRemoveKeyword(t.keyword, item.id)}
                    >
                      Delete this keyword
                    </button> */}
                    <div className="flex flex-row mt-2 gap-5">
                      <div className="border-solid border-[1px] border-fuviiblue rounded-md p-5">
                        <h4 className="text-sm">
                          Google rank on{" "}
                          <strong>
                            {format(new Date(t.analysedOn), "dd-MM-yyyy")}
                          </strong>
                        </h4>
                        <p className="text-xl font-medium">
                          {t.startRank == 0 ? "Not in top 20" : t.startRank}
                        </p>
                      </div>
                      <div className="border-solid border-[1px] border-fuviiblue rounded-md p-5">
                        <h4 className="text-sm">Your current Google Rank</h4>
                        <p className="text-xl font-medium">
                          {t.currentRank == 0 ? "Not Available" : t.currentRank}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href={"/dashboard/keyword-analysis/create?id=" + item.id}
                className="text-base text-fuviiblue underline inline-block mt-3"
              >
                Add More Target Keywords
              </Link>
            </div>
          </div>
        ))}
      </div>
      <Loading loading={loading} />
    </div>
  );
}
