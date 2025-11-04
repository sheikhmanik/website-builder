"use client";

import { useParams } from "next/navigation";
import { usePages } from "../components/store/usePages";

export default function DynamicPage() {
  const { slug } = useParams();
  const { pages } = usePages();

  const page = pages.find((p) => p.slug === slug);

  if (!page) {
    return (
      <div className="p-10 text-center text-gray-500">
        <h2 className="text-xl font-semibold">Page not found</h2>
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">{page.title}</h1>
      <div>{page.content || "This page is empty."}</div>
    </div>
  );
}