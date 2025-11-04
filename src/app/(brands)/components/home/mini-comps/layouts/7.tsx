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

export default function LayouSeven() {

  const { secondaryFont } = useFont();
  
  const fallbackData = {
    header: "Delicious Indian Cuisine!",
    objects: [
      {
        id: 1,
        itemName: "Butter Chicken",
        itemText:
          "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
      },
      {
        id: 2,
        itemName: "Paneer Tikka Masala",
        itemText:
          "Enjoy our cozy ambiance and friendly service, perfect for family dinners, romantic evenings, or casual hangouts with friends. Book your table today!",
      },
      {
        id: 3,
        itemName: "Biriyani Feast",
        itemText:
          "From mouth-watering appetizers to decadent desserts, our menu has something for every food lover. Join us for a culinary journey you won't forget.",
      },
    ],
    buttons: [] as CustomButton[],
  };
  
  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const sectionData = homepage?.data?.layout7;

  const { header, objects, buttons } = { ...fallbackData, ...sectionData };

  return (
    <div className={`${secondaryFont.className} relative container mx-auto px-5 text-[var(--text)]`}>

    <div className="flex flex-col w-full gap-8">

    <div className="flex items-center justify-center">
      <div className="relative group flex items-center justify-center">
        <p
          className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center lg:text-start"
          dangerouslySetInnerHTML={{ __html: header }}
        />
      </div>
    </div>

    <div className="flex items-center justify-center">
      <div className="w-full flex flex-col items-start justify-start max-w-xl text-start gap-5 sm:gap-10">
        {objects.map((object: any, index: number) => (
          <div key={object.id} className="flex flex-col gap-3">
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <button
                className="px-4 py-2 text-xl font-bold rounded-md bg-[var(--button-bg)] text-[var(--button-text)]"
              >
                {index + 1}
              </button>
              <div className="flex flex-col justify-start">
                <div className="relative group">
                  <p
                    className="text-start text-xl font-semibold"
                    dangerouslySetInnerHTML={{ __html: object.itemName }}
                  />
                </div>
                <div className="relative group">
                  <p
                    className="text-start"
                    dangerouslySetInnerHTML={{ __html: object.itemText }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-5">
        {buttons?.map((button: CustomButton) => (
          <a
            key={button.id}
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
        ))}
      </div>
    </div>
  );
}
