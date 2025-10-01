import { Metadata } from "next";
import AboutUs from "../components/about/AboutUs";
import { aboutUsMetadata } from "../components/metadata/about";

export const metadata: Metadata = aboutUsMetadata;

export default function Contact() {
  return (
    <AboutUs />
  )
}
