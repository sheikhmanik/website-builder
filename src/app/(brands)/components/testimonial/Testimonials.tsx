"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";
import Slider from "react-slick";
import { useWebsiteData } from "../store/WebsiteDataContext";

export default function Testimonials() {

    const fallbackTestimonialsSection = {
        layout: 1,
        headline: "What Our Customers Say",
        testimonialsData: [
            {
              "id": 1,
              "name": "Sophia Johnson",
              "role": "Restaurant Owner",
              "testimonial": "The no-code builder made my website launch painless. Our sales have increased by 40% since we added online ordering!",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/4de045aba17247928852c7b4192637fa.webp"
            },
            {
              "id": 2,
              "name": "Liam Carter",
              "role": "Food Blogger",
              "testimonial": "I was able to create a beautiful, responsive site without writing a single line of code. Highly recommended!",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/80450d5b528c4c71a8dc2787cd67c918.webp"
            },
            {
              "id": 3,
              "name": "Ava Patel",
              "role": "Catering Manager",
              "testimonial": "The testimonial section with rich text editing is fantastic — our customers love sharing their experiences.",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/386c01792011439fb6f023d319be389d.jpeg"
            },
            {
              "id": 4,
              "name": "Noah Williams",
              "role": "Chef",
              "testimonial": "The builder is intuitive and powerful. My site looks better than I ever imagined!",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/899de08ebe48424395585ade58bec9f0.jpeg"
            },
            {
              "id": 5,
              "name": "Emily Davis",
              "role": "Bakery Owner",
              "testimonial": "With the drag-and-drop editor, I built my online store in under an hour. Now I get orders from across the city!",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/f7e0d736b614446e8cffdbd33bcd81e0.jpeg"
            },
            {
              "id": 6,
              "name": "James Wilson",
              "role": "Café Manager",
              "testimonial": "The pre-made layouts are gorgeous. I switched designs in seconds without breaking anything.",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a02c22885ec5471890b5700e0e82c842.webp"
            },
            {
              "id": 7,
              "name": "Olivia Thompson",
              "role": "Event Planner",
              "testimonial": "Having the ability to add and edit testimonials live on the site has been a game-changer for client trust.",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c43960c040c34118a338127f825c183a.jpg"
            },
            {
              "id": 8,
              "name": "Benjamin Lee",
              "role": "Food Photographer",
              "testimonial": "The website builder integrates perfectly with my portfolio. Clients can now book me directly online.",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/12533cc6e7a645ffa49679911431b52c.webp"
            },
            {
              "id": 9,
              "name": "Isabella Martinez",
              "role": "Small Business Owner",
              "testimonial": "I love how customizable everything is. The builder truly adapts to my brand style.",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/0b6c6dab21e04b36a45367952cc2a8d0.jpg"
            },
            {
              "id": 10,
              "name": "Ethan Robinson",
              "role": "Food Truck Owner",
              "testimonial": "My business went from being local-only to taking orders from the entire state — all thanks to the website.",
              "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/99a7caddb59e4eaf9d65ec9d961fc0b2.webp"
            }
        ],
    };

    const { data, loading } = useWebsiteData();
    
    if (loading) return null;
    
    if (!data) return <p>No data available</p>;
    
    const testimonialPage = data.find((s: any) => s.sectionName === "testimonial");
    
    const testimonialSection = testimonialPage?.data?.testimonialsSection;

    const { layout, headline, testimonialsData = [] } = { ...fallbackTestimonialsSection, ...testimonialSection };
  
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