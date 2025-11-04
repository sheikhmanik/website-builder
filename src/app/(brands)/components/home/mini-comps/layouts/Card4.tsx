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

export default function CardFour() {

  const { secondaryFont } = useFont();

  const fallbackCardFour = {
    imageSrc:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg",
    text: "Welcome to Gourmet Delight! Experience the finest dishes crafted from fresh, locally sourced ingredients. Our chefs bring passion and flavor to every plate.",
    buttons: [] as CustomButton[],
  };

  const { data, loading } = useWebsiteData();
  
  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const sectionData = homepage?.data?.card4;

  const { imageSrc, text, buttons } = { ...fallbackCardFour, ...sectionData };

  return (
    <div className={`${secondaryFont.className} relative container mx-auto px-5`}>

      <div className="relative container mx-auto w-full min-h-[250px] flex items-center justify-center py-10">
        <Image
          fill
          src={imageSrc}
          alt="About Us"
          className="object-cover w-full h-full brightness-70 cursor-pointer rounded-2xl"
        />
        <div className="relative z-10 flex flex-col items-center text-center px-6 text-white">
          <div className="relative group">
            <p
              className="text-lg sm:text-xl mb-2 md:mb-4 text-center max-w-xl"
              dangerouslySetInnerHTML={{ __html: text }}
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-black/40 rounded-2xl group">
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-5">
        {buttons.map((button: CustomButton) => (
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