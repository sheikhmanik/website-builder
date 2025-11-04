"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";
import Slider from "react-slick";
import { useEffect, useState } from "react";
import { useWebsiteData } from "../../store/WebsiteDataContext";
import { useFont } from "../../store/FontContext";

interface Testimonial {
    id: number;
    name: string;
    role: string;
    image: string;
    testimonial: string;
}

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
    buttonStyle: "filled" | "bordered";
};

export default function Testimonials() {

    const { secondaryFont } = useFont();

    const fallbackTestimonials = {
        layout: 1,
        headline: "What Our Customers Say",
        testimonialsData: [
          {
            id: 1,
            name: "John Doe",
            role: "CEO, ExampleCorp",
            image:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/453f6d7255994d52a9db01789c8414dd.jpg",
            testimonial:
              "Fuvii transformed our online presence! The service was outstanding and the results speak for themselves.",
          },
          {
            id: 2,
            name: "Jane Smith",
            role: "Marketing Head, BrandX",
            image:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/453f6d7255994d52a9db01789c8414dd.jpg",
            testimonial:
              "Absolutely amazing experience. The team was professional, attentive, and delivered beyond expectations.",
          },
          {
            id: 3,
            name: "Alice Johnson",
            role: "Freelancer",
            image:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/453f6d7255994d52a9db01789c8414dd.jpg",
            testimonial:
              "I love how intuitive and user-friendly everything is. Highly recommend Fuvii for anyone looking to level up their website.",
          },
        ],
        buttons: [
          {
            id: 101,
            text: "Read More",
            bgColor: "#3B82F6",
            textColor: "#FFFFFF",
            url: "#",
          },
          {
            id: 102,
            text: "Contact Us",
            bgColor: "#F97316",
            textColor: "#FFFFFF",
            url: "#",
          },
        ],
    };      

    const { data, loading } = useWebsiteData();

    if (loading) return null;
    if (!data) return <p>No data available</p>;

    const homepage = data.find((s: any) => s.sectionName === "homepage");
    const testimonialsSection = homepage?.data?.testimonials;

    const { layout, headline, testimonialsData = [], buttons } = { ...fallbackTestimonials, ...testimonialsSection };

    const [slidesToShow, setSlidesToShow] = useState(5);
    const [slidesToScroll, setSlidesToScroll] = useState(5);
    
    useEffect(() => {
        const updateSlides = () => {
            const screenWidth = window.innerWidth;
            if (screenWidth < 500) {
                setSlidesToShow(1);
                setSlidesToScroll(1);
            } else if (screenWidth < 1040) {
                setSlidesToShow(2);
                setSlidesToScroll(2);
            } else {
                setSlidesToShow(3);
                setSlidesToScroll(3);
            }
        };
        updateSlides();
        window.addEventListener("resize", updateSlides);
        return () => window.removeEventListener("resize", updateSlides);
    }, []);
    
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow,
        slidesToScroll,
        autoplay: true,
        autoplaySpeed: 5000,
        arrows: true,
    };

    return (
        <div className="relative container mx-auto px-4">

            <div className="flex flex-col items-center justify-center gap-4 mb-10">
                <div className="relative group">
                    <p
                        className="font-bold text-2xl"
                        dangerouslySetInnerHTML={{ __html: headline }}
                    />
                </div>
            </div>

            { layout == 1 && (
                <div className={`${secondaryFont.className} px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4`}>
                    {testimonialsData.map((t: Testimonial, idx: number) => (
                        <div key={idx} className="px-2 pb-2">
                            <div className="relative pl-3 sm:pl-5 lg:pl-10 border-l-4 border-orange-400 flex h-full p-3 rounded-2xl bg-[var(--card)] text-[var(--card-text)]">
                                <div className="flex items-start gap-4">
                                    <Image
                                        src={t.image}
                                        alt={t.name}
                                        width={100}
                                        height={100}
                                        className="rounded-full object-cover flex-shrink-0 w-20 h-20 sm:w-28 sm:h-28"
                                    />
                                    <div>
                                        <div className="relative group">
                                            <p
                                                className="testimonial-content italic mb-2"
                                                dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                            />
                                        </div>
                                        <div className="relative group">
                                            <p
                                                className="font-semibold"
                                                dangerouslySetInnerHTML={{ __html: t.name }}
                                            />
                                        </div>
                                        <div className="relative group">
                                            <span
                                                className="text-sm"
                                                dangerouslySetInnerHTML={{ __html: t.role }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            { layout == 2 && (
                <div className={`${secondaryFont.className} px-5`}>
                    <Slider {...settings} className="w-slide">
                        {testimonialsData.map((t: Testimonial) => (
                            <div key={t.id} className="px-2 pb-2">
                                <div className=" p-4 flex flex-col items-center text-center gap-2 bg-[var(--card)] text-[var(--card-text)]">
                                    <Image
                                        src={t.image}
                                        alt={t.name}
                                        width={80}
                                        height={80}
                                        className="rounded-full border-4 border-orange-200 object-cover w-28 h-28"
                                    />
                                    <div className="relative group">
                                        <p
                                            className="testimonial-content italic max-w-2xl"
                                            dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                        />
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <div className="relative group">
                                            <small
                                                className="font-semibold"
                                                dangerouslySetInnerHTML={{ __html: t.name }}
                                            />
                                        </div>
                                        <div className="relative group">
                                            <span
                                                className="text-sm"
                                                dangerouslySetInnerHTML={{ __html: t.role }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            )}

            {layout == 3 && (
                <div className={`${secondaryFont.className} px-5`}>
                    <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                        {testimonialsData.map((t: Testimonial) => (
                            <div key={t.id} className="px-2 pb-2 w-full">
                                <div className="shadow-md rounded-lg p-4 flex flex-col items-start hover:shadow-lg transition gap-5 h-full bg-[var(--card)] text-[var(--card-text)]">
                                    <div className="relative group">
                                        <p
                                            className=""
                                            dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                        />
                                    </div>
                                    <div className="flex flex-col items-start gap-1">
                                        <div className="relative group">
                                            <small
                                                className="font-semibold"
                                                dangerouslySetInnerHTML={{ __html: t.name }}
                                            />
                                        </div>
                                        <div className="relative group">
                                            <span
                                                className="text-sm"
                                                dangerouslySetInnerHTML={{ __html: t.role }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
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
    )
}