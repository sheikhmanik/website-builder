"use client";
import { Suspense } from "react";
import KeywordAnalisysReport from "./analysis_report";

export default function CampaignKeywordAnalysis() {
  return (
    <Suspense>
      <KeywordAnalisysReport />
    </Suspense>
  );
}
