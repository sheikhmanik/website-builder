import Homepage from "./components/home/Homepage";
import { Metadata } from "next";
import { homepageMetadata } from "./components/metadata/homepage";

export const metadata: Metadata = homepageMetadata;

export default function Home() {
  return <Homepage />;
}
