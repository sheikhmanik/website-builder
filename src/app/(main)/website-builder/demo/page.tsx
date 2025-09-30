import Homepage from "./components/home/Homepage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Build Your Website | Fuvii Website Builder",
  description:
    "Create stunning websites easily with Fuvii. Add sections, edit content, and design your homepage with our website builder.",
  keywords: [
    "website builder",
    "homepage editor",
    "create website",
    "Fuvii",
    "drag and drop website",
    "website templates",
  ],
  openGraph: {
    title: "Build Your Website | Fuvii Website Builder",
    description:
      "Design and customize your website easily. Add sections, modify content, and launch your website with Fuvii.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Build Your Website | Fuvii Website Builder",
    description:
      "Easily design and customize your website with Fuvii. Drag, drop, and edit sections in your homepage.",
  },
};

export default function Home() {
  return <Homepage />;
}
