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

export default function LayouFive() {
  
  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const sectionData = homepage?.data?.layout5;

  if (!sectionData) return null;

  const { header, objects, buttons } = sectionData;

  return (
    <div className="relative container mx-auto px-5 text-[var(--text)]">

    <div className="flex flex-col w-full gap-8">

    <div className="flex items-center justify-center">
      <div className="relative group flex items-center justify-center">
        <p
          className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center lg:text-start"
          dangerouslySetInnerHTML={{ __html: header }}
        />
      </div>
    </div>

    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 text-start gap-5 sm:gap-10">
      {objects.map((object: {id: number, img: string, text: string}) => (
        <div key={object.id} className="flex flex-col gap-3">
          <div className="relative group w-full h-30 md:h-40 rounded-t-2xl overflow-hidden">
            <Image
              src={object.img}
              alt="Layout Image"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative group">
            <p
              className="mb-2 md:mb-4 text-start"
              dangerouslySetInnerHTML={{ __html: object.text }}
            />
          </div>
        </div>
      ))}
    </div>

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