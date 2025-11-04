"use client";

import Image from "next/image";
import { useWebsiteData } from "../../../store/WebsiteDataContext";
import { useFont } from "../../../store/FontContext";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

export default function LayouFive() {

  const { secondaryFont } = useFont();

  const fallbackData = {
    header: "Welcome and enjoy our delicious meals!",
    objects: [
      {
        id: 1,
        img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/114c08760576420dbba802ef42b15c18.jpg",
        text: "Welcome to Gourmet Delight! Experience the finest dishes crafted from fresh, locally sourced ingredients. Our chefs bring passion and flavor to every plate.",
      },
      {
        id: 2,
        img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/5eef88dc893a46ef85756f96e9a79c72.jpg",
        text: "From mouth-watering appetizers to decadent desserts, our menu has something for every food lover. Join us for a culinary journey you won't forget.",
      },
      {
        id: 3,
        img: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/52a7de495c9d405993e6c2799705ea8c.jpg",
        text: "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
      },
    ],
    buttons: [] as CustomButton[],
  };
  
  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const sectionData = homepage?.data?.layout5;

  const { header, objects, buttons } = { ...fallbackData, ...sectionData };

  return (
    <div className={`${secondaryFont.className} relative container mx-auto px-5 text-[var(--text)]`}>

    <div className="flex flex-col w-full gap-8">

    <div className="flex items-center justify-center">
      <div className="relative group flex items-center justify-center">
        <p
          className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center lg:text-start"
          dangerouslySetInnerHTML={{ __html: header }}
        />
      </div>
    </div>

    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 text-start gap-5 sm:gap-10">
      {objects.map((object: {id: number, img: string, text: string}) => (
        <div key={object.id} className="flex flex-col gap-3">
          <div className="relative group w-full h-30 md:h-40 rounded-t-2xl overflow-hidden">
            <Image
              src={object.img}
              alt="Layout Image"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative group">
            <p
              className="mb-2 md:mb-4 text-start"
              dangerouslySetInnerHTML={{ __html: object.text }}
            />
          </div>
        </div>
      ))}
    </div>

    </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-5">
        {buttons?.map((button: CustomButton) => (
          <a
            key={button.id}
            style={{
              backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
              color: button.textColor,
              border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
            }}
            className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
            href={button.url.startsWith("http://") || button.url.startsWith("https://") ? button.url : `https://${button.url}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {button.text}
          </a>
        ))}
      </div>
    </div>
  );
}