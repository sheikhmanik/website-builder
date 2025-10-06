"use client";

import Image from "next/image";
import { useWebsiteData } from "../../../store/WebsiteDataContext";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
};

export default function CardFour() {

  const { data, loading } = useWebsiteData();
  
  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const sectionData = homepage?.data?.card4;

  if (!sectionData) return null;

  const { imageSrc, text, buttons } = sectionData;

  return (
    <div className="relative container mx-auto">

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
                backgroundColor: button.bgColor,
                color: button.textColor,
              }}
              className="px-4 py-2 rounded-md text-white font-medium shadow hover:opacity-90 transition cursor-pointer"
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