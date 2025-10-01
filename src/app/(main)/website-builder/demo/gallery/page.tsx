import Gallery from "../components/gallery/Galleries";
import { Metadata } from "next";
import { galleryMetadata } from "../components/metadata/gallery";

export const metadata: Metadata = galleryMetadata;

export default function Contact() {
  return (
    <Gallery />
  )
}
