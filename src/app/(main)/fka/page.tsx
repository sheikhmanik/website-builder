"use client";
import { Suspense } from "react";
import RedirectToCampaign from "./redirect_campaign";

export default function CampaignKeywordAnalysis() {
  return (
    <Suspense>
      <RedirectToCampaign />
    </Suspense>
  );
}
