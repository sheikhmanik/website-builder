import ContactUs from "../components/contact/ContactUs";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | My Restaurant",
  description: "Get in touch with us for reservations, inquiries, or any assistance you need. We are here to help you.",
  keywords: ["contact us", "restaurant contact", "email", "phone", "address", "reservations", "inquiries"],
  openGraph: {
    title: "Contact Us | My Restaurant",
    description: "Reach out for a delightful dining experience. Contact us via email, phone, or visit us at our restaurant.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f6cfa1232f34ae88eb7b9c84f51faed.jpg", // hero/contact image
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | My Restaurant",
    description: "Reach out for a delightful dining experience. Contact us via email, phone, or visit us at our restaurant.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f6cfa1232f34ae88eb7b9c84f51faed.jpg",
    ],
  },
};

export default function Contact() {
  return (
    <div className="">
      <ContactUs />
    </div>
  );
}
