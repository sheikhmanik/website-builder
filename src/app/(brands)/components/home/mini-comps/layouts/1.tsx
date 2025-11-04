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

export default function LayoutOne() {

  const { secondaryFont } = useFont();

  const fallbackLayoutOneData = {
    imageSrc:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg",
    texts: [
      {
        id: 1,
        text: "Welcome to Gourmet Delight! Experience the finest dishes crafted from fresh, locally sourced ingredients. Our chefs bring passion and flavor to every plate.",
      },
      {
        id: 2,
        text: "From mouth-watering appetizers to decadent desserts, our menu has something for every food lover. Join us for a culinary journey you won't forget.",
      },
      {
        id: 3,
        text: "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
      },
    ],
    buttons: [] as CustomButton[],
  };

  const { data, loading } = useWebsiteData();

  if (loading) return null;
  
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");

  const sectionData = homepage?.data?.layout1;

  const { imageSrc, texts, buttons } = { ...fallbackLayoutOneData, ...sectionData };

  return (
    <div className={`${secondaryFont.className} relative text-var(--text)`}>
      <div className="flex flex-col items-center justify-center gap-8">
        <div className="relative group w-full h-40 md:h-60 overflow-hidden">
          <Image
            src={imageSrc}
            alt="Layout Image"
            fill
            className="object-cover"
          />
        </div>

        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-1 md:gap-10 w-full">
          {texts.map((t: any) => (
            <div key={t.id} className="relative group">
              <p
                className="text-start"
                dangerouslySetInnerHTML={{ __html: t.text }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-5 px-5">
        {buttons?.map((button: CustomButton) => (
          <div key={button.id} className="relative">
            <a
              style={{
                backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                color: button.textColor,
                border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
              }}
              className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
              href={
                button.url.startsWith("http://") ||
                button.url.startsWith("https://")
                  ? button.url
                  : `https://${button.url}`
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              {button.text}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
