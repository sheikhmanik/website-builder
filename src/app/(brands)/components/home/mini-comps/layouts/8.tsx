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

export default function LayoutEight() {

  const { secondaryFont } = useFont();
  
  const fallbackLayoutEightData = {
    imageSrc:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/dd7b0fd01d5f4ba3b8dfcb3f3f3a01fb.jpg",
    texts: [
      {
        id: 1,
        text: "Discover a world of inspiration and creativity. Showcase your best work and let your visuals speak louder than words.",
      },
      {
        id: 2,
        text: "Your story deserves to be seen — display your talent with elegance and clarity.",
      },
    ],
    buttons: [] as CustomButton[],
  };

  const { data, loading } = useWebsiteData();

  if (loading) return null;

  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");

  const sectionData = homepage?.data?.layout8;

  const { imageSrc, texts, buttons } = { ...fallbackLayoutEightData, ...sectionData };

  return (
    <div className={`${secondaryFont.className} relative text-[var(--text)]`}>
      {/* Text Section */}
      <div className="container mx-auto px-5 flex flex-col text-center max-w-3xl">
        {texts.map((t) => (
          <div key={t.id}>
            <p
              className={
                t.id === 1
                  ? "text-md sm:text-lg font-light uppercase"
                  : "text-3xl sm:text-5xl xl:text-6xl font-bold"
              }
              dangerouslySetInnerHTML={{ __html: t.text }}
            />
          </div>
        ))}
      </div>

      {/* Image Section */}
      <div className="relative w-[95%] mx-auto mt-6 md:mt-10 h-80 md:h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src={imageSrc}
          alt="Showcase Image"
          fill
          className="object-cover"
        />
      </div>

      {/* Buttons Section */}
      {buttons?.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-4 mt-6 px-5">
          {buttons.map((button: CustomButton) => (
            <div key={button.id}>
              <a
                style={{
                  backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                  color: button.textColor,
                  border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
                }}
                className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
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
      )}
    </div>
  );
}