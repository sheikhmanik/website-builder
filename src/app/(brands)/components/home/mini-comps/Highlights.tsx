import Image from "next/image";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";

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
    buttonStyle: "filled" | "bordered";
};

export default function Highlights() {

    const { secondaryFont } = useFont();

    const fallbackHighlightsData = {
        layout: 1,
        header: "Why us?",
        component1: {
          header: "Savor Our Signature Dishes",
          subHeader:
            "Experience a gastronomic journey like never before with our delectable signature dishes that are crafted with meticulous care and finest ingredients. From classic favorites to innovative creations, our restaurant offers a diverse menu to tantalize your taste buds.",
          src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/16848d539b724b2bb71100f0523eeb04.jpg",
        },
        component2: {
          header: "Unwind in a Stylish Ambiance",
          subHeader:
            "Relish your dining experience in a stylish and welcoming ambiance that exudes charm and elegance. Whether you are dining alone, with friends, or hosting a special event, our restaurant provides the perfect setting to create lasting memories.",
          src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg",
        },
        component3: {
          header: "Exceptional Service with a Smile",
          subHeader:
            "Our dedicated team of professionals is committed to providing exceptional service with a warm smile. We prioritize customer satisfaction and aim to cater to your needs with efficiency and hospitality, making your visit truly memorable.",
          src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/5eef88dc893a46ef85756f96e9a79c72.jpg",
        },
        buttons: [],
    };      

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const highlightsData = homepage?.data?.highlights;

    const { layout, header, component1, component2, component3, buttons } = { ...fallbackHighlightsData, ...highlightsData };
    
    return (
        <div className="relative container mx-auto px-5">

            <div className="mt-10 flex items-center justify-center">
                <div className="relative group">
                    <p
                        className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start text-[var(--text)]"
                        dangerouslySetInnerHTML={{ __html: header }}
                    />
                </div>
            </div>


            {/* Component 1 */}
            <div className={`bg-[var(--card)] text-[var(--card-text)] mt-10 flex flex-col ${layout === 2 ? "md:flex-row-reverse" : "md:flex-row "} w-full rounded-2xl shadow-lg overflow-hidden`}>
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

                <div className={`${secondaryFont.className} w-full md:w-1/2 flex flex-col gap-4 p-6 md:p-10 text-center md:text-left justify-center`}>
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
            <div className={`bg-[var(--card)] text-[var(--card-text)] mt-10 flex flex-col ${layout === 2 ? "md:flex-row-reverse" : "md:flex-row "} w-full rounded-2xl shadow-lg overflow-hidden`}>
                <div className={`${secondaryFont.className} w-full md:w-1/2 flex flex-col gap-4 p-6 md:p-10 text-center md:text-left justify-center`}>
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
            <div className={`bg-[var(--card)] text-[var(--card-text)] mt-10 flex flex-col ${layout === 2 ? "md:flex-row-reverse" : "md:flex-row "} w-full rounded-2xl shadow-lg overflow-hidden`}>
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

                <div className={`${secondaryFont.className} w-full md:w-1/2 flex flex-col gap-4 p-6 md:p-10 text-center md:text-left justify-center`}>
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