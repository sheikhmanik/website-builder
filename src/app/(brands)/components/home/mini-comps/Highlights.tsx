import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";

interface Component {
    header: string;
    subHeader: string;
    src: string;
}

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function Highlights() {

    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState("");
    const [component1, setComponent1] = useState<Component | null>(null);
    const [component2, setComponent2] = useState<Component | null>(null);
    const [component3, setComponent3] = useState<Component | null>(null);
    const [buttons, setButtons] = useState<CustomButton[]>([]);

    async function fetchHighlightsData() {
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
            const highlightsData = homepage.data.highlights;

            if (highlightsData) {
                setLayout(highlightsData.layout);
                setHeader(highlightsData.header);
                setComponent1(highlightsData.component1);
                setComponent2(highlightsData.component2);
                setComponent3(highlightsData.component3);
                setButtons(highlightsData.buttons);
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
        fetchHighlightsData();
    }, []);
    
    return (
        <div className="relative container mx-auto pb-15 px-5 text-[var(--text)]">

            <div className="mt-10 flex items-center justify-center">
                <div className="relative group">
                    <p
                        className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                </div>
            </div>


            {/* Component 1 */}
            <div className={`bg-[var(--card)] mt-10 flex flex-col ${layout === 2 ? "md:flex-row-reverse" : "md:flex-row "} w-full rounded-2xl shadow-lg overflow-hidden`}>
                <div className="relative w-full md:w-1/2 min-h-[250px] md:min-h-[400px]">
                    {component1 && (
                        <Image
                            fill
                            src={component1.src}
                            alt={component1.header}
                            className="object-cover"
                        />
                    )}
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-4 p-6 md:p-10 text-center md:text-left justify-center">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl font-semibold tracking-tight leading-snug] px-1 transition-colors"
                            dangerouslySetInnerHTML={{ __html: component1?.header || "" }}
                        />
                    </div>

                    {/* Subheader */}
                    <div className="relative group">
                        <p
                            className="text-lg sm:text-xl text-[var(--text-muted)] leading-relaxed px-1 transition-colors"
                            dangerouslySetInnerHTML={{ __html: component1?.subHeader || "" }}
                        />
                    </div>
                </div>
            </div>

            {/* Component 2 */}
            <div className={`bg-[var(--card)] mt-10 flex flex-col ${layout === 2 ? "md:flex-row-reverse" : "md:flex-row "} w-full rounded-2xl shadow-lg overflow-hidden`}>
                <div className="w-full md:w-1/2 flex flex-col gap-4 p-6 md:p-10 text-center md:text-left justify-center">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl font-semibold tracking-tight leading-snug px-1 transition-colors"
                            dangerouslySetInnerHTML={{ __html: component2?.header || "" }}
                        />
                    </div>

                    <div className="relative group">
                        <p
                            className="text-lg sm:text-xl text-[var(--text-muted)] leading-relaxed px-1 transition-colors"
                            dangerouslySetInnerHTML={{ __html: component2?.subHeader || "" }}
                        />
                    </div>
                </div>
                <div className="relative w-full md:w-1/2 min-h-[250px] md:min-h-[400px]">
                    {component2 && (
                        <Image
                            src={component2.src}
                            alt={component2.header}
                            fill
                            className="object-cover"
                        />
                    )}
                </div>
            </div>

            {/* Component 3 */}
            <div className={`bg-[var(--card)] mt-10 flex flex-col ${layout === 2 ? "md:flex-row-reverse" : "md:flex-row "} w-full rounded-2xl shadow-lg overflow-hidden`}>
                <div className="relative w-full md:w-1/2 min-h-[250px] md:min-h-[400px]">
                    {component3 && (
                        <Image
                            src={component3.src}
                            alt={component3.header}
                            fill
                            className="object-cover"
                        />
                    )}
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-4 p-6 md:p-10 text-center md:text-left justify-center">
                    <div className="relative group">
                        <p
                            className="text-3xl sm:text-4xl font-semibold tracking-tight leading-snug px-1 transition-colors"
                            dangerouslySetInnerHTML={{ __html: component3?.header || "" }}
                        />
                    </div>

                    <div className="relative group">
                        <p
                            className="text-lg sm:text-xl text-[var(--text-muted)] leading-relaxed px-1 transition-colors"
                            dangerouslySetInnerHTML={{ __html: component3?.subHeader || "" }}
                        />
                    </div>
                </div>
            </div>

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