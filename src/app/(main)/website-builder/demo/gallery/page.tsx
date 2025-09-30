import Gallery from "../components/gallery/Galleries";
import { Metadata } from "next";
import { galleryMetadata } from "../components/gallery/Hero";

export const metadata: Metadata = galleryMetadata;

export default function Contact() {
  return (
    <Gallery />
  )
}
