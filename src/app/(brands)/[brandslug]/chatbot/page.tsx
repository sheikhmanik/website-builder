"use client";
import { use } from "react";

export default function ChatbotPage({
  params,
}: {
  params: Promise<{ brandSlug: string }>;
}) {
  const { brandSlug } = use(params);

  return (
    <div className="bg-[var(--background)] text-[var(--text)] h-dvh">
      <div className="relative container mx-auto pb-15 py-10 px-4 max-w-[1280px]">
        <h1 className="text-xl font-semibold">Welcome to Demo Restaurant</h1>
        <p className="w-[90%] sm:w-[50%] text-base mt-2">
          Chat with our smart assistant to book a table, place an online order,
          or get restaurant details such as menu, location, and timings — all in
          one place.
        </p>
      </div>
    </div>
  );
}
