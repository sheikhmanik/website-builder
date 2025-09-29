import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useSectionData } from "../../store/useSectionData";
import { useWebsiteData } from "../../store/WebsiteDataContext";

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
    
    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const faqData = homepage?.data?.faq;

    if (!faqData) return null;

    const { layout, header, faqs = [], buttons } = faqData;

    const [openIndex, setOpenIndex] = useState<number | null>(null);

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
                {buttons?.map((button) => (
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
