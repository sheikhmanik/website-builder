"use client";

import { useEffect, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Form from "./Form";
import axios from "axios";

export default function ContactUs() {

    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState<string>("");
    const [subHeader, setSubHeader] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [address, setAddress] = useState<string>("");
    const [number, setNumber] = useState<string>("");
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
            
            const contact = res.data.find(
                (section: any) => section.sectionName === "contact"
            )
            
            const contactUsSection = contact.data.contactus;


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
        <div className="bg-[var(--background)] text-[var(--text)]">
        <div className="relative container mx-auto py-15 px-4">

            {layout === 1 && (
                <div className="flex flex-col items-center justify-center">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                    </div>
                    <div className="relative group">
                        <p
                            className="text-lg sm:text-xl mb-2 md:mb-4 text-center max-w-md"
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
                    <div className="max-w-3xl">
                        <Form/>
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
                <div className="flex items-center justify-center">
                <div className="mt-10 flex flex-col lg:flex-row items-start lg:items-center justify-center gap-7 lg:gap-10">
                    <div className="flex-1 flex-col items-start">
                        <p
                            className="text-2xl sm:text-3xl text-start mb-2 md:mb-4 "
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                        <p
                            className="text-lg sm:text-xl text-start mb-2 md:mb-4 max-w-md "
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                        <div className="flex flex-col items-start justify-center mt-6">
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
                                className="text-lg sm:text-xl mb-2 md:mb-4 max-w-md  text-center lg:text-start"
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
                        className="text-lg sm:text-xl text-center mb-2 md:mb-4 max-w-md"
                        dangerouslySetInnerHTML={{ __html: subHeader }}
                    />
                    <div className="flex flex-wrap items-center justify-center gap-5 mt-6">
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