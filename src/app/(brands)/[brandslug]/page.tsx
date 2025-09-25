"use client";

import React from "react";
import Homepage from "../components/home/Homepage";

export default function Home({
  params,
}: {
  params: Promise<{ brandslug: string }>;
}) {
  const payload = React.use(params);

  return (
    <div>
      <Homepage slug={payload.brandslug} />
    </div>
  );
}
