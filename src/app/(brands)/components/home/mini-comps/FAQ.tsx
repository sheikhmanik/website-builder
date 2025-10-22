import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";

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

    const { secondaryFont } = useFont();

    const fallbackFAQData = {
        layout: 4,
        header: "Frequently Asked Questions",
        faqs: [
          {
            question: "What are your opening hours?",
            answer: "We are open daily from 9 AM to 10 PM, including weekends.",
          },
          {
            question: "Do you offer home delivery?",
            answer: "Yes, we provide home delivery services within 10km radius.",
          },
          {
            question: "Can I book a table online?",
            answer: "Absolutely! You can book a table directly through our website.",
          },
        ],
        buttons: [],
    };      
    
    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const faqData = homepage?.data?.faq;

    const { layout, header, faqs = [], buttons } = { ...fallbackFAQData, ...faqData };

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="relative container mx-auto px-5 text-[var(--text)]">

            {/* Header */}
            {(layout === 1 || layout === 2 || layout === 3) && (
                <div className="mt-10 flex items-center justify-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center">
                        {header}
                    </h2>
                </div>
            )}

            {/* FAQ List */}
            {(layout === 1 || layout === 2 || layout === 3) && (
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
                                <div className={`${secondaryFont.className} mt-3 text-[var(--text-muted)] leading-relaxed`}>
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {layout === 4 && (
            <div className={`${secondaryFont.className}`}>
                <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-7">
                <div className="relative group font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight text-center lg:text-start lg:w-2/5">
                    <p
                    className=""
                    dangerouslySetInnerHTML={{ __html: header }}
                    />
                </div>
                <div className="flex flex-col gap-5 lg:gap-7 w-full lg:w-3/5">
                    {faqs.map((item, index) => (
                    <div
                        key={index}
                        className="p-5 border-b border border-[#7061F0] rounded-xl"
                    >
                        <div
                        className="flex items-start justify-between py-2 cursor-pointer gap-2"
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        >
                        <div className="relative group">
                            <p
                                className="font-semibold text-lg mb-2 "
                                dangerouslySetInnerHTML={{ __html: item.question }}
                            />
                        </div>
                        <button className="text-2xl font-bold text-gray-500 focus:outline-none cursor-pointer">
                            {openIndex === index ? "-" : "+"}
                        </button>
                        </div>
                        {openIndex === index && (
                        <div className="relative group">
                            <p
                                className="text-gray-700 py-2 border-t "
                                dangerouslySetInnerHTML={{ __html: item.answer }}
                            />
                        </div>
                        )}
                    </div>
                    ))}
                </div>
                </div>
            </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {buttons?.map((button) => (
                    <div key={button.id} className={`${secondaryFont.className} relative`}>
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
