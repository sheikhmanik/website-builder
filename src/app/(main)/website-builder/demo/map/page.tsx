import Maps from "../components/map/Maps";
import { Metadata } from "next";
import { mapMetadata } from "../components/metadata/map";

export const metadata: Metadata = mapMetadata;

export default function Map() {
  return (
    <Maps />
  )
}
