import axios from "axios";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FAQItem {
    question: string;
    answer: string;
}

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function FAQ() {
    const [layout, setLayout] = useState<number>();
    const [header, setHeader] = useState("");
    const [faqs, setFaqs] = useState<FAQItem[]>([]);
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [buttons, setButtons] = useState<CustomButton[]>([])

    async function fetchFAQData() {
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/get",
                {
                    headers: { "Content-Type": "application/json" },
                }
            );

            const homepage = res.data.find(
                (section: any) => section.sectionName === "homepage"
            )
            const faqData = homepage.data.faq;

            if (faqData) {
                setLayout(faqData.layout);
                setHeader(faqData.header);
                setFaqs(faqData.faqs || []);
                setButtons(faqData.buttons);
            }
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error fetching FAQ data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                );
            } else {
                console.error("Error fetching FAQ data:", error.message);
            }
        }
    }

    useEffect(() => {
        fetchFAQData();
    }, []);

    return (
        <div className="relative container mx-auto pb-15 px-5 text-[var(--text)]">

            {/* Header */}
            <div className="mt-10 flex items-center justify-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-center">
                    {header}
                </h2>
            </div>

            {/* FAQ List */}
            <div
                className={`mt-10 ${
                    layout === 2
                        ? "grid md:grid-cols-2 gap-6"
                        : layout === 3
                        ? "space-y-6 border-l-2 border-orange-500 pl-6"
                        : "space-y-4"
                }`}
            >
                {faqs.map((faq, idx) => (
                    <div
                        key={idx}
                        className={`bg-[var(--card)] rounded-xl shadow-md p-5 transition ${
                            layout === 3 ? "relative" : ""
                        }`}
                    >
                        {layout === 3 && (
                            <span className="absolute -left-6 top-5 w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white font-bold shadow-md">
                                {idx + 1}
                            </span>
                        )}

                        {/* Question Row */}
                        <div
                            className="flex justify-between items-center cursor-pointer gap-5"
                            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                        >
                            <p className="text-xl font-semibold">{faq.question}</p>
                            {openIndex === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </div>

                        {/* Answer */}
                        {openIndex === idx && (
                            <div className="mt-3 text-[var(--text-muted)] leading-relaxed">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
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
    );
}
