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

export default function HomeAbout() {

    const { secondaryFont } = useFont();

    const fallbackData = {
        layout: 4,
        header: "About Us",
        subHeader: "Haven offers a delightful vegetarian dining experience, blending global flavours in an elegant and comfortable setting We began our journey in 2007 with corporate catering and opened our first restaurant in Velachery in 2009.",
        image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/16848d539b724b2bb71100f0523eeb04.jpg",
        images: [
            {
              id: 1,
              src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/1ecbcfd289df4c07bfc395cb88e8fda6.jpg",
            },
            {
              id: 2,
              src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f9443dccd5d42869a87ae1e2e1622b0.jpg",
            },
            {
              id: 3,
              src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/50c236a2d4ae4a5792bd82ae62ada2f8.jpg",
            },
        ],
        buttons: [] as CustomButton[],
    };

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;
    
    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const aboutData = homepage?.data?.about;
    
    const { layout, header, subHeader, image, images, buttons } = { ...fallbackData, ...aboutData };

    return (
        <div className="text-[var(--text)] bg-[var(--background)] px-5 pt-10">

            {layout === 1 && (
                <div className="container mx-auto flex flex-col lg:flex-row items-center gap-5 lg:gap-10 px-3">
                    <div className="flex-1 h-full">
                        <div className="flex flex-col items-center lg:items-start justify-center">
                            
                            <div className="relative group">
                                <p
                                    className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center lg:text-start"
                                    dangerouslySetInnerHTML={{ __html: header }}
                                />
                            </div>
                            
                            <div className={`${secondaryFont.className} relative group`}>
                                <p
                                    className="text-lg sm:text-xl mb-2 md:mb-4 text-center lg:text-start"
                                    dangerouslySetInnerHTML={{ __html: subHeader }}
                                />
                            </div>
                            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                                {buttons.map((button: CustomButton) => (
                                    <div key={button.id} className="relative">
                                        <a
                                            style={{
                                                backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                                                color: button.textColor,
                                                border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
                                            }}
                                            className="px-4 py-2 rounded-md  font-medium shadow hover:opacity-90 transition cursor-pointer"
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
                    </div>
                    <div
                        className="w-full flex-1 relative overflow-hidden"
                        onClick={() => document.getElementById("philosophyImg")?.click()}
                    >
                        <div className="relative group w-full min-h-[300px] lg:min-h-[400px] rounded-xl">
                            <Image
                                fill
                                src={image}
                                alt="About Us"
                                className="object-cover w-full h-full rounded-xl"
                            />
                        </div>
                    </div>
                </div>
            )}

            {layout === 2 && (
                <div className="relative container mx-auto w-full min-h-[400px] flex items-center justify-center py-10">
                    <Image
                        fill
                        src={image}
                        alt="About Us"
                        className="object-cover w-full h-full brightness-70 cursor-pointer rounded-2xl"
                        onClick={() => document.getElementById("philosophyImg")?.click()}
                    />

                    <div className="relative z-10 flex flex-col items-center text-center px-6 ">
                        <div className="relative group">
                            <p
                                className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        
                        <div className={`${secondaryFont.className} relative group`}>
                            <p
                                className="text-lg sm:text-xl mb-2 md:mb-4 text-center max-w-xl"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                            {buttons.map((button: CustomButton) => (
                                <div key={button.id} className="relative">
                                    <a
                                        style={{
                backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                color: button.textColor,
                border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
              }}
                                        className="px-4 py-2 rounded-md  font-medium shadow hover:opacity-90 transition cursor-pointer"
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
                    <div className="absolute inset-0 bg-black/40 rounded-2xl group"></div>
                </div>
            )}
            
            {layout === 3 && (
                <div className="relative container mx-auto w-full flex items-center justify-center py-15">
                    <div className="relative z-10 flex flex-col items-center text-center px-6">
                        <div className="relative group">
                            <p
                                className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        
                        <div className={`${secondaryFont.className} relative group`}>
                            <p
                                className="text-lg sm:text-xl mb-2 md:mb-4 text-center max-w-xl"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                            {buttons.map((button: CustomButton) => (
                                <div key={button.id} className="relative">
                                    <a
                                        style={{
                backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                color: button.textColor,
                border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
              }}
                                        className="px-4 py-2 rounded-md  font-medium shadow hover:opacity-90 transition cursor-pointer"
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
                    <div className="absolute inset-0 bg-[var(--card)] rounded-2xl"/>
                </div>
            )}

            {layout === 4 && (
                <div className="container mx-auto grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-10">
                    <div className="w-full lg:col-span-2 h-full flex flex-col items-center justify-center">
                        <div className="flex flex-col items-center lg:items-start justify-center">
                            
                            <div className="relative group">
                                <p
                                    className="text-3xl sm:text-4xl font-bold mb-2 md:mb-4 text-center lg:text-start"
                                    dangerouslySetInnerHTML={{ __html: header }}
                                />
                            </div>
                            
                            <div className={`${secondaryFont.className} relative group`}>
                                <p
                                    className="text-lg sm:text-xl mb-2 md:mb-4 text-center lg:text-start"
                                    dangerouslySetInnerHTML={{ __html: subHeader }}
                                />
                            </div>
                            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                                {buttons.map((button: CustomButton) => (
                                    <div key={button.id} className="relative">
                                        <a
                                            style={{
                backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                color: button.textColor,
                border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
              }}
                                            className="px-4 py-2 rounded-md  font-medium shadow hover:opacity-90 transition cursor-pointer"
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
                    </div>
                    <div className="w-full lg:col-span-3 relative overflow-hidden">
                        <div className="grid grid-cols-2 gap-x-1 sm:gap-x-2 w-full sm:w-auto lg:-mr-[12%]">
                            <div className="flex items-end justify-end">
                                <div className="flex flex-col items-end justify-end gap-1 sm:gap-2 w-full sm:w-[68%]">
                                    {images.slice(0, 2).map((img: any) => (
                                        <div
                                            key={img.id}
                                            className="relative aspect-square w-full transform transition-transform duration-500"
                                        >
                                            <Image
                                                alt=""
                                                src={img.src}
                                                width={300}
                                                height={300}
                                                className="absolute inset-0 w-full h-full object-cover rounded-xl"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="relative row-span-2 w-full sm:w-[68%] h-full transform transition-transform duration-500">
                                {images[2] && (
                                    <Image
                                        alt=""
                                        src={images[2].src}
                                        width={300}
                                        height={600}
                                        className="absolute inset-0 w-full h-full object-cover rounded-xl"
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}