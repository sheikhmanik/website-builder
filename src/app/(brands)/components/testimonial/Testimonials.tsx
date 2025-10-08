"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";
import Slider from "react-slick";
import { useWebsiteData } from "../store/WebsiteDataContext";

export default function Testimonials() {

    const { data, loading } = useWebsiteData();
    
    if (loading) return null;
    
    if (!data) return <p>No data available</p>;
    
    const testimonialPage = data.find((s: any) => s.sectionName === "testimonial");
    
    const testimonialSection = testimonialPage?.data?.testimonialsSection;
  
    if (!testimonialSection) return null;

    const { layout, headline, testimonialsData = [] } = testimonialSection;
  
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 5000,
      arrows: true,
    };

    return (
        <div className="relative container mx-auto my-10 px-4">

            {/* <style jsx>{`
                :global(.slick-prev:before),
                :global(.slick-next:before) {
                    color: #f97316 !important;
                    font-size: 24px !important;
                }

                :global(.slick-dots li button:before) {
                    color: #f97316 !important;
                    font-size: 10px !important;
                    opacity: 0.5 !important;
                }

                :global(.slick-dots li.slick-active button:before) {
                    opacity: 1 !important;
                }
            `}</style> */}
            
            <div className="flex items-center justify-center">
                <p
                    className="text-3xl font-bold text-center mb-8"
                    dangerouslySetInnerHTML={{ __html: headline }}
                />
            </div>

            { layout == 1 && (
                <div className="px-5 ">
                    <Slider {...settings} className="w-slide">
                        {testimonialsData.map((t: any) => (
                            <div key={t.id} className="px-2 pb-2 bg-[var(--card)] text-[--card-text] rounded-2xl">
                                <div className=" p-4 flex flex-col items-center text-center gap-2">
                                    <Image
                                        src={t.image}
                                        alt={t.name}
                                        width={80}
                                        height={80}
                                        className="rounded-full border-4 border-orange-200 object-cover w-28 h-28"
                                    />
                                    <p
                                        className="testimonial-content italic max-w-2xl "
                                        dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                    />
                                    <div className="flex flex-col items-center">
                                        <small
                                            className="font-bold "
                                            dangerouslySetInnerHTML={{ __html: t.name }}
                                        />
                                        <span
                                            className="text-sm"
                                            dangerouslySetInnerHTML={{ __html: t.role }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            )}
            
            { layout == 2 && (
                <div className="px-5">
                    <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                        {testimonialsData.map((t: any) => (
                            <div key={t.id} className="px-2 pb-2 w-full bg-[var(--card)] text-[--card-text]">
                                <div className="shadow-md rounded-lg p-4 flex flex-col items-start hover:shadow-lg transition gap-5 h-full">
                                    <p
                                        className=""
                                        dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                    />
                                    <div className="flex flex-col items-start gap-1">
                                        <small
                                            className="font-bold "
                                            dangerouslySetInnerHTML={{ __html: t.name }}
                                        />
                                        <span
                                            className="text-sm"
                                            dangerouslySetInnerHTML={{ __html: t.role }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            { layout == 3 && (
                <div className="px-5">
                    <Slider className="w-slide">
                        {testimonialsData.map((t: any, i: any) => (
                            <div key={t.id} className="px-2 pb-2 text-[--card-text]">
                                <div className="relative pl-3 sm:pl-5 lg:pl-10 border-l-4 border-orange-400 flex">
                                    <div className="flex items-start gap-4">
                                        <Image
                                            src={t.image}
                                            alt={t.name}
                                            width={100}
                                            height={100}
                                            className="rounded-full object-cover flex-shrink-0 w-20 h-20 sm:w-28 sm:h-28"
                                        />
                                        <div>
                                            <p
                                                className="testimonial-content italic mb-2 "
                                                dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                            />
                                            <p
                                                className="font-bold"
                                                dangerouslySetInnerHTML={{ __html: t.name }}
                                            />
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

            { layout == 4 && (
                <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {testimonialsData.map((t: any) => (
                        <div key={t.id} className="px-2 pb-2">
                            <div className="relative p-5 border-l-4 border-orange-400 flex h-full bg-[var(--card)] text-[--card-text]">
                                <div className="flex items-start gap-4">
                                    <Image
                                        src={t.image}
                                        alt={t.name}
                                        width={100}
                                        height={100}
                                        className="rounded-full object-cover flex-shrink-0 w-20 h-20 sm:w-28 sm:h-28"
                                    />
                                    <div>
                                        <p
                                            className="testimonial-content italic mb-2 "
                                            dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                        />
                                        <p
                                            className="font-bold"
                                            dangerouslySetInnerHTML={{ __html: t.name }}
                                        />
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
            )}

        </div>
    )
}