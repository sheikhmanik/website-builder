import Image from "next/image";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";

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
    buttonStyle: "filled" | "bordered";
};

export default function Services() {

    const { secondaryFont } = useFont();

    const fallbackServicesData = {
        layout: 1,
        header: "Our Services",
        component1: {
          header: "Fine Dining Experience",
          subHeader:
            "Enjoy a premium fine dining service where every meal is served with elegance and care. From carefully curated menus to personalized recommendations, we ensure a dining experience beyond expectations.",
          src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/74559184854d4a19b45ff6a681ede1a5.jpg",
        },
        component2: {
          header: "Event & Catering Services",
          subHeader:
            "Host your special occasions with us or let us bring the flavors to you with our professional catering services. From birthdays to corporate events, we tailor everything to suit your needs.",
          src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9b8ed3f82bd94d9d870352fa26907506.jpg",
        },
        component3: {
          header: "Dedicated Customer Care",
          subHeader:
            "Our service goes beyond the table. With a friendly and attentive team, we prioritize your comfort and satisfaction, ensuring every visit leaves you delighted.",
          src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/1eb0d2d36f324a819c298f2123b3f789.jpg",
        },
        buttons: [],
    };      

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const servicesSection = homepage?.data?.services;

    const { layout, header, component1, component2, component3, buttons } = { ...fallbackServicesData, ...servicesSection };
    
    return (
        <div className="relative container mx-auto px-5 text-[var(--text)]">

            <div className="flex items-center justify-center">
                <div className="relative group">
                    <p
                        className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                </div>
            </div>

            {layout === 1 && (
            <div className={`${secondaryFont.className} grid md:grid-cols-3 gap-8 mt-10`}>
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
            <div className={`${secondaryFont.className} relative mt-10 space-y-12`}>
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
    )
}