import ContactUs from "../components/contact/ContactUs";
import { Metadata } from "next";
import { contactMetadata } from "../components/metadata/contact";

export const metadata: Metadata = contactMetadata;

export default function Contact() {
  return (
    <ContactUs />
  )
}
