"use client";

import Image from "next/image";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";
import { Copy, Share2 } from "lucide-react";
import { useState } from "react";
import { useUser } from "@/context/customer_auth_context";
import { getShareUrl } from "@/api";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
    buttonStyle: "filled" | "bordered";
};

export default function Referral() {

    const { secondaryFont } = useFont();
    const { userId, setPopupLogin } = useUser();

    const fallbackData = {
        layout: 2,
        header: "Refer a friend and get rewarded",
        subHeader: "Share the joy with your friends and unlock exclusive rewards. Our referral program is designed to make it easy and rewarding to invite others, helping your friends discover our services while you enjoy special perks and benefits along the way.",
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
        referralLink: "https://yourapp.com/referral/dummy",
    };

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;
    
    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const aboutData = homepage?.data?.referral;
    
    const { layout, header, subHeader, image, images, buttons, referralLink } = { ...fallbackData, ...aboutData };

    const [copied, setCopied] = useState(false);
    const handleCopy = async () => {
        await navigator.clipboard.writeText(referralLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };
    const handleShare = async () => {
        try {
          const response = await getShareUrl({
            userId,
            content: "website",
            restaurantId: "cm2yr7k0b05lzu078hao7ngxv"
          });
          console.log(response);
          let shareUrl = response?.url || "";
          if (!shareUrl) {
            console.error("Share URL not found in response:", response);
            return;
          }
    
          const currentHost = window.location.origin;
          shareUrl = shareUrl.replace("fuvii.com", currentHost);
    
          // Use Web Share API if available
          if (navigator.share) {
            await navigator.share({
              title: "Check out my website!",
              text: "Here’s something cool I built:",
              url: shareUrl,
            });
          } else {
            // Fallback — copy link to clipboard if Share API not supported
            await navigator.clipboard.writeText(shareUrl);
            alert("Share not supported on this browser. Link copied!");
          }
    
        } catch (error) {
          console.error("Something went wrong..", error);
        }
    };

    return (
        <div className="text-[var(--text)] bg-[var(--background)] px-5">

            {layout === 1 && (
                <div className="container mx-auto flex flex-col lg:flex-row items-center gap-5 lg:gap-10 px-3">
                    <div
                        className="w-full flex-1 relative overflow-hidden"
                        onClick={() => document.getElementById("philosophyImg")?.click()}
                    >
                        <div className="relative group w-full min-h-[300px] lg:min-h-[400px]">
                            <Image
                                fill
                                src={image}
                                alt="About Us"
                                className="object-cover w-full h-full"
                            />
                        </div>
                    </div>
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
                            <div className={`${buttons?.length > 1 && "mt-5"} flex flex-wrap items-center justify-center gap-4`}>
                                {buttons.map((button: CustomButton) => (
                                    <div key={button.id} className="relative">
                                        <a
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
                                    </div>
                                ))}
                            </div>
                            <div className="w-full max-w-[500px] flex flex-col sm:flex-row items-center gap-3 bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm mt-8">
                                <input
                                    type="text"
                                    readOnly
                                    value={referralLink}
                                    className="w-full sm:flex-1 px-3 py-2 border rounded-md text-gray-700 bg-white cursor-text"
                                />
                                <div className="flex items-center gap-2 relative">
                                    <button
                                        onClick={handleCopy}
                                        className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 transition"
                                    >
                                        <Copy size={18} />
                                        Copy
                                    </button>
                                    <button
                                        onClick={handleShare}
                                        className="flex items-center gap-1 bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 transition"
                                    >
                                        <Share2 size={18} />
                                        Share
                                    </button>
                                    {copied && (
                                        <span className="absolute -top-8 left-2 bg-black text-white text-sm px-2 py-1 rounded-md">
                                        Copied!
                                        </span>
                                    )}
                                </div>
                            </div>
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

                    <div className="relative z-10 flex flex-col items-center text-center px-6 text-white">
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
                        <div className={`${buttons?.length > 1 && "mt-5"} flex flex-wrap items-center justify-center gap-4`}>
                            {buttons.map((button: CustomButton) => (
                                <div key={button.id} className="relative">
                                    <a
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
                                </div>
                            ))}
                        </div>
                        <div className="w-full max-w-[500px] flex flex-col sm:flex-row items-center gap-3 bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm mt-8">
                            <input
                                type="text"
                                readOnly
                                value={referralLink}
                                className="w-full sm:flex-1 px-3 py-2 border rounded-md text-gray-700 bg-white cursor-text"
                            />
                            <div className="flex items-center gap-2 relative">
                                <button
                                    onClick={handleCopy}
                                    className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 transition"
                                >
                                    <Copy size={18} />
                                    Copy
                                </button>
                                <button
                                    onClick={handleShare}
                                    className="flex items-center gap-1 bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 transition"
                                >
                                    <Share2 size={18} />
                                    Share
                                </button>
                                {copied && (
                                    <span className="absolute -top-8 left-2 bg-black text-white text-sm px-2 py-1 rounded-md">
                                    Copied!
                                    </span>
                                )}
                            </div>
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
                        <div className={`${buttons?.length > 1 && "mt-5"} flex flex-wrap items-center justify-center gap-4`}>
                            {buttons.map((button: CustomButton) => (
                                <div key={button.id} className="relative">
                                    <a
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
                                </div>
                            ))}
                        </div>
                        <div className="w-full max-w-[500px] flex flex-col sm:flex-row items-center gap-3 bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm mt-8">
                            <input
                                type="text"
                                readOnly
                                value={referralLink}
                                className="w-full sm:flex-1 px-3 py-2 border rounded-md text-gray-700 bg-white cursor-text"
                            />
                            <div className="flex items-center gap-2 relative">
                                <button
                                    onClick={handleCopy}
                                    className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 transition"
                                >
                                    <Copy size={18} />
                                    Copy
                                </button>
                                <button
                                    onClick={handleShare}
                                    className="flex items-center gap-1 bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 transition"
                                >
                                    <Share2 size={18} />
                                    Share
                                </button>
                                {copied && (
                                    <span className="absolute -top-8 left-2 bg-black text-white text-sm px-2 py-1 rounded-md">
                                    Copied!
                                    </span>
                                )}
                            </div>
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
                            <div className={`${buttons?.length > 1 && "mt-5"} flex flex-wrap items-center justify-center gap-4`}>
                                {buttons.map((button: CustomButton) => (
                                    <div key={button.id} className="relative">
                                        <a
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
                                    </div>
                                ))}
                            </div>
                            <div className="w-full max-w-[500px] flex flex-col sm:flex-row items-center gap-3 bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm mt-8">
                                <input
                                    type="text"
                                    readOnly
                                    value={referralLink}
                                    className="w-full sm:flex-1 px-3 py-2 border rounded-md text-gray-700 bg-white cursor-text"
                                />
                                <div className="flex items-center gap-2 relative">
                                    <button
                                        onClick={handleCopy}
                                        className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded-md hover:bg-blue-600 transition"
                                    >
                                        <Copy size={18} />
                                        Copy
                                    </button>
                                    <button
                                        onClick={handleShare}
                                        className="flex items-center gap-1 bg-green-500 text-white px-3 py-2 rounded-md hover:bg-green-600 transition"
                                    >
                                        <Share2 size={18} />
                                        Share
                                    </button>
                                    {copied && (
                                        <span className="absolute -top-8 left-2 bg-black text-white text-sm px-2 py-1 rounded-md">
                                        Copied!
                                        </span>
                                    )}
                                </div>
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