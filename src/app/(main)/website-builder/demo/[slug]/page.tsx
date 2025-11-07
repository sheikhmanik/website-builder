"use client";

import { useParams } from "next/navigation";
import Hero from "./comps/Hero";
import { useWebsiteHistory } from "../components/store/websiteHistory";
import axios from "axios";
import { useEffect, useState } from "react";
import CompOne from "./comps/Comp1";

export default function DynamicPage() {
  
  const { slug } = useParams();
  const pageSlug = Array.isArray(slug) ? slug[0] : slug ?? "";

  const [pageData, setPageData] = useState<any>();

  // const { current } = useWebsiteHistory();
  // const Page = current?.find((section: any) => section.sectionName.toLowerCase() === pageSlug?.toLowerCase());
  // const HERO = Page?.data?.data?.Hero;
  // const COMP1 = Page?.data?.data?.Comp1;
  
  useEffect(() => {
    async function fetchPageData() {
      try {
        const slug = window.localStorage.getItem("website_slug");
        const res = await axios.post(
          "https://api.fuvii.com/website/draft/get", { slug }, {
            headers: { "Content-Type": "application/json" },
          }
        );
        
        const PAGE = res.data?.find((page: any) => page.sectionName.toLowerCase() === pageSlug?.toLowerCase())?.data?.data;
        if (PAGE) setPageData(PAGE);

      } catch {
        console.error("Error fetching page data.");
      }
    }
    fetchPageData();
  }, [pageSlug]);

  if (!pageData) {
    return (
      <div className="p-10 text-center self-center w-full py-20">
        Page not found or has been deleted.
      </div>
    );
  }

  return (
    <div>
      <Hero PageName={pageSlug} HeroData={pageData.Hero} />
      <CompOne PageName={pageSlug} Comp1={pageData.Comp1} />
    </div>
  );
}
