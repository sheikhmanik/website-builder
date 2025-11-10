"use client";

import { sendCampaignLinkClicked } from "@/api";
import Loading from "@/components/shimmer_loading";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function RedirectToCampaign() {
  const payload = useSearchParams();
  const token = payload.get("t");

  const doUpdateCampaign = async () => {
    if (!token) return;
    const resp = await sendCampaignLinkClicked(token);
    if (resp?.redirectUrl) {
      document.location.href = resp?.redirectUrl;
    }
  };

  useEffect(() => {
    if (token) {
      doUpdateCampaign();
    }
  }, [token]);

  return <Loading />;
}
