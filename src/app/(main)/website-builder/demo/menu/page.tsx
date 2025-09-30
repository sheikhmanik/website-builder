import Menus, { menuMetadata } from "../components/menu/Menus";
import { Metadata } from "next";

export const metadata: Metadata = menuMetadata;

export default function Contact() {
  return (
    <Menus />
  )
}
