"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Mail, MapPin, Phone } from "lucide-react";

export default function MiniContactDetails() {

    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState("");
    const [subHeader, setSubHeader] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [number, setNumber] = useState("");
    const [image, setImage] = useState<string>("");

    async function fetchContactUsData() {
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/get",
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const homepage = res.data.find(
                (section: any) => section.sectionName === "homepage"
            )
            const contactUsSection = homepage.data.contact;
            
            if (contactUsSection) {
                setLayout(contactUsSection.layout);
                setHeader(contactUsSection.header);
                setSubHeader(contactUsSection.subHeader);
                setEmail(contactUsSection.email);
                setAddress(contactUsSection.address);
                setNumber(contactUsSection.number);
                setImage(contactUsSection.image);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    useEffect(() => {
        fetchContactUsData();
    }, []);

    return (
        <div className="relative container mx-auto mt-10 px-5 bg-[var(--background)] text-[var(--text)]">

            {layout === 1 && (
                <div className="flex flex-col items-center justify-center rounded-2xl py-10 bg-[var(--card)] text-[var(--card-text)] shadow-lg">
                    <div className="gap-4 flex flex-col items-center justify-center">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl text-center lg:text-start"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                    <div className="relative group">
                        <p
                            className="text-lg sm:text-xl text-center max-w-md px-5"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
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
                        <div className="relative group">
                            <p
                                className="text-lg sm:text-xl mb-2 md:mb-4 max-w-md"
                                dangerouslySetInnerHTML={{ __html: subHeader }}
                            />
                        </div>
                        </div>
                        <div className="flex flex-col items-start justify-center mt-6">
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
                    <div className="relative group">
                        <p
                            className="text-lg sm:text-xl text-center max-w-md"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-5 mt-6">
                        <div className="flex flex-col items-center justify-center gap-1">
                            <Mail className="w-6 h-6 text-black" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md"
                                    dangerouslySetInnerHTML={{ __html: email }}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1">
                            <MapPin className="w-6 h-6 text-black" />
                            <div className="relative group">
                                <p
                                    className="text-lg sm:text-xl text-center max-w-md"
                                    dangerouslySetInnerHTML={{ __html: address }}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-1">
                            <Phone className="w-6 h-6 text-black" />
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

        </div>
    )
}