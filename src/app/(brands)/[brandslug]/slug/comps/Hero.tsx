"use client";

import { useFont } from "@/app/(brands)/components/store/FontContext";
import { useWebsiteData } from "@/app/(brands)/components/store/WebsiteDataContext";

const fallbackData = {
  layout: 3,
  header: "New page",
  subHeader: "Welcome to new page",
  heroImg: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/115f7b0b3e794bee88ce5cb7afde54fe.jpg",
}

export default function Hero({ PageName }: { PageName: string }) {

  const { secondaryFont } = useFont();
  
  const { data, loading } = useWebsiteData();

  if (loading) return null;
  
  if (!data) return <p>No data available</p>;

  const PAGE = data.find((s: any) => s.sectionName.toLowerCase() === PageName.toLowerCase())?.data.data;
  
  const Hero = PAGE?.Hero;

  const { layout, header, subHeader, heroImg } = {...fallbackData, ...Hero };

  return (
    <div className="relative">

      {layout === 1 && (
        <div className="relative w-full h-[350px]">
          <img
            src={heroImg}
            alt="Testimonial Image"
            className="w-full h-full object-cover border-b-2"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"></div>

          <div className="absolute container mx-auto inset-0 flex flex-col items-start justify-center text-white gap-2 sm:gap-3 px-5">
            <h1
              className="text-orange-400 text-md "
              dangerouslySetInnerHTML={{ __html: header }}
            />
            <h2
              className={`${secondaryFont.className} text-2xl sm:text-3xl font-bold max-w-sm`}
              dangerouslySetInnerHTML={{ __html: subHeader }}
            />
          </div>
        </div>
      )}

      {layout === 2 && (
        <div className="relative w-full h-[350px]">
          <img
            src={heroImg}
            alt="Testimonial Image"
            className="w-full h-full object-cover border-b-2 border-orange-300"
          />

          <div className="absolute container mx-auto inset-0 flex items-center justify-center">
            <div className="bg-black/50 backdrop-blur-sm text-white max-w-md px-5 py-4">
              <div className="flex">
                <h1
                  className="text-sm uppercase tracking-widest text-orange-300 "
                  dangerouslySetInnerHTML={{ __html: header }}
                />
              </div>
              <h2
                className={`${secondaryFont.className} text-2xl sm:text-3xl font-bold mb-4`}
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
            </div>
          </div>
        </div>
      )}

      {layout === 3 && (
        <div className="relative w-full h-screen">
          <img
            src={heroImg}
            alt="Testimonial Image"
            className="w-full h-full object-cover border-b-2 border-orange-300"
          />
          <div className="absolute inset-0 bg-black/50"></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3">
            <h1
              className="text-orange-300 text-center "
              dangerouslySetInnerHTML={{ __html: header }}
            />
            <h2
              className={`${secondaryFont.className} text-2xl sm:text-3xl font-bold max-w-sm text-center`}
              dangerouslySetInnerHTML={{ __html: subHeader }}
            />
          </div>
        </div>
      )}

    </div>
  );
}
