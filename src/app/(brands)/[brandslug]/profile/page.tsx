"use client";
import axios from "axios";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import Login from "../[city]/[slug]/order-online/components/login";
import ProfilePage from "@/components/profile-page/ProfilePage";

export default function LoginPage({
  params,
}: {
  params: Promise<{ brandslug: string }>;
}) {
  return (
    <div className="bg-[var(--background)]">
      <div className="w-full sm:max-w-[80%] mx-auto py-8">
        <ProfilePage params={params} />
      </div>
    </div>
  );
}
