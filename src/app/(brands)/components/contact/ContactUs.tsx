"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Form from "./Form";
import { useWebsiteData } from "../store/WebsiteDataContext";
import { useFont } from "../store/FontContext";

export default function ContactUs() {

    const { secondaryFont } = useFont();

    const fallbackContactData = {
        layout: 1,
        header: "Get in Touch With Us",
        subHeader:
          "Contact for a delightful dining experience. We are here to answer your queries.",
        email: "info@restaurant.com",
        address: "123, ABC Street, Surat, India",
        number: "+91 1234567890",
        image:
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f6cfa1232f34ae88eb7b9c84f51faed.jpg",
    };

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const contactSection = data.find((s: any) => s.sectionName === "contact");
    const contactUsData = contactSection?.data?.contactus;

    const {
        layout,
        header,
        subHeader,
        email,
        address,
        number,
        image,
    } = { ...fallbackContactData, ...contactUsData };

    return (
        <div className="bg-[var(--background)] text-[var(--text)] pt-10">
        <div className="relative container mx-auto py-15 px-4 max-w-[1280px]">

            {layout === 1 && (
                <div className="flex flex-col items-center justify-center">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                    <div className={`${secondaryFont.className} relative group`}>
                        <p
                            className="text-lg sm:text-xl mb-2 md:mb-4 text-center max-w-md"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                    <div className="max-w-3xl">
                        <Form/>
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
                <div className="flex items-center justify-center">
                <div className="mt-10 flex flex-col lg:flex-row items-start lg:items-center justify-center gap-7 lg:gap-10">
                    <div className="flex-1 flex-col items-start">
                        <p
                            className="text-2xl sm:text-3xl text-start mb-2 md:mb-4 "
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                        <p
                            className={`${secondaryFont.className} text-lg sm:text-xl text-start mb-2 md:mb-4 max-w-md`}
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                        <div className={`${secondaryFont.className} flex flex-col items-start justify-center mt-6`}>
                            <div className="flex items-center justify-center gap-1">
                                <Mail className="w-6 h-6 text-orange-500" />
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md "
                                    dangerouslySetInnerHTML={{ __html: email }}
                                />
                            </div>
                            <div className="flex items-center justify-center gap-1">
                                <MapPin className="w-6 h-6 text-orange-500" />
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md "
                                    dangerouslySetInnerHTML={{ __html: address }}
                                />
                            </div>
                            <div className="flex items-center justify-center gap-1">
                                <Phone className="w-6 h-6 text-orange-500" />
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md "
                                    dangerouslySetInnerHTML={{ __html: number }}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 bg-gray-50/10 p-5 rounded-lg shadow-lg">
                        <Form/>
                    </div>
                </div>
                </div>
            )}

            {layout === 3 && (
                <div className="flex flex-col items-stretch lg:flex-row mt-10 gap-10">
                    <div className="flex-1 h-full">
                        <div className="flex flex-col items-center lg:items-start justify-center">
                            <p
                                className="text-2xl sm:text-3xl mb-2 md:mb-4  text-center lg:text-start"
                                dangerouslySetInnerHTML={{ __html: header }}
                            />
                            <p
                                className={`${secondaryFont.className} text-lg sm:text-xl mb-2 md:mb-4 max-w-md  text-center lg:text-start`}
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                            <Form/>
                        </div>
                    </div>
                    <div className="flex-1 relative overflow-hidden min-h-[400px] lg:min-h-0">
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
            )}

            {layout === 4 && (
                <div className="mt-10 flex flex-col items-center justify-center">
                    <p
                        className="text-2xl sm:text-3xl text-center mb-2 md:mb-4"
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                    <p
                        className={`${secondaryFont.className} text-lg sm:text-xl text-center mb-2 md:mb-4 max-w-md`}
                        dangerouslySetInnerHTML={{ __html: subHeader }}
                    />
                    <div className={`${secondaryFont.className} flex flex-wrap items-center justify-center gap-5 mt-6`}>
                        <div className="flex flex-col items-center justify-center gap-1">
                            <Mail className="w-6 h-6 text-black" />
                            <p className="font-bold">Email</p>
                            <p
                                className="text-lg sm:text-xl text-center max-w-md"
                                dangerouslySetInnerHTML={{ __html: email }}
                            />
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1">
                            <MapPin className="w-6 h-6 text-black" />
                            <p className="font-bold">Address</p>
                            <p
                                className="text-lg sm:text-xl text-center max-w-md"
                                dangerouslySetInnerHTML={{ __html: address }}
                            />
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1">
                            <Phone className="w-6 h-6 text-black" />
                            <p className="font-bold">Phone</p>
                            <p
                                className="text-lg sm:text-xl text-center max-w-md"
                                dangerouslySetInnerHTML={{ __html: number }}
                            />
                        </div>
                    </div>
                </div>
            )}

        </div>
        </div>
    )
}