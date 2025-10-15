"use client";

import { useUser } from "@/context/user_context";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Marquee from "react-fast-marquee";
import { IoClose } from "react-icons/io5";
import Auth from "../auth";
import axios from "axios";
import { abort } from "process";

interface FaqItem {
  Question: string;
  Answer: string;
}

export default function WebsiteBuilder() {
  const [query, setQuery] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [place, setPlace] = useState<{
    description: string;
    place_id: string;
  } | null>(null);

  const [results, setResults] = useState<
    Array<{ description: string; place_id: string }>
  >([]);

  const [showDemo, setShowDemo] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const { userId } = useUser();
  const sessionToken = useRef(
    [...Array(24)].map(() => Math.random().toString(36)[2]).join("")
  );

  const features = [
    {
      name: "Branded website",
      replaces: ["/images/replace-1.png", "/images/replace-2.png"],
    },
    {
      name: "Hosting & Security",
      replaces: ["/images/replace-3.png", "/images/replace-4.png"],
    },
    {
      name: "Built-In SEO & Ranking Boost",
      replaces: ["/images/replace-5.png", "/images/replace-6.png"],
    },
    {
      name: "Smart Online Ordering",
      replaces: ["/images/replace-7.png", "/images/replace-8.png"],
    },
    {
      name: "Interactive Dine-In",
      replaces: ["/images/replace-9.png", "/images/replace-10.png"],
    },
    {
      name: "Table Booking & Reservations",
      replaces: ["/images/replace-11.png", "/images/replace-12.png"],
    },
    {
      name: "Customer Loyalty & Rewards",
      replaces: ["/images/replace-13.png", "/images/replace-14.png"],
    },
    {
      name: "Referral Rewards",
      replaces: ["/images/replace-15.png", "/images/replace-16.png"],
    },
    {
      name: "Message & WhatsApp Campaigns",
      replaces: ["/images/replace-17.png", "/images/replace-18.png"],
    },
    {
      name: "AI Upselling + Bill Boosting",
      replaces: ["/images/replace-19.png", "/images/replace-20.png"],
    },
    {
      name: "Private Feedback + Reviews",
      replaces: ["/images/replace-21.png", "/images/replace-22.png"],
    },
    {
      name: "Tech Team / Maintenance",
      replaces: ["/images/replace-23.png", "/images/replace-24.png"],
    },
  ];

  const stories = [
    {
      name: "Sarah, Owner, Maple & Co. Bistro",
      text: "Our guests started bringing friends within days. It feels like free marketing.",
      img: "/images/female-user.png",
      bg: "bg-[#FFFFF0]",
    },
    {
      name: "David, Manager, The Harvest Table",
      text: "Referrals now bring 20% of our new customers. Setup was super easy.",
      img: "/images/male-user.png",
      bg: "bg-[#F0F1FF]",
    },
    {
      name: "Anthony, Owner, Oceanview Grill",
      text: "We love how guests share links on WhatsApp. New diners arrive already trusting us.",
      img: "/images/male-user.png",
      bg: "bg-[#F3FFF6]",
    },
    {
      name: "Rachel, Owner, The Rustic Spoon",
      text: "Referral Rewards cut our ad spend. Happy customers are our best promoters now.",
      img: "/images/female-user.png",
      bg: "bg-[#FFEEEE]",
    },
  ];

  const faq: FaqItem[] = [
    {
      Question: "Can I customize my website after it’s built?",
      Answer:
        "Absolutely. With Fuvii, you’re always in control. You can easily update menus, images, offers, or design elements anytime - no coding required.",
    },
    {
      Question: "Is hosting included?",
      Answer:
        "Yes. Every Fuvii website comes with secure, reliable hosting included, so you never have to worry about extra costs or technical setup.",
    },
    {
      Question: "Will my website rank on Google?",
      Answer:
        "Yes. Fuvii websites are built with SEO best practices and mobile-friendly design giving your restaurant the best chance to appear higher in local searches.",
    },
    {
      Question: "How fast can my website go live?",
      Answer:
        "In minutes. Once you set up your account, your site can be live the same day - fully branded with your menu, images, and online ordering.",
    },
    {
      Question: "What if I need help?",
      Answer:
        "We’ve got you covered. Our support team is always ready to help with setup, customization, or troubleshooting - so you can focus on running your restaurant.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggleAnswer(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  useEffect(() => {
    // Search via API with debounce
    const delayDebounceFn = setTimeout(() => {
      if (query.length > 2) {
        doAutoComplete(query);
      } else {
        doAutoComplete(null);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const doAutoComplete = async (input: string | null) => {
    if (!input) {
      setResults([]);
      return;
    }

    try {
      const { data } = await axios.get(
        `https://aiagent.fuvii.com/autocomplete?input_text=${input}&sessionToken=${sessionToken.current}`,
        {
          headers: { "ngrok-skip-browser-warning": "1" },
        }
      );
      if (data) {
        setResults(data);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.error("Error fetching autocomplete results:", error);
    }
  };

  const uploadImageToS3 = async (photoUrl: string) => {
    const pts = photoUrl.split("=");
    const resp = await axios
      .post("https://api.fuvii.com/image/download", {
        image: `${pts[0]}=w800-h800`,
      })
      .catch((err) => {
        console.log("error in getting image from Google");
      });

    return resp?.data?.message;
  };

  const getRestaurantDetails = async () => {
    setLoading(true);
    const { data } = await axios.get(
      `https://aiagent.fuvii.com/restaurant-details?place_id=${place?.place_id}`
    );

    const imgResp = await axios.post(
      `https://aiagent.fuvii.com/competition/placedetails`,
      {
        place_id: place?.place_id,
      }
    );

    if (data.additional_info) {
      // Save places_info
      await axios.post("https://api.fuvii.com/website/placesinfo/update", {
        content: data,
      });

      const payload: any = [];
      if (data.additional_info.what_we_stand_for) {
        payload.push({
          sectionName: "aboutus",
          data: {
            about: {
              layout: 1,
              header: "What we stand for?",
              subHeader: data.additional_info.description,
              image:
                "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/450466fbbc4247bab020f44c4d8570b8.jpg",
              foundingHeader: "📜 The Beginning",
              foundingStory1: data.additional_info.what_we_stand_for,
              foundingStory2: "",
            },
          },
        });

        payload.push({
          sectionName: "about",
          data: {
            about: {
              layout: 1,
              header: "What we stand for?",
              subHeader: data.additional_info.description,
              image:
                "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/450466fbbc4247bab020f44c4d8570b8.jpg",
              foundingHeader: "📜 The Beginning",
              foundingStory1: data.additional_info.what_we_stand_for,
              foundingStory2: "",
            },
          },
        });
      }

      // Contact
      payload.push({
        sectionName: "contactus",
        data: {
          contactus: {
            layout: 1,
            header: "Get in Touch With Us",
            subHeader:
              "Contact for a delightful dining experience. We are here to answer your queries.",
            email: "info@restaurant.com",
            address: data.additional_info.formatted_address,
            number: data.additional_info.formatted_phone_number,
            image:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg",
          },
        },
      });

      payload.push({
        sectionName: "contact",
        data: {
          contact: {
            layout: 1,
            header: "Get in Touch With Us",
            subHeader:
              "Contact for a delightful dining experience. We are here to answer your queries.",
            email: "info@restaurant.com",
            address: data.additional_info.formatted_address,
            number: data.additional_info.formatted_phone_number,
            image:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg",
          },
        },
      });

      // Menu
      payload.push({
        sectionName: "menu",
        data: {
          menuSection: {
            layout: 1,
            header: "Menu",
            subHeader: "Tantalizing Menu",
            menuImg:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg",
            menusData: data.additional_info?.dishes_list?.map(
              (d: any, idx: number) => ({
                id: idx + 1,
                title: d.dish,
                description: d.description,
                price: d.price,
              })
            ),
          },
          menuData: {
            layout: 1,
            header: "Menu",
            subHeader: "Tantalizing Menu",
            menuImg:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg",
            menusData: data.additional_info?.dishes_list?.map(
              (d: any, idx: number) => ({
                id: idx + 1,
                title: d.dish,
                description: d.description,
                price: d.price,
              })
            ),
          },
        },
      });

      // Update to S3
      let mainImage = null;
      if (imgResp?.data?.mainImage) {
        mainImage = await uploadImageToS3(imgResp?.data?.mainImage);
      }

      let otherImages = [];
      if (imgResp?.data?.otherImages) {
        otherImages = await Promise.all(
          imgResp?.data?.otherImages.map((p: string) => uploadImageToS3(p))
        );
      }

      payload.push({
        sectionName: "homepage",
        data: {
          hero: {
            layout: 1,
            header: `Welcome to ${data.additional_info?.name}!`,
            subHeader: data.additional_info?.tagline,
            image:
              mainImage ||
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/00148c36680a4d92b8d570d9c3228b9e.jpg",
            buttons: [],
          },
          about: {
            layout: 1,
            header: "What we stand for?",
            subHeader: data.additional_info.description,
            image:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/16848d539b724b2bb71100f0523eeb04.jpg",
            buttons: [],
          },
          highlights: {
            layout: 1,
            header: "Why us?",
            component1: {
              header: data.additional_info.why_us?.[0]?.title,
              subHeader: data.additional_info.why_us?.[0]?.description,
              src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/16848d539b724b2bb71100f0523eeb04.jpg",
            },
            component2: {
              header: data.additional_info.why_us?.[1]?.title,
              subHeader: data.additional_info.why_us?.[1]?.description,
              src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg",
            },
            component3: {
              header: data.additional_info.why_us?.[2]?.title,
              subHeader: data.additional_info.why_us?.[2]?.description,
              src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/5eef88dc893a46ef85756f96e9a79c72.jpg",
            },
            buttons: [],
          },
          menu: {
            layout: 1,
            header: "Menu",
            subHeader: "Exquisite Menu Selection",
            menuImg:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/54321d72b3f041e59f1d546e29f2e5c9.jpg",
            menusData: data.additional_info?.dishes_list?.map(
              (d: any, idx: number) => ({
                id: idx,
                title: d.dish,
                description: d.description,
                price: d.price,
              })
            ),
            buttons: [],
          },
          gallery: {
            layout: 1,
            header: "Our Gallery",
            photos:
              otherImages.filter((t) => t).length > 0
                ? otherImages.filter((t) => t)
                : [
                    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6a85968f74444a26bcb747c707968828.jpg",
                    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/c99f825fddb544b0b97bcc6714b39e84.jpg",
                    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/b3f8cb17b6774082bd72f777bf8ee9c5.jpg",
                    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/2b783b649a054ae2b04b90934f5d16ad.jpg",
                    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/64732e993d5a49558b20c93930fbb125.jpg",
                    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/17938dbe09e34af0977307ec9f8bce2e.jpg",
                  ],
            buttons: [],
          },
          contactus: {
            layout: 1,
            header: "Get in Touch With Us",
            subHeader:
              "Contact for a delightful dining experience. We are here to answer your queries.",
            email: "info@restaurant.com",
            address: data.additional_info.formatted_address,
            number: data.additional_info.formatted_phone_number,
            image:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg",
          },
          contact: {
            layout: 1,
            header: "Get in Touch With Us",
            subHeader:
              "Contact for a delightful dining experience. We are here to answer your queries.",
            email: "info@restaurant.com",
            address: data.additional_info.formatted_address,
            number: data.additional_info.formatted_phone_number,
            image:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/57031f6faef44a9891338cd175852808.jpg",
          },
          services: {
            layout: 1,
            header: "Our Services",
            component1: {
              header: "Fine Dining Experience",
              subHeader:
                "Enjoy a premium fine dining service where every meal is served with elegance and care. From carefully curated menus to personalized recommendations, we ensure a dining experience beyond expectations.",
              src: "/images/gallery-3.webp",
            },
            component2: {
              header: "Event & Catering Services",
              subHeader:
                "Host your special occasions with us or let us bring the flavors to you with our professional catering services. From birthdays to corporate events, we tailor everything to suit your needs.",
              src: "/images/gallery-8.webp",
            },
            component3: {
              header: "Dedicated Customer Care",
              subHeader:
                "Our service goes beyond the table. With a friendly and attentive team, we prioritize your comfort and satisfaction, ensuring every visit leaves you delighted.",
              src: "/images/gallery-6.jpg",
            },
            buttons: [],
          },
          map: {
            layout: 1,
            header: "Where to Find Us",
            addressData: [
              {
                id: 1,
                street: data.additional_info.formatted_address,
                location: "",
                mapUrl:
                  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.8831059005!2d81.640!3d21.230!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2922b12d4e4b8d%3A0x2f2!2sBhilai!5e0!3m2!1sen!2sin!4v1698234567890",
              },
            ],
            buttons: [],
          },
          commitment: {
            layout: 1,
            header: "Our Commitment to Excellence",
            subHeader:
              "We are dedicated to crafting exceptional culinary experiences that tantalize your taste buds and leave you craving for more. Our passion for quality and innovation sets us apart.",
            image:
              "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/effe68a16a1b4daf85c39b5f592e9ab4.jpg",
          },
          faq: {
            layout: 1,
            header: "Frequently Asked Questions",
            faqs: data.additional_info?.faq?.map((f: any) => ({
              question: f.question,
              answer: f.answer,
            })),

            buttons: [],
          },
          reviews: {
            layout: 1,
            headline: "Reviews",
            reviewsData: data.additional_info?.reviews?.map(
              (r: any, idx: number) => ({
                id: idx + 1,
                rating: r.rating,
                title: r.author_name,
                review: r.text,
              })
            ),

            buttons: [],
          },
          testimonials: {
            headline: "What Our Customers Say",
            layout: 1,
            testimonialsData: data.additional_info?.reviews?.map(
              (r: any, idx: number) => ({
                id: 1,
                name: r.author_name,
                role: "Customer",
                testimonial: r.text,
                image: r.profile_photo_url,
              })
            ),
            buttons: [],
          },
          blogs: {
            layout: 1,
            header: "Latest Blogs",
            blogs: [
              {
                title: "How to Enjoy Fine Dining",
                excerpt:
                  "Discover the art of fine dining and elevate your culinary experiences with our expert tips and insights.",
                image:
                  "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/effe68a16a1b4daf85c39b5f592e9ab4.jpg",
              },
              {
                title: "Catering Trends 2025",
                excerpt:
                  "Explore the latest catering trends and how they’re reshaping events and celebrations worldwide.",
                image:
                  "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9153542ab3684476a4ce0899eb9a6b45.jpg",
              },
              {
                title: "The Future of Customer Care",
                excerpt:
                  "A look at how businesses are evolving customer care for a more personalized and human touch.",
                image:
                  "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/269cbaae5b71447087294d6f3df9d600.jpg",
              },
            ],
            buttons: [],
          },
        },
      });

      // Save to website contect
      let slug = window.localStorage.getItem("website_slug");
      if (!slug) {
        slug = `website-${new Date().getTime()}`;
        window.localStorage.setItem("website_slug", slug);
      }
      await axios.post("https://api.fuvii.com/website/content/update", {
        content: payload,
        slug,
      });

      setShowDemo(true);
    } else {
      alert("Something went wrong. Please try again.");
      setPlace(null);
    }
    setLoading(false);
  };

  return (
    <div className="container bg-white mx-auto flex flex-col items-center justify-center pb-10 px-5 gap-15">
      <div className="flex flex-col items-center justify-center text-center gap-5 sm:gap-7 px-4 sm:px-6 md:px-0">
        <div className="max-w-xl">
          <p className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900">
            Build Your Restaurant Website in Minutes
          </p>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
            No Coding, No Hassle
          </p>
        </div>
        <div className="flex flex-col items-center justify-center w-full max-w-2xl gap-5 p-7 rounded-2xl shadow-2xl">
          {place ? (
            <div>
              <p className="text-left text-base font-medium">
                Selected Restaurant:
              </p>
              <p className="text-left text-base">{place.description}</p>
              <button
                onClick={() => setPlace(null)}
                className="text-sm text-fuviiblue underline text-left block mt-2"
              >
                Change Restaurant
              </button>
            </div>
          ) : (
            <input
              type="text"
              placeholder="Enter Your Restaurant Name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="px-4 py-3 rounded-xl border outline-0 w-full"
            />
          )}
          {results.length > 0 && (
            <div className="w-full max-h-72 overflow-y-auto border border-[#999999] rounded-xl">
              {results.map((item) => (
                <div
                  key={item.place_id}
                  onClick={async () => {
                    setQuery("");
                    setPlace(item);
                  }}
                  className="p-4 border-b border-[#999999] cursor-pointer hover:bg-gray-300 "
                >
                  {item.description}
                </div>
              ))}
            </div>
          )}
          {/* <textarea
            placeholder="Describe Your Restaurant e.g. Fine dining restaurant, Casual dining restaurant, Cloud Kitchen etc."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="px-4 py-2 rounded-xl border outline-0 w-full resize-none h-32"
          /> */}
          <button
            //href="/website-builder/demo"
            onClick={() => {
              if (loading) return;
              getRestaurantDetails();
            }}
            className="flex items-center justify-center w-full py-3 bg-[#7061F0] text-white rounded-xl font-bold text-xl"
          >
            {loading ? "Building your website..." : "Build My Website Now"}
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center text-center gap-5 md:gap-10 rounded-4xl py-15 px-5 lg:px-10">
        <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
          What You Get with Fuvii Website Builder
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10">
          <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] text-start justify-between">
            <div className="p-6 sm:p-10 space-y-4">
              <div className="flex gap-3">
                <Image
                  src="/images/tick.png"
                  alt=""
                  width={250}
                  height={250}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                  SEO Optimized Website
                </p>
              </div>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Rank higher on Google Search& Maps.
              </p>
            </div>
            <div className="flex items-end justify-center h-full w-full p-5">
              <Image
                src="/images/website-builder-1.png"
                alt=""
                width={700}
                height={700}
                className="w-full"
              />
            </div>
          </div>
          <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] justify-between text-start">
            <div className="p-6 sm:p-10 space-y-4">
              <div className="flex gap-3">
                <Image
                  src="/images/tick.png"
                  alt=""
                  width={250}
                  height={250}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                  Fully Branded& Easy Edits
                </p>
              </div>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Your logo, your colors, your menu, Update menu, photos, and
                offers anytime.
              </p>
            </div>
            <div className="flex items-end justify-center h-full w-full p-5">
              <Image
                src="/images/website-builder-2.png"
                alt=""
                width={700}
                height={700}
                className="w-full"
              />
            </div>
          </div>
          <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] text-start">
            <div className="p-6 sm:p-10 space-y-4">
              <div className="flex gap-3">
                <Image
                  src="/images/tick.png"
                  alt=""
                  width={250}
                  height={250}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                  Mobile friendly
                </p>
              </div>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Works perfectly on any device.
              </p>
            </div>
            <div className="flex items-center justify-center h-full w-full p-5">
              <Image
                src="/images/website-builder-3.jpg"
                alt=""
                width={700}
                height={700}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
          <div className="rounded-3xl sm:rounded-4xl bg-[#FFEEEE] gap-3 flex flex-col min-h-[24rem] text-start">
            <div className="p-6 sm:p-10 space-y-4">
              <div className="flex gap-3">
                <Image
                  src="/images/tick.png"
                  alt=""
                  width={250}
                  height={250}
                  className="w-5 h-5 sm:w-6 sm:h-6"
                />
                <p className="font-semibold text-lg sm:text-xl text-gray-800">
                  Hosting & SSL
                </p>
              </div>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Secure and fast, no extra cost.
              </p>
            </div>
            <div className="flex items-center justify-center h-full w-full p-5">
              <Image
                src="/images/website-builder-4.png"
                alt=""
                width={700}
                height={700}
                className="w-full max-w-[300px]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center text-center gap-5 md:gap-10 rounded-4xl w-full">
        <p className="font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight">
          Get advanced features
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 bg-[#FFFFF0] p-5 sm:py-10 rounded-2xl gap-10 sm:gap-20 w-full px-5 lg:px-10">
          <div className="flex items-center justify-center w-full shadow-xl rounded-2xl p-5">
            <div className="flex flex-col w-full items-start text-start gap-3">
              <p className="text-xl font-semibold">Interactive Dine-In</p>
              <p className="w-full max-w-[400px]">
                Let your guests order, pay, and call staff right from their
                table with a QR scan or tap. Cut staff costs by up to 70% while
                delivering faster, smarter service.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                <Link
                  href="/interactive-dining/demo"
                  className="block font-semibold py-2 px-4 text-base sm:text-md md:text-lg transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90"
                >
                  View Live Demo
                </Link>
                <Link
                  href="/interactive-dining"
                  className="border border-black text-black px-4 py-2 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center w-full shadow-xl rounded-2xl p-5">
            <div className="flex flex-col w-full items-start text-start gap-3">
              <p className="text-xl font-semibold">Online Ordering</p>
              <p className="w-full max-w-[400px]">
                Accept Takeout and Delivery orders directly from your own
                branded website or app. No middlemen, no commissions just direct
                orders from your customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                <Link
                  href="/online-ordering/demo"
                  className="font-semibold py-2 px-4 text-base sm:text-md md:text-lg transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90"
                >
                  View Live Demo
                </Link>
                <Link
                  href="/online-ordering"
                  className="border border-black text-black px-4 py-2 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center w-full shadow-xl rounded-2xl p-5">
            <div className="flex flex-col w-full items-start text-start gap-3">
              <p className="text-xl font-semibold">Table Reservation</p>
              <p className="w-full max-w-[400px]">
                Allow guests to book tables online in seconds. Reduce no-shows
                with automated reminders and keep your tables filled
                effortlessly.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                <Link
                  href="/table-reservation/demo"
                  className="font-semibold py-2 px-4 text-base sm:text-md md:text-lg transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90"
                >
                  View Live Demo
                </Link>
                <Link
                  href="/table-reservation"
                  className="border border-black text-black px-4 py-2 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center w-full shadow-xl rounded-2xl p-5">
            <div className="flex flex-col w-full items-start text-start gap-3">
              <p className="text-xl font-semibold">Loyalty Program</p>
              <p className="w-full max-w-[400px]">
                Turn first-time diners into regulars. Reward customers with
                points, perks, or discounts based on their visits and spending -
                all automated inside Fuvii.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                <Link
                  href="/loyalty-program/demo"
                  className="font-semibold py-2 px-4 text-base sm:text-md md:text-lg transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90"
                >
                  View Live Demo
                </Link>
                <Link
                  href="/loyalty-program"
                  className="border border-black text-black px-4 py-2 rounded-lg text-sm sm:text-base md:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#7061F0] text-white rounded-4xl p-10 flex flex-col items-center justify-center w-full mt-5">
        <p className="font-bold text-xl sm:text-2xl md:text-3xl xl:text-4xl leading-tight flex items-center justify-center">
          Designed for Restaurants, Not Techies
        </p>
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 pt-5 w-full">
          <div className="flex flex-col items-start justify-center gap-5">
            <div className="flex items-start justify-center gap-3">
              <Image
                src="/images/tick.png"
                alt=""
                width={250}
                height={250}
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
              <p className="font-semibold text-lg sm:text-xl text-white">
                No coding. No agencies. No stress.
              </p>
            </div>
            <div className="flex items-start justify-center gap-3">
              <Image
                src="/images/tick.png"
                alt=""
                width={250}
                height={250}
                className="w-5 h-5 sm:w-6 sm:h-6"
              />
              <p className="font-semibold text-lg sm:text-xl text-white">
                Just drag, drop, and serve more customers.
              </p>
            </div>
          </div>
          <button className="bg-white p-2 text-black rounded-lg">
            Sign Up Now at Fuvii.com
          </button>
        </div>
      </div>

      <>
        <div className="flex flex-col items-center justify-center text-center gap-4 px-4 py-8">
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold max-w-4xl leading-tight text-[#7061F0]">
            Everything Your Restaurant Needs Without Paying for 10 Different
            Tools
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full md:w-[700px] border-separate border-spacing-y-4 text-sm md:text-base">
            <thead>
              <tr>
                <th className="py-2 text-left text-[16px] md:text-xl font-semibold">
                  Features
                </th>
                <th className="py-2 text-left text-[16px] md:text-xl font-semibold">
                  Replaces
                </th>
                <th className="py-2 text-left text-[16px] md:text-xl font-semibold text-[#7061F0]">
                  Fuvii plan
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr key={index}>
                  <td className="py-2 font-semibold">{feature.name}</td>
                  <td className="py-2">
                    {feature.replaces.map((imgSrc, imgIndex) => (
                      <img
                        key={imgIndex}
                        src={imgSrc}
                        alt="Replaces"
                        className="inline w-5 h-5 md:w-6 md:h-6 mr-2"
                      />
                    ))}
                  </td>
                  <td className="pl-6">
                    <img
                      src="/images/tick.png"
                      alt="Tick"
                      className="w-5 h-5 md:w-6 md:h-6"
                    />
                  </td>
                </tr>
              ))}
              <tr>
                <td className="py-2 font-semibold">Overall Cost</td>
                <td className="py-2">
                  <p className="font-semibold">$1,868/month</p>
                </td>
                <td className="pl-3">
                  <p className="font-semibold text-[#7061F0]">$99/month</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </>

      <div className="flex flex-col items-center justify-center gap-10">
        <div className="w-full max-w-md flex flex-col items-center justify-center gap-3">
          <p className="font-bold text-xl sm:text-2xl md:text-3xl xl:text-4xl leading-tight flex items-center justify-center">
            Transparent Pricing
          </p>
          <p className="text-xl text-center">
            All the tools you need to grow - in one powerful platform.
          </p>
          <button className="w-full py-2 bg-[#24A07E] text-white text-xl font-bold rounded-md">
            SIMPLE PRICING. ZERO COMMISSION.
          </button>
        </div>
        <div className="w-full max-w-md flex flex-col items-center justify-center gap-3 shadow-xl p-5 rounded-2xl border border-gray-100">
          <p className="font-bold text-xl sm:text-2xl md:text-3xl xl:text-4xl leading-tight flex items-center justify-center">
            Just $99/month
          </p>
          <div className="flex flex-col items-start justify-start w-full">
            <div className="flex items-center justify-center pl-5 gap-3">
              <img src="/images/green-tick.png" alt="" className="w-5 h-5" />
              <p className="text-xl text-center">No hidden fees</p>
            </div>
            <div className="flex items-center justify-center pl-5 gap-3">
              <img src="/images/green-tick.png" alt="" className="w-5 h-5" />
              <p className="text-xl text-center">Go live in hours - not days</p>
            </div>
          </div>
          <button className="w-full py-3 bg-[#EA7C24] text-white text-xl font-bold rounded-md">
            Sign Up Now at Fuvii.com
          </button>
        </div>
      </div>

      <div className="container mx-auto flex flex-col items-center justify-center gap-10">
        <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight text-center">
          Success Stories from Restaurants Using Fuvii
        </p>

        <div className="max-w-screen">
          {/* Row 1 - scroll left */}
          <Marquee
            gradient={false}
            speed={40}
            direction="left"
            className="py-10"
          >
            {[...stories, ...stories].map((story, index) => (
              <div
                key={index}
                className={`flex items-start justify-center gap-5 min-w-[22rem] max-w-[32rem] ${story.bg} p-7 rounded-4xl shadow-xl mx-3`}
              >
                <Image
                  src={story.img}
                  alt={story.name}
                  width={300}
                  height={300}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="flex flex-col gap-2">
                  <p className="font-semibold text-lg">{story.name}</p>
                  <p>"{story.text}"</p>
                </div>
              </div>
            ))}
          </Marquee>

          {/* Row 2 - scroll right */}
          <Marquee
            gradient={false}
            speed={40}
            direction="right"
            className="pb-10"
          >
            {[...stories, ...stories].map((story, index) => (
              <div
                key={index}
                className={`flex items-start justify-center gap-5 min-w-[22rem] max-w-[32rem] ${story.bg} p-7 rounded-4xl shadow-xl mx-3`}
              >
                <Image
                  src={story.img}
                  alt={story.name}
                  width={300}
                  height={300}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="flex flex-col gap-2">
                  <p className="font-semibold text-lg">{story.name}</p>
                  <p>"{story.text}"</p>
                </div>
              </div>
            ))}
          </Marquee>
        </div>
      </div>

      <div className="container mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-center gap-7">
        <p className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight text-center lg:text-start lg:w-2/5">
          Frequently Asked Questions
        </p>
        <div className="flex flex-col gap-5 lg:gap-7 w-full lg:w-3/5">
          {faq.map((item, index) => (
            <div
              key={index}
              className="p-5 border-b border border-[#7061F0] rounded-xl"
            >
              <div
                className="flex items-start justify-between py-2 cursor-pointer gap-2"
                onClick={() => toggleAnswer(index)}
              >
                <p className="font-semibold text-lg mb-2">{item.Question}</p>
                <button className="text-2xl font-bold text-gray-500 focus:outline-none cursor-pointer">
                  {openIndex === index ? "-" : "+"}
                </button>
              </div>
              {openIndex === index && (
                <p className="text-gray-700 py-2 border-t border-gray-300">
                  {item.Answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {showSignup && <Auth onClose={() => setShowSignup(false)} />}

      {showDemo && (
        <div className="fixed w-full h-dvh bg-black/30 left-0 top-0 z-50">
          <div className="w-full h-full flex flex-col">
            <div className="flex flex-row items-center bg-black rounded-md px-5 py-3.5">
              <div className="flex flex-row items-center flex-1">
                <p className="text-lg font-medium text-white">
                  Edit and save your page content instantly
                </p>
              </div>
              <IoClose
                size={27}
                color="#fff"
                className="ml-5"
                onClick={() => setShowDemo(false)}
              />
            </div>
            <div className="flex-1">
              <iframe
                className="w-full h-full"
                src="/website-builder/demo"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
