import Maps, { mapMetadata } from "../components/map/Maps";
import { Metadata } from "next";

export const metadata: Metadata = mapMetadata;

export default function Map() {
  return (
    <Maps />
  )
}
