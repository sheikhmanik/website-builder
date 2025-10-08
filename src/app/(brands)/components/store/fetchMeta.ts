"use server";

import axios from "axios";

export async function fetchMetadata(slug: string) {
  try {
    const res = await axios.post(
      "https://api.fuvii.com/website/content/get",
      {
        slug,
      },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    const navbar = res.data.find((s: any) => s.sectionName === "navbar");
    const navbarData = navbar?.data?.navbarData;

    if (!navbarData) {
      console.warn("[fetchMetadata] No metadata found");
      return null;
    }

    return navbarData.navbarItems;
  } catch (err) {
    console.error("[fetchMetadata] Error fetching metadata:", err);
    return null;
  }
}
