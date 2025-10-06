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

export default function LayouFour() {
  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const sectionData = homepage?.data?.layout4;

  if (!sectionData) return null;

  const { imageSrc, texts, buttons } = sectionData;

  return (
    <div className="relative container mx-auto px-5 text-var(--text)">

      <div className="relative w-full h-30 md:h-40 rounded-lg overflow-hidden">
        <Image
          src={imageSrc}
          alt="Layout Image"
          fill
          className="object-cover"
        />
      </div>

      <div className="w-full flex flex-col text-start gap-1 mt-8">
        {texts?.map((t: any, index: number) => (
          <p
            key={index}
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
              backgroundColor: button.bgColor,
              color: button.textColor,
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