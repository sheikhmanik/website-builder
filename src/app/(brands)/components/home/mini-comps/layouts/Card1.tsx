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

export default function CardOne() {

  const { secondaryFont } = useFont();

  const fallbackCardOne = {
    imageSrc: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg",
    text: "Welcome to Gourmet Delight! Experience the finest dishes crafted from fresh, locally sourced ingredients. Our chefs bring passion and flavor to every plate.",
    buttons: [] as CustomButton[],
  };

  const { data, loading } = useWebsiteData();
  
  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const sectionData = homepage?.data?.card1;

  const { imageSrc, text, buttons } = { ...fallbackCardOne, ...sectionData };

  return (
    <div className={`${secondaryFont.className} relative container mx-auto`}>

      <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-center">
        <div className="h-full relative group overflow-hidden flex items-center justify-center rounded-tl-4xl">
          <Image
            src={imageSrc}
            alt="Layout Image"
            width={700}
            height={700}
            className="md:absolute object-cover h-[250px] md:h-full w-full"
          />
        </div>
        <div className="bg-[var(--card)] text-[var(--card-text)] h-full p-4 md:p-8 rounded-br-4xl flex items-center justify-center text-xl md:text-2xl">
          <div className="relative group">
            <p
              className="mb-2 md:mb-4 text-start"
              dangerouslySetInnerHTML={{ __html: text }}
            />
          </div>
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