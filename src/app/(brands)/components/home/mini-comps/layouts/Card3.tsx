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

export default function CardThree() {

  const { secondaryFont } = useFont();

  const fallbackCardThree = {
    imageSrc:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg",
    text: "Welcome to Gourmet Delight! Experience the finest dishes crafted from fresh, locally sourced ingredients. Our chefs bring passion and flavor to every plate.",
    buttons: [] as CustomButton[],
  };

  const { data, loading } = useWebsiteData();
  
  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const sectionData = homepage?.data?.card3;

  const { imageSrc, text, buttons } = { ...fallbackCardThree, ...sectionData };

  return (
    <div className={`${secondaryFont.className} relative container mx-auto`}>

      <div className="flex flex-col items-center justify-center">

      <div className="h-full relative group overflow-hidden flex items-center justify-center rounded-tl-4xl rounded-tr-4xl max-h-[300px] w-full">
        <Image
          src={imageSrc}
          alt="Layout Image"
          width={700}
          height={700}
          className="object-cover h-full w-full"
        />
      </div>
      <div
        className="h-full p-4 md:p-8 rounded-bl-4xl rounded-br-4xl flex items-center justify-center text-xl md:text-2xl bg-[var(--card)] text-[var(--card-text)] ">
        <div className="relative group">
          <p
            className="mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-start"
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