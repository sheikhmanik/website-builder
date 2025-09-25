import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, RotateCw, Save, SquarePen, Trash, Upload } from "lucide-react";
import Image from "next/image";

interface Component {
    header: string;
    subHeader: string;
    src: string;
};

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function Services() {

    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState("");
    const [component1, setComponent1] = useState<Component | null>(null);
    const [component2, setComponent2] = useState<Component | null>(null);
    const [component3, setComponent3] = useState<Component | null>(null);
    const [buttons, setButtons] = useState<CustomButton[]>([]);

    async function fetchServicesData() {
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/get",
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const servicesData = res.data.find(
                (section: any) => section.sectionName === "services"
            )

            if (servicesData) {
                setLayout(servicesData.layout);
                setHeader(servicesData.header);
                setComponent1(servicesData.component1);
                setComponent2(servicesData.component2);
                setComponent3(servicesData.component3);
                setButtons(servicesData.buttons);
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
        fetchServicesData();
    }, []);
    
    return (
        <div className="relative container mx-auto pt-15 px-5 text-[var(--text)]">

            <div className="mt-15 flex items-center justify-center">
                <div className="relative group">
                    <p
                        className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                </div>
            </div>

            {layout === 1 && (
            <div className="grid md:grid-cols-3 gap-8 mt-10">
            {[component1, component2, component3]
                .filter((comp): comp is Component => comp !== null)
                .map((comp, idx) => (
                    <div
                        key={idx}
                        className="bg-[var(--card)] rounded-2xl shadow-lg overflow-hidden transition hover:scale-105 text-[var(--card-text)]"
                    >
                        <div className="relative w-full min-h-[250px] md:min-h-[400px] group">
                            {comp && (
                                <Image
                                    src={comp.src}
                                    alt={comp.header}
                                    fill
                                    className="object-cover rounded-xl"
                                />
                            )}
                        </div>

                        <div className="p-6">
                        {/* Header */}
                        <div className="relative group inline-block">
                            <h3
                            className="text-xl font-semibold mb-3"
                            dangerouslySetInnerHTML={{ __html: comp.header }}
                            />
                        </div>

                        {/* Subheader */}
                        <div className="relative group inline-block mt-2">
                            <p
                            className="text-sm text-[var(--text-muted)] leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: comp.subHeader }}
                            />
                        </div>
                        </div>
                    </div>
                ))}
            </div>
            )}

            {layout === 2 && (
            <div className="relative mt-10 space-y-12">
            {[component1, component2, component3]
                .filter((comp): comp is Component => comp !== null)
                .map((comp, idx) => (
                    <div
                        key={idx}
                        className={`flex flex-col md:flex-row ${
                        idx % 2 === 1 ? "md:flex-row-reverse" : ""
                        } items-center gap-8`}
                    >
                        {/* Image Section */}
                        <div className="relative w-full md:w-1/2 min-h-[250px] md:min-h-[400px] group">
                        {comp && (
                            <Image
                                src={comp.src}
                                alt={comp.header}
                                fill
                                className="object-cover rounded-xl"
                            />
                        )}
                        </div>

                        {/* Text Section */}
                        <div className="flex-1 space-y-2">
                        <div className="relative group">
                            <h3
                            className="text-2xl font-bold mb-3 inline-block"
                            dangerouslySetInnerHTML={{ __html: comp.header }}
                            />
                        </div>
                        <div className="relative group">
                            <p
                            className="text-base text-[var(--text-muted)]"
                            dangerouslySetInnerHTML={{ __html: comp.subHeader }}
                            />
                        </div>
                        </div>
                    </div>
                    ))}
                </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {buttons.map((button) => (
                    <div key={button.id} className="relative">
                        <a
                            style={{ backgroundColor: button.bgColor, color: button.textColor }}
                            className="px-4 py-2 rounded-md text-white font-medium shadow hover:opacity-90 transition cursor-pointer"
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