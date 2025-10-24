"use client";
import { Suspense } from "react";
import KeywordAnalisysForPlace from "./analysis";

export default function CampaignKeywordAnalysis() {
  return (
    <Suspense>
      <KeywordAnalisysForPlace />
    </Suspense>
  );
}
