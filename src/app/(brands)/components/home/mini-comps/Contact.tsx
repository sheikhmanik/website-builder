"use client";

import { Mail, MapPin, Phone } from "lucide-react";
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

export default function MiniContactDetails() {

    const { secondaryFont } = useFont();

    const fallbackMiniContactData = {
        layout: 1,
        header: "Get in Touch With Us",
        subHeader:
          "Contact for a delightful dining experience. We are here to answer your queries.",
        email: "info@restaurant.com",
        address: "123, ABC Street, Surat, India",
        number: "+91 1234567890",
        image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg",
        buttons: [] as CustomButton[],
    };

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const contactUsSection = homepage?.data?.contactus;

    const { layout, header, subHeader, email, address, number, image, buttons } = { ...fallbackMiniContactData, ...contactUsSection };

    return (
        <div className="relative container mx-auto px-5 bg-[var(--background)] text-[var(--text)]">

            {layout === 1 && (
                <div className="flex flex-col items-center justify-center rounded-2xl py-10 bg-[var(--card)] text-[var(--card-text)] shadow-lg">
                    <div className="gap-4 flex flex-col items-center justify-center">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl text-center lg:text-start"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                    <div className={`${secondaryFont.className} relative group`}>
                        <p
                            className="text-lg sm:text-xl text-center max-w-md px-5"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                    </div>
                    <div className={`${secondaryFont.className} flex flex-wrap items-center justify-center gap-4 mt-6`}>
                        <div className="flex items-center justify-center gap-1">
                            <Mail className="w-6 h-6 text-orange-500" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md"
                                    dangerouslySetInnerHTML={{ __html: email }}
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-1">
                            <MapPin className="w-6 h-6 text-orange-500" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md"
                                    dangerouslySetInnerHTML={{ __html: address }}
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-1">
                            <Phone className="w-6 h-6 text-orange-500" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md"
                                    dangerouslySetInnerHTML={{ __html: number }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {layout === 2 && (
                <div className="flex items-center justify-center py-10 rounded-2xl bg-[var(--card)] text-[var(--card-text)] shadow-lg">

                    <div className="flex flex-col md:flex-row items-start gap-5 md:gap-10">
                        <div>
                        <div className="relative group">
                            <p
                                className="text-3xl sm:text-4xl mb-2 md:mb-4"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                        </div>
                        <div className={`${secondaryFont.className} relative group`}>
                            <p
                                className="text-lg sm:text-xl mb-2 md:mb-4 max-w-md"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                        </div>
                        <div className={`${secondaryFont.className} flex flex-col items-start justify-center mt-6`}>
                            <div className="flex items-center justify-center gap-1">
                                <Mail className="w-6 h-6 text-orange-500" />
                                <div className="relative group">
                                    <p
                                        className="text-lg sm:text-xl text-center max-w-md"
                                        dangerouslySetInnerHTML={{ __html: email }}
                                    />
                                </div>
                            </div>
                            <div className="flex items-center justify-center gap-1">
                                <MapPin className="w-6 h-6 text-orange-500" />
                                <div className="relative group">
                                    <p
                                        className="text-lg sm:text-xl text-center max-w-md"
                                        dangerouslySetInnerHTML={{ __html: address }}
                                    />
                                </div>
                            </div>
                            <div className="flex items-center justify-center gap-1">
                                <Phone className="w-6 h-6 text-orange-500" />
                                <div className="relative group">
                                    <p
                                        className="text-lg sm:text-xl text-center max-w-md"
                                        dangerouslySetInnerHTML={{ __html: number }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            )}

            {layout === 3 && (
                <div className="flex flex-col items-center justify-center py-10 rounded-2xl bg-[var(--card)] text-[var(--card-text)] shadow-lg">
                    <div className="flex flex-col items-center justify-center gap-4">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl text-center"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                    <div className={`${secondaryFont.className} relative group`}>
                        <p
                            className="text-lg sm:text-xl text-center"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                    </div>
                    <div className={`${secondaryFont.className} flex flex-wrap items-center justify-center w-full gap-5 md:gap-10 mt-6`}>
                        <div className="flex flex-col items-center justify-center gap-1">
                            <Mail className="w-6 h-6 text-orange-500" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl"
                                    dangerouslySetInnerHTML={{ __html: email }}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1">
                            <MapPin className="w-6 h-6 text-orange-500" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl"
                                    dangerouslySetInnerHTML={{ __html: address }}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1">
                            <Phone className="w-6 h-6 text-orange-500" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl"
                                    dangerouslySetInnerHTML={{ __html: number }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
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

        </div>
    )
}