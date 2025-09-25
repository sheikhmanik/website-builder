"use client";

import Homepage from "../components/home/Homepage";

export default function Home({ params }: { params: { brandslug: string } }) {
  return (
    <div>
      <Homepage slug={params.brandslug} />
    </div>
  );
}
