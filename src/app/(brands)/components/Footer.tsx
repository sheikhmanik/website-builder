"use client";

import { useEffect, useState } from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import axios from "axios";

export default function Footer() {

    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState("");
    const [subHeader, setSubHeader] = useState("");
    const [links, setLinks] = useState("");
    const [about, setAbout] = useState("");
    const [features, setFeatures] = useState("");
    const [pricing, setPricing] = useState("");
    const [contact, setContact] = useState("");
    const [follow, setFollow] = useState("");
    const [bottmomText, setBottomText] = useState("");
    const [facebook, setFacebook] = useState<string>("");
    const [instagram, setInstagram] = useState<string>("");
    const [linkedIn, setLinkedIn] = useState<string>("");
    const [footerItems, setFooterItems] = useState<Array<{ href: string; label: string }>>([]);

    async function fetchFooterData() {
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/get",
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const footerData = res.data.find(
                (section: any) => section.sectionName === "footer"
            )

            const footer = footerData.data.footerData;

            if (footer) {
                setLayout(footer.layout);
                setHeader(footer.header);
                setSubHeader(footer.subHeader);
                setLinks(footer.links);
                setAbout(footer.about);
                setFeatures(footer.features);
                setPricing(footer.pricing);
                setContact(footer.contact);
                setFollow(footer.follow);
                setBottomText(footer.bottmomText);
                setFacebook(footer.facebook);
                setInstagram(footer.instagram);
                setLinkedIn(footer.linkedIn);
                setFooterItems(footer.footerItems || []);
            }
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error fetching data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                );
            } else {
                console.error("Error fetching data:", error.message);
            }
        }
    }

    useEffect(() => {
        fetchFooterData();
    }, []);

    return (
        <footer className="bg-[var(--footer-bg)] text-[var(--footer-text)] py-5 relative">

            { layout === 1 && (
                <>
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 py-5">
                    <div>
                        <h2
                            className="text-xl font-bold mb-4"
                            dangerouslySetInnerHTML={{ __html: header }}
                        />
                        <p
                            className="text-sm "
                            dangerouslySetInnerHTML={{ __html: subHeader }}
                        />
                    </div>
            
                    <div>
                        <h3
                            className="text-lg font-semibold mb-4"
                            dangerouslySetInnerHTML={{ __html: links }}
                        />
                        <ul className="space-y-5">
                            {footerItems.map((item, index) => (
                                <a href={item.href} key={item.href} className="flex items-center justify-between">
                                    <div className="relative group flex-1">
                                        <li
                                            className=""
                                            dangerouslySetInnerHTML={{ __html: item.label }}
                                        />
                                    </div>
                                </a>
                            ))}
                        </ul>
                    </div>
            
                    <div>
                        <h3
                            className="text-lg font-semibold mb-4 "
                            dangerouslySetInnerHTML={{ __html: follow }}
                        />
                        <div className="flex space-x-2">
                            <a
                                href={`//${facebook?.replace(/<\/?[^>]+(>|$)/g, "").trim()}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Facebook className="w-5 h-5 cursor-pointer" />
                            </a>
                            <a
                                href={`//${instagram?.replace(/<\/?[^>]+(>|$)/g, "").trim()}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Instagram className="w-5 h-5 cursor-pointer" />
                            </a>
                            <a
                                href={`//${linkedIn?.replace(/<\/?[^>]+(>|$)/g, "").trim()}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Linkedin className="w-5 h-5 cursor-pointer" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-10 border-t border-[var(--border)] pt-5">
                    <p
                        className="text-center text-sm "
                        dangerouslySetInnerHTML={{ __html: bottmomText }}
                    />
                </div>
                </>
            )}

            {layout === 2 && (
            <>
                <div className="max-w-4xl mx-auto px-6 text-center space-y-6 py-5">
                <h2
                    className="text-2xl font-bold "
                    dangerouslySetInnerHTML={{ __html: header }}
                />

                <p
                    className="text-sm max-w-2xl mx-auto "
                    dangerouslySetInnerHTML={{ __html: subHeader }}
                />

                <ul className="flex items-center justify-center flex-wrap py-5 gap-7">
                    {footerItems.map((item, index) => (
                        <a href={item.href} key={item.href} className="flex items-center justify-between">
                            <div className="relative group flex-1">
                                <li
                                    className=""
                                    dangerouslySetInnerHTML={{ __html: item.label }}
                                />
                            </div>
                        </a>
                    ))}
                </ul>

                <div className="flex justify-center space-x-2">
                    <a
                        href={`//${facebook?.replace(/<\/?[^>]+(>|$)/g, "").trim()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Facebook className="w-5 h-5 cursor-pointer" />
                    </a>
                    <a
                        href={`//${instagram?.replace(/<\/?[^>]+(>|$)/g, "").trim()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Instagram className="w-5 h-5 cursor-pointer" />
                    </a>
                    <a
                        href={`//${linkedIn?.replace(/<\/?[^>]+(>|$)/g, "").trim()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Linkedin className="w-5 h-5 cursor-pointer" />
                    </a>
                </div>
                </div>
                <div className="mt-8 border-t border-[var(--border)] pt-5">
                <p
                    className="text-center text-xs "
                    dangerouslySetInnerHTML={{ __html: bottmomText }}
                />
                </div>
            </>
            )}

            {layout === 3 && (
            <>
                <div className="w-full pt-5">
                <div className="container mx-auto px-6 py-6 flex flex-col lg:flex-row items-center justify-between gap-4">

                    <div>
                    <h2
                        className="text-lg font-bold "
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                    </div>

                    <ul className="flex items-center justify-center flex-wrap py-5 gap-7">
                        {footerItems.map((item, index) => (
                            <a href={item.href} key={item.href} className="flex items-center justify-between">
                                <div className="relative group flex-1">
                                    <li
                                        className=""
                                        dangerouslySetInnerHTML={{ __html: item.label }}
                                    />
                                </div>
                            </a>
                        ))}
                    </ul>

                    <div className="flex space-x-2">
                        <a
                            href={`//${facebook?.replace(/<\/?[^>]+(>|$)/g, "").trim()}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Facebook className="w-5 h-5 cursor-pointer" />
                        </a>
                        <a
                            href={`//${instagram?.replace(/<\/?[^>]+(>|$)/g, "").trim()}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Instagram className="w-5 h-5 cursor-pointer" />
                        </a>
                        <a
                            href={`//${linkedIn?.replace(/<\/?[^>]+(>|$)/g, "").trim()}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Linkedin className="w-5 h-5 cursor-pointer" />
                        </a>
                    </div>
                </div>

                <div className="mt-10 border-t border-[var(--border)] pt-5 flex items-center justify-center">
                    <div className="relative group">
                        <p
                            className="text-center text-sm"
                            dangerouslySetInnerHTML={{ __html: bottmomText }}
                        />
                    </div>
                </div>
                </div>
            </>
            )}

        </footer>
    )
}