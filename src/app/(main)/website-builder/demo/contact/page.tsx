import ContactUs, { contactMetadata } from "../components/contact/ContactUs";
import { Metadata } from "next";

export const metadata: Metadata = contactMetadata;

export default function Contact() {
  return (
    <ContactUs />
  )
}
