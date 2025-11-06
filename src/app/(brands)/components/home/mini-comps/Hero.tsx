"use client";

import Image from "next/image";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

export default function Hero() {
  const { secondaryFont } = useFont();

  const fallbackHeroData = {
    layout: 7,
    header: "Welcome to your restaurant!",
    subHeader:
      "Step into a world of natural bliss and culinary delight at Haven Sampoorna, where each dish tells a story of fusion flavors. Experience the harmony of nature-inspired cuisine.",
    image:
      "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3a1a43c8a96d4d118e4fd9b37d595f33.jpg",
    images: [
      {
        id: 1,
        src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6369fce945434448a23f013a979dc6a9.jpg",
      },
      {
        id: 2,
        src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/528e508d467d49b5bfc8c63fa8e4a3be.jpg",
      },
      {
        id: 3,
        src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/4b77ad6dde634993a4f41f2deb5414eb.jpg",
      },
    ],
    buttons: [],
  };

  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const homepageHeroData = homepage?.data?.hero;

  const { layout, header, subHeader, image, images, buttons } = {
    ...fallbackHeroData,
    ...homepageHeroData,
  };

  return (
    <>
      {layout === 1 && (
        <div className="relative w-full h-screen">
          <Image
            fill
            src={image}
            alt="Testimonial Image"
            className="w-full h-full object-cover"
          />

          <div className="absolute top-36 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center text-white gap-3 w-full px-5">
            <div className="relative group">
              <h1
                className="text-3xl sm:text-4xl xl:text-5xl font-semibold text-center"
                dangerouslySetInnerHTML={{ __html: header }}
              />
            </div>
            <div className={`${secondaryFont.className} relative group`}>
              <h2
                className="text-md sm:text-lg font-semibold text-center max-w-4xl"
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
              {buttons.map((button: CustomButton) => (
                <div key={button.id} className="relative">
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
        </div>
      )}

      {layout === 2 && (
        <div className="relative w-full h-[450px] pb-5">
          <Image
            fill
            src={image}
            alt="Testimonial Image"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

          <div className="absolute inset-x-0 bottom-4 container mx-auto px-5 text-white flex flex-col gap-3">
            <div className="relative group">
              <p
                className="text-orange-400 text-md"
                dangerouslySetInnerHTML={{ __html: header }}
              />
            </div>
            <div className={`${secondaryFont.className} relative group`}>
              <p
                className="text-xl sm:text-2xl font-bold max-w-4xl"
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
            </div>
            <div className="flex flex-wrap items-start gap-4 py-3">
              {buttons.map((button: CustomButton) => (
                <div key={button.id} className="relative">
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
        </div>
      )}

      {layout === 3 && (
        <div className="relative w-full h-[550px] flex items-center justify-center">
          <Image
            fill
            src={image}
            alt="Testimonial Image"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

          <div className="absolute z-10 bg-black/10 backdrop-blur-md rounded-2xl p-6 text-center max-w-lg mx-auto">
            <div className="relative group">
              <h1
                className="text-orange-400 text-lg font-semibold"
                dangerouslySetInnerHTML={{ __html: header }}
              />
            </div>
            <div className={`${secondaryFont.className} relative group`}>
              <h2
                className="text-xl font-bold text-white mt-1"
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
              {buttons.map((button: CustomButton) => (
                <div
                  key={button.id}
                  className={`${secondaryFont.className} relative`}
                >
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
        </div>
      )}

      {layout === 4 && (
        <div className="relative w-full h-screen">
          <Image
            fill
            src={image}
            alt="Testimonial Image"
            className="w-full h-full object-cover"
          />

          <div className="bg-[var(--card)] text-[var(--card-text)] absolute top-28 sm:top-36 lg:top-40 left-9 sm:left-15 lg:left-20 flex flex-col items-start justify-start gap-3 w-[300px] sm:w-[450px] lg:w-[600px] py-10 rounded-2xl px-5">
            <div className="relative group">
              <h1
                className="text-3xl sm:text-4xl xl:text-5xl font-semibold"
                dangerouslySetInnerHTML={{ __html: header }}
              />
            </div>
            <div className={`${secondaryFont.className} relative group`}>
              <h2
                className="text-md sm:text-lg font-semibold"
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
              {buttons.map((button: CustomButton) => (
                <div key={button.id} className="relative">
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
          </div>
        </div>
      )}

      {layout === 5 && (
        <div className="relative w-full h-screen">
          <Image
            fill
            src={image}
            alt="Testimonial Image"
            className="w-full h-full object-cover"
          />

          <div className="text-white absolute top-28 sm:top-36 lg:top-40 left-9 sm:left-15 lg:left-20 flex flex-col items-start justify-start gap-3 w-[300px] sm:w-[450px] lg:w-[600px] py-10 rounded-4xl px-5 backdrop-blur-xs">
            <div className="relative group">
              <h1
                className="text-3xl sm:text-4xl xl:text-5xl font-semibold"
                dangerouslySetInnerHTML={{ __html: header }}
              />
            </div>
            <div className={`${secondaryFont.className} relative group`}>
              <h2
                className="text-md sm:text-lg font-semibold"
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
              {buttons.map((button: CustomButton) => (
                <div key={button.id} className="relative">
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
          </div>
        </div>
      )}

      {layout === 6 && (
        <div className="relative w-full h-screen">
          {/* <Image
                  fill
                  src={image}
                  alt="Testimonial Image"
                  className="w-full h-full object-cover"
              /> */}

          <div className="z-10 absolute inset-0 flex flex-col items-center justify-center text-white gap-3 w-full px-5">
            <div className="relative group border-b-2 pb-3">
              <h1
                className="text-3xl sm:text-4xl xl:text-5xl font-semibold text-center"
                dangerouslySetInnerHTML={{ __html: header }}
              />
            </div>
            <div className={`${secondaryFont.className} relative group`}>
              <h2
                className="text-md sm:text-lg font-medium text-center max-w-4xl"
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
              {buttons.map((button: CustomButton) => (
                <div
                  key={button.id}
                  className={`${secondaryFont.className} relative`}
                >
                  <a
                    style={{
                      backgroundColor:
                        button.buttonStyle === "filled"
                          ? button.bgColor
                          : "transparent",
                      color: button.textColor,
                      border:
                        button.buttonStyle === "bordered"
                          ? `2px solid ${button.textColor}`
                          : "none",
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
          </div>
          <div className="absolute inset-0 bg-green-600"></div>
        </div>
      )}

      {layout === 7 && (
        <div className="relative w-full h-[calc(100vh+125px)]">
          <div
            style={{
              background:
                "linear-gradient(to bottom, #2A514E 0%, #FFF9EF 100%)",
            }}
            className="absolute inset-0 group"
          ></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
            <div className="z-10 flex flex-col items-center justify-center text-white gap-3 w-full">
              <div className="relative group px-8">
                <div className="border-b pb-3">
                  <h1
                    className="text-3xl sm:text-4xl xl:text-5xl font-bold text-center"
                    dangerouslySetInnerHTML={{ __html: header }}
                  />
                </div>
              </div>
              <div className="relative group px-8">
                <h2
                  className={`${secondaryFont.className} text-md sm:text-lg font-medium text-center max-w-4xl`}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {buttons.map((button: CustomButton) => (
                  <div
                    key={button.id}
                    className={`${secondaryFont.className} relative`}
                  >
                    <a
                      style={{
                        backgroundColor:
                          button.buttonStyle === "filled"
                            ? button.bgColor
                            : "transparent",
                        color: button.textColor,
                        border:
                          button.buttonStyle === "bordered"
                            ? `2px solid ${button.textColor}`
                            : "none",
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
            </div>
            <div className="z-10 grid grid-cols-3 gap-2 sm:gap-3 md:gap-5 pt-5">
              {images.map((img: any, index: number) => {
                // Slightly tilt first and last image
                const rotation =
                  index === 0
                    ? "rotate-6"
                    : index === images.length - 1
                    ? "-rotate-6"
                    : "rotate-0";

                return (
                  <div
                    key={img.id}
                    className={`relative w-[110px] h-[150px] sm:w-[180px] sm:h-[250px] md:w-[220px] md:h-[300px] lg:w-[290px] lg:h-[350px] transform ${rotation} transition-transform duration-500`}
                  >
                    <Image
                      alt=""
                      src={img.src}
                      width={300}
                      height={500}
                      className="absolute inset-0 w-full h-full object-cover rounded-lg sm:rounded-xl lg:rounded-2xl shadow-xl"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {layout === 8 && (
        <div className="relative w-full py-14">
          <div className="relative bg-[var(--card)] inset-0 group "></div>

          <div className="relative inset-0 flex flex-col md:flex-row items-center justify-center px-5 sm:px-7 md:px-10 gap-5">
            <div className="flex flex-col items-start justify-start gap-3 md:w-1/2">
              <div className="relative group">
                <h1
                  className="text-3xl sm:text-4xl xl:text-5xl font-bold"
                  dangerouslySetInnerHTML={{ __html: header }}
                />
              </div>
              <div className="relative group">
                <h2
                  className={`${secondaryFont.className} text-md sm:text-lg font-medium`}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {buttons.map((button: CustomButton) => (
                  <div
                    key={button.id}
                    className={`${secondaryFont.className} relative`}
                  >
                    <a
                      style={{
                        backgroundColor:
                          button.buttonStyle === "filled"
                            ? button.bgColor
                            : "transparent",
                        color: button.textColor,
                        border:
                          button.buttonStyle === "bordered"
                            ? `2px solid ${button.textColor}`
                            : "none",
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
            </div>
            <div className="relative w-full h-[300px] md:w-1/2 md:h-7/10">
              <Image
                src={image}
                alt="Testimonial Image"
                width={500}
                height={500}
                className="absolute object-cover w-full h-full"
              />
            </div>
          </div>
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      )}

      {layout === 9 && (
        <div className="relative w-full py-14">
          <div className="relative bg-[var(--card)]  inset-0 group"></div>

          <div className="relative inset-0 flex flex-col md:flex-row items-center justify-center px-5 sm:px-7 md:px-10 gap-5">
            <div className="bg-[var(--button-bg)] text-[var(--button-text)] flex flex-col items-center justify-center text-center px-10 py-15 rounded-2xl gap-3 md:w-1/2">
              <div className="relative group">
                <h1
                  className="text-3xl sm:text-4xl xl:text-5xl font-bold"
                  dangerouslySetInnerHTML={{ __html: header }}
                />
              </div>
              <div className="relative group">
                <h2
                  className={`${secondaryFont.className} text-md sm:text-lg font-medium`}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {buttons.map((button: CustomButton) => (
                  <div
                    key={button.id}
                    className={`${secondaryFont.className} relative`}
                  >
                    <a
                      style={{
                        backgroundColor:
                          button.buttonStyle === "filled"
                            ? button.bgColor
                            : "transparent",
                        color: button.textColor,
                        border:
                          button.buttonStyle === "bordered"
                            ? `2px solid ${button.textColor}`
                            : "none",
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
            </div>
          </div>
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      )}

      {layout === 10 && (
        <div className="relative w-full h-[calc(100vh+50px)]">
          <div className="absolute bg-[var(--card)]  inset-0 group"></div>

          <div className="z-10 absolute inset-0 flex flex-col md:flex-row items-center justify-center px-5 sm:px-7 md:px-10 gap-5">
            <div className="relative w-full h-[300px] md:w-1/2 md:h-7/10">
              <Image
                src={image}
                alt="Testimonial Image"
                width={500}
                height={500}
                className="absolute object-cover w-full h-full"
              />
            </div>
            <div className="flex flex-col items-start justify-start text-white gap-3 md:w-1/2">
              <div className="relative group">
                <h1
                  className="text-3xl sm:text-4xl xl:text-5xl font-bold"
                  dangerouslySetInnerHTML={{ __html: header }}
                />
              </div>
              <div className="relative group">
                <h2
                  className={`${secondaryFont.className} text-md sm:text-lg font-medium`}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {buttons.map((button: CustomButton) => (
                  <div
                    key={button.id}
                    className={`${secondaryFont.className} relative`}
                  >
                    <a
                      style={{
                        backgroundColor:
                          button.buttonStyle === "filled"
                            ? button.bgColor
                            : "transparent",
                        color: button.textColor,
                        border:
                          button.buttonStyle === "bordered"
                            ? `2px solid ${button.textColor}`
                            : "none",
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
            </div>
          </div>
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      )}

      {layout === 11 && (
        <div className="relative w-full h-[calc(100vh+50px)]">
          <div className="absolute bg-[var(--card)]  inset-0 group"></div>

          <div className="z-10 absolute inset-0 flex flex-col md:flex-row items-center justify-center px-5 sm:px-7 md:px-10 md:gap-10">
            <div className="flex flex-col items-center justify-center text-center md:text-start md:items-start md:justify-start text-white gap-3 md:w-1/2">
              <div className="relative group">
                <h1
                  className="text-3xl sm:text-4xl xl:text-5xl font-bold"
                  dangerouslySetInnerHTML={{ __html: header }}
                />
              </div>
              <div className="relative group">
                <h2
                  className={`${secondaryFont.className} text-md sm:text-lg font-medium`}
                  dangerouslySetInnerHTML={{ __html: subHeader }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-">
                {buttons.map((button: CustomButton) => (
                  <div
                    key={button.id}
                    className={`${secondaryFont.className} relative`}
                  >
                    <a
                      style={{
                        backgroundColor:
                          button.buttonStyle === "filled"
                            ? button.bgColor
                            : "transparent",
                        color: button.textColor,
                        border:
                          button.buttonStyle === "bordered"
                            ? `2px solid ${button.textColor}`
                            : "none",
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
            </div>
            <div className="grid grid-cols-2 gap-x-1 sm:gap-x-2 w-full sm:w-auto pt-5 sm:pt-0">
              <div className="flex flex-col items-end justify-end gap-1 sm:gap-2 w-full sm:w-auto">
                {images.slice(0, 2).map((img: any) => (
                  <div
                    key={img.id}
                    className="relative aspect-square w-[75%] sm:w-[150px] md:w-[200px] lg:w-[250px] transform transition-transform duration-500"
                  >
                    <Image
                      alt=""
                      src={img.src}
                      width={300}
                      height={300}
                      className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-xl"
                    />
                  </div>
                ))}
              </div>
              <div className="relative row-span-2 w-[75%] sm:w-[150px] md:w-[200px] lg:w-[250px] h-full transform transition-transform duration-500">
                {images[2] && (
                  <Image
                    alt=""
                    src={images[2].src}
                    width={300}
                    height={600}
                    className="absolute inset-0 w-full h-full object-cover rounded-xl shadow-xl"
                  />
                )}
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      )}
    </>
  );
}
