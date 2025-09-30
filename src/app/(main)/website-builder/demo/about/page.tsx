import { Metadata } from "next";
import AboutUs, { aboutUsMetadata } from "../components/about/AboutUs";

export const metadata: Metadata = aboutUsMetadata;

export default function Contact() {
  return (
    <AboutUs />
  )
}
