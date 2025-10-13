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

export default function LayoutOne() {
  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");

  // console.log(homepage?.data?.layout1);
  // console.log(homepage?.data?.layout2);
  // console.log(homepage?.data?.layout3);
  // console.log(homepage?.data?.layout4);

  const sectionData = homepage?.data?.layout1;

  if (!sectionData) return null;

  const { imageSrc, texts, buttons } = sectionData;

  return (
    <div className="relative text-var(--text)">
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
                backgroundColor: button.bgColor,
                color: button.textColor,
              }}
              className="px-4 py-2 rounded-md text-white font-medium shadow hover:opacity-90 transition cursor-pointer"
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
