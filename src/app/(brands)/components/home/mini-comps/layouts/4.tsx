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

export default function LayouFour() {

  const { secondaryFont } = useFont();

  const fallbackLayoutFourData = {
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
  const sectionData = homepage?.data?.layout4;

  const { imageSrc, texts, buttons } = { ...fallbackLayoutFourData, ...sectionData };

  return (
    <div className={`${secondaryFont.className} relative text-var(--text)`}>

      <div className="relative w-full h-40 md:h-60 overflow-hidden">
        <Image
          src={imageSrc}
          alt="Layout Image"
          fill
          className="object-cover"
        />
      </div>

      <div className="container mx-auto w-full flex flex-col text-start gap-1 mt-8 px-5">
        {texts?.map((t: any) => (
          <p
            key={t.id}
            className="mb-2 md:mb-4 text-start"
            dangerouslySetInnerHTML={{ __html: t.text }}
          />
        ))}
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