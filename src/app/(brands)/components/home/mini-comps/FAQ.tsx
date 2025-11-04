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
    buttonStyle: "filled" | "bordered";
};

export default function FAQ() {

    const { secondaryFont } = useFont();

    const fallbackFAQData = {
        layout: 4,
        header: "Frequently Asked Questions",
        faqs: [
            {
              question: "What is Haven Sampoorna famous for?",
              answer: "The restaurant is renowned for its authentic blending global flavours in an elegant and comfortable setting.",
            },
            {
              question: "Do you offer vegetarian and vegan options?",
              answer: "Absolutely! We have an extensive vegetarian menu and can customize select dishes to be vegan-friendly upon request.",
            },
            {
              question: "What are your operating hours?",
              answer: "We are open daily from 12PM - 3:30PM, 7PM - 10:30PM",
            },
            {
              question: "Is there parking available?",
              answer: "Yes, we have parking facilities for both cars and two-wheelers.",
            },
            {
              question: "Is the restaurant family-friendly?",
              answer: "Absolutely, the ambience is warm, comfortable, and suitable for families and groups.",
            },
            {
              question: "Do you have outdoor seating?",
              answer: "Currently, we have indoor seating only, with a traditional decor and cozy environment.",
            },
            {
              question: "Do you host private parties or events?",
              answer: "We do! Haven provides customized arrangements for birthday celebrations, corporate events, family gatherings, and private dining.",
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
            <div className="">
                <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-7">
                <div className="relative group font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight text-center lg:text-start lg:w-2/5">
                    <p
                        className=""
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                </div>
                <div className={`${secondaryFont.className} flex flex-col gap-5 lg:gap-7 w-full lg:w-3/5`}>
                    {faqs.map((item, index) => (
                    <div
                        key={index}
                        className="p-5 rounded-xl bg-white"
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
                                className="text-gray-700 py-2 border-t border-[#B2B2B2]"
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
                {buttons?.map((button: CustomButton) => (
                    <div key={button.id} className={`${secondaryFont.className} relative`}>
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
    );
}
