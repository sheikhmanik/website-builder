"use client";

import { useFont } from "@/app/(brands)/components/store/FontContext";
import { useWebsiteData } from "@/app/(brands)/components/store/WebsiteDataContext";
import Image from "next/image";

const fallbackData = {
  layout: 1,
  header: "Echoes Beyond the Horizon",
  subHeader:
    "No one remembers when the signal first appeared — faint, rhythmic, and older than language itself. Some say it’s a call, others think it’s a memory of something that never happened.",
  image:
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/450466fbbc4247bab020f44c4d8570b8.jpg",
  foundingHeader: "The Awakening of Dust",
  foundingStory1:
    "In the forgotten district of Vehlis, long after the skies turned copper, a handful of wanderers gathered around an obsidian monument humming with static. They claimed the monument responded to thought — bending faint echoes of time into visible strands of light. No record remains of their language, but the inscriptions left behind seem to describe a moment where silence itself began to pulse.",
  foundingStory2:
    "Centuries later, explorers rediscovered the monument buried beneath glass dunes. When they touched its surface, the surrounding air resonated with patterns identical to a heartbeat. Some believed it was the world’s memory rebooting — others, that something ancient was finally waking. Whatever it was, the story of Vehlis became the first known trace of the Resonant Age — an age where even shadows could dream.",
};

export default function AboutUsFetch({ PageName }: { PageName: string }) {

    const { secondaryFont } = useFont();

    const { data, loading } = useWebsiteData();

    if (loading) return null;

    const PAGE = data.find((s: any) => s.sectionName.toLowerCase() === PageName.toLowerCase())?.data.data;
  
    const COMP1 = PAGE?.Comp1;

    const {
        layout,
        header,
        subHeader,
        image,
        foundingHeader,
        foundingStory1,
        foundingStory2,
    } = { ...fallbackData, ...COMP1 };

  return (
    <div className="bg-[var(--background)] text-[var(--text)] pt-10">
      <div className="relative container mx-auto pb-15 py-15 px-4 max-w-[1280px]">
      
      {layout === 1 && (
          <>
          <div className="relative w-full min-h-[400px] flex items-center justify-center py-10">
              {image && (
                  <Image
                      fill
                      src={image}
                      alt="Contact Us"
                      className="object-cover w-full h-full brightness-70 cursor-pointer rounded-2xl"
                      onClick={() => document.getElementById("imageUpload")?.click()}
                  />
              )}
              <div className="relative z-10 flex flex-col items-center text-center px-6">
                  <p
                      className="text-3xl text-white sm:text-4xl font-bold mb-2 md:mb-4 text-center"
                      dangerouslySetInnerHTML={{ __html: header }}
                  />
                  <p
                      className={`${secondaryFont.className} text-lg text-white sm:text-xl mb-2 md:mb-4  text-center max-w-2xl`}
                      dangerouslySetInnerHTML={{ __html: subHeader }}
                  />
              </div>
              <div className="absolute inset-0 bg-black/40 rounded-2xl"/>
          </div>
          <div className="mt-20 my-12 px-10 py-14 rounded-3xl shadow-lg mx-auto bg-[var(--card)] text-[var(--card-text)] ">
              <div className="relative group">
                  <h2
                      className="text-3xl font-bold text-center mb-8"
                      dangerouslySetInnerHTML={{ __html: foundingHeader }}
                  />
              </div>
              <div className={`${secondaryFont.className} border-l-4 border-orange-500 pl-8 space-y-12`}>
                  <div className="p-4 bg-black/5 rounded-xl">
                      <div className="relative group">
                          <p
                              className="leading-relaxed"
                              dangerouslySetInnerHTML={{ __html: foundingStory1 }}
                          />
                      </div>
                  </div>
                  <div className="p-4 bg-black/5 rounded-xl">
                      <div className="relative group">
                          <p
                              className="leading-relaxed"
                              dangerouslySetInnerHTML={{ __html: foundingStory2 }}
                          />
                      </div>
                  </div>
              </div>
          </div>
          </>
      )}

      {layout === 2 && (
          <>
          <div className="flex flex-col lg:flex-row items-center gap-10">
              <div className="flex-1 h-full">
                  <div className="flex flex-col items-center lg:items-start justify-center">
                      <p
                          className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4  text-center lg:text-start"
                          dangerouslySetInnerHTML={{ __html: header }}
                      />
                      <p
                          className={`${secondaryFont.className} text-lg sm:text-xl mb-2 md:mb-4  text-center lg:text-start`}
                          dangerouslySetInnerHTML={{ __html: subHeader }}
                      />
                  </div>
              </div>
              <div className="w-full flex-1 relative overflow-hidden min-h-[300px] lg:min-h-[400px]">
                  {image && (
                      <Image
                          fill
                          src={image}
                          alt="Contact Us"
                          className="w-full h-full object-cover"
                      />
                  )}
              </div>
          </div>
          <div
              className="mt-20 my-12 px-6 py-10 rounded-2xl shadow-lg w-full mx-auto bg-[var(--card)] text-[var(--card-text)]">
              <div className="relative group">
                  <h2
                      className="text-3xl font-bold text-center mb-8"
                      dangerouslySetInnerHTML={{ __html: foundingHeader }}
                  />
              </div>

              <div className={`${secondaryFont.className} bg-black/5 mb-8 p-6 rounded-lg shadow-inner hover:shadow-md transition-shadow`}
              >
                  <div className="relative group">
                      <p
                          className="leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: foundingStory1 }}
                      />
                  </div>
              </div>

              <div className={`${secondaryFont.className} bg-black/5 p-6 rounded-lg shadow-inner hover:shadow-md transition-shadow`}
              >
                  <div className="relative group">
                      <p
                          className="leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: foundingStory2 }}
                      />
                  </div>
              </div>
          </div>
          </>
      )}
      
      {layout === 3 && (
          <>
          <div className="flex flex-col items-stretch lg:flex-row gap-10">
              <div className="flex-1 relative overflow-hidden min-h-[400px]">
                  {image && (
                      <Image
                          fill
                          src={image}
                          alt="About Us"
                          className="w-full h-full object-cover"
                      />
                  )}
              </div>
              <div className="flex-1 h-full">
                  <div className="flex flex-col items-center lg:items-start justify-center">
                      <p
                          className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4  text-center lg:text-start"
                          dangerouslySetInnerHTML={{ __html: header }}
                      />
                      <p
                          className={`${secondaryFont.className} text-lg sm:text-xl mb-2 md:mb-4  text-center lg:text-start`}
                          dangerouslySetInnerHTML={{ __html: subHeader }}
                      />
                  </div>
              </div>
          </div>
          <div className="mt-20 my-12 px-10 py-14 rounded-3xl shadow-lg mx-auto bg-[var(--card)] text-[var(--card-text)] ">
              <div className="relative group">
                  <h2
                      className="text-3xl font-bold text-center mb-8"
                      dangerouslySetInnerHTML={{ __html: foundingHeader }}
                  />
              </div>
              <div className={`${secondaryFont.className} border-l-4 border-orange-500 pl-8 space-y-12`}>
                  <div className="p-4 bg-black/5 rounded-xl">
                      <div className="relative group">
                          <p
                              className="leading-relaxed"
                              dangerouslySetInnerHTML={{ __html: foundingStory1 }}
                          />
                      </div>
                  </div>
                  <div className="p-4 bg-black/5 rounded-xl">
                      <div className="relative group">
                          <p
                              className="leading-relaxed"
                              dangerouslySetInnerHTML={{ __html: foundingStory2 }}
                          />
                      </div>
                  </div>
              </div>
          </div>
          </>
      )}

      </div>
    </div>
  );
}
