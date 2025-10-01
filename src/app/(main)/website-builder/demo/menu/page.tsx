import Menus from "../components/menu/Menus";
import { Metadata } from "next";
import { menuMetadata } from "../components/metadata/menu";

export const metadata: Metadata = menuMetadata;

export default function Contact() {
  return (
    <Menus />
  )
}
