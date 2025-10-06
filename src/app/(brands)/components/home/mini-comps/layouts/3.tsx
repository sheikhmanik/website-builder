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

export default function LayoutThree() {
  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const sectionData = homepage?.data?.layout3;

  if (!sectionData) return null;

  const { imageSrc, texts, buttons } = sectionData;

  return (
    <div className="relative container mx-auto px-5 text-var(--text)">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">

        <div className="md:col-span-3 w-full flex flex-col items-center justify-center gap-1">
          {texts?.map((t: any, index: number) => (
            <div key={index} className="relative">
              <p
                className="mb-2 md:mb-4 text-start"
                dangerouslySetInnerHTML={{ __html: t.text }}
              />
            </div>
          ))}
        </div>

        <div className="md:col-span-2 relative w-full h-40 md:h-full rounded-lg overflow-hidden">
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
          </div>
        ))}
      </div>
    </div>
  );
}