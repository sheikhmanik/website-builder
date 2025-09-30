import Maps from "../components/map/Maps";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find Us | My Restaurant",
  description: "Discover the location of our restaurant on the map. Plan your visit and experience our authentic flavors in person.",
  keywords: [
    "restaurant location", 
    "find us", 
    "map", 
    "address", 
    "directions", 
    "visit restaurant", 
    "restaurant map"
  ],
  openGraph: {
    title: "Find Us | My Restaurant",
    description: "Locate our restaurant and get directions easily. See all our addresses and plan your visit for a delightful dining experience.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c403455083d1429e8e3203cb7382dba9.jpg", // placeholder hero/map image
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Find Us | My Restaurant",
    description: "Locate our restaurant and get directions easily. See all our addresses and plan your visit for a delightful dining experience.",
    images: [
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c403455083d1429e8e3203cb7382dba9.jpg",
    ],
  },
};

export default function Map() {
  return (
    <div className="">
      <Maps />
    </div>
  );
}
