"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

export default function DynamicPage() {
  const { slug } = useParams();
  const [pageData, setPageData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchPageData = async () => {
      try {
        const websiteSlug = window.localStorage.getItem("website_slug");
        if (!websiteSlug) return;

        // ✅ Correct API payload
        const res = await axios.post(
          "https://api.fuvii.com/website/draft/get",
          { slug: websiteSlug },
          { headers: { "Content-Type": "application/json" } }
        );

        // Find the "pages" section
        const pagesSection = res.data?.find(
          (section: any) => section.sectionName === "pages"
        );

        // ✅ Match using page.name converted to slug
        const foundPage = pagesSection?.data?.find(
          (page: any) =>
            page.page?.toLowerCase().replace(/\s+/g, "-") ===
            slug.toLowerCase()
        );

        if (foundPage) {
          setPageData(foundPage.data);
        } else {
          setPageData(null);
        }
      } catch (error) {
        console.error("Failed to fetch page data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPageData();
  }, [slug]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  if (!pageData) {
    return (
      <div className="p-10 text-center text-red-600">
        Page not found or has been deleted.
      </div>
    );
  }

  return (
    <div className="py-20 px-5 max-w-3xl container mx-auto">
      <h1 className="text-3xl font-bold mb-2">{pageData.title}</h1>
      <p className="text-gray-500 mb-4">{pageData.description}</p>

      <div className="mt-10 border-t pt-4">
        <p className="text-sm text-gray-400">
          Keywords: {pageData.keywords || "None"}
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Created at: {new Date(pageData.createdAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
}