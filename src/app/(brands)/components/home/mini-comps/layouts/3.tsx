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

export default function LayoutThree() {

  const { secondaryFont } = useFont();

  const fallbackLayoutThreeData = {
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
  
  const sectionData = homepage?.data?.layout3;

  const { imageSrc, texts, buttons } = { ...fallbackLayoutThreeData, ...sectionData };

  return (
    <div className={`${secondaryFont.className} relative container mx-auto px-5 text-var(--text)`}>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">

        <div className="md:col-span-3 w-full flex flex-col items-center justify-center gap-1">
          {texts?.map((t: any) => (
            <div key={t.id} className="relative">
              <p
                className="mb-2 md:mb-4 text-start"
                dangerouslySetInnerHTML={{ __html: t.text }}
              />
            </div>
          ))}
        </div>

        <div className="md:col-span-2 relative w-full h-40 md:h-full overflow-hidden">
          <Image
            src={imageSrc}
            alt="Layout Image"
            fill
            className="object-cover"
          />
        </div>

      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-5">
        {buttons?.map((button: CustomButton) => (
          <div key={button.id} className="relative">
            <a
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
          </div>
        ))}
      </div>
    </div>
  );
}