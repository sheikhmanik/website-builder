"use client";
import { Suspense } from "react";
import GbpSetup from "./gbp_setup";

export default function GbpSetupPage() {
  return (
    <Suspense>
      <GbpSetup />
    </Suspense>
  );
}
