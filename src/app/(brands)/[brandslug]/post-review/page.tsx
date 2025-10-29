"use client";
import { Suspense, use } from "react";
import PostFeedback from "./post_feedback";

export default function PostReviewPage({
  params,
}: {
  params: Promise<{ brandSlug: string }>;
}) {
  const { brandSlug } = use(params);

  return (
    <Suspense>
      <PostFeedback brandSlud={brandSlug} />
    </Suspense>
  );
}
