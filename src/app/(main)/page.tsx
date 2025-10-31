"use client";
import AiAgent2 from "@/components/ai-agent/comps/AiAgent2";
import Auth from "@/components/auth";
import MetaTags from "@/components/meta_tags";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaStar } from "react-icons/fa";

export default function Home() {
  const [active, setActive] = useState("Website Builder");
  const [showSignup, setShowSignup] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<
    Array<{ description: string; place_id: string }>
  >([]);
  const [loading, setLoading] = useState(false);
  const [loadText, setLoadText] = useState("Analyzing...");
  const [place, setPlace] = useState<{
    description: string;
    place_id: string;
  } | null>(null);
  const [result, setResult] = useState<{
    title: string;
    keywords: string[];
    llm_info: {
      locality: string[];
      dishes_list: string[];
    };
    seo_keywords: {
      //primary_keywords: string[];
      //long_tail_keywords: string[];
      primary_keywords: string[];
      positive_keywords: string[];
      negative_keywords: string[];
    };
    extracted_data: {
      user_reviews_summary: string[];
      most_relevant_descriptions: string[];
    };
    competition: Record<
      string,
      {
        my_rank: number;
        competitors: {
          name: string;
          address: string;
          rating: number;
          reviews: number;
          distance_km: number;
        }[];
      }
    >;
  } | null>(null);
  const { push } = useRouter();
  const sessionToken = useRef(
    [...Array(24)].map(() => Math.random().toString(36)[2]).join("")
  );

  const features = [
    {
      title: "Website Builder",
      desc: "Launch a restaurant site built to convert visitors.",
      img: "/images/platform-1.png", // Replace with actual path or image import
    },
    {
      title: "SEO Agent",
      desc: "Rank higher on Google & Maps with smart, local optimization.",
      img: "/images/platform-2.png",
    },
    {
      title: "Online Ordering",
      desc: "Drive direct orders without commissions.",
      img: "/images/platform-3.png",
    },
    {
      title: "Table Reservations",
      desc: "Fill more seats with effortless booking.",
      img: "/images/platform-4.png",
    },
    {
      title: "Interactive Dining",
      desc: "Enhance the in-restaurant experience with digital tools.",
      img: "/images/platform-5.png",
    },
  ];

  const tabs = [
    "Website Builder",
    "Online Ordering",
    "Table Booking",
    "Interactive Dine-In",
    "Loyalty Program",
    "Review Management",
    "Feedback",
  ];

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
        `https://aiagent.fuvii.com/autocomplete?input_text=${input}&sessionToken=${sessionToken.current}`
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

  return (
    <>
      <MetaTags
        title="AI Marketing and Growth Agents for Restaurants | Fuvii"
        descrition="Fuvii helps restaurants grow with AI agents for SEO, online orders, reservations & reviews. Build your restaurant website, Boost Google rankings & attract more customers."
        keywords="AI agents for restaurant growth, restaurant AI SEO agent, restaurant growth automation, AI marketing for restaurants, restaurant local SEO AI, restaurant ordering & reservations AI"
      />

      <div className="flex flex-col w-full">
        <div className="w-[92%] mx-auto flex flex-col mt-3 sm:mt-7">
          {/* <h2 className="text-4xl text-black font-bold text-center">
            The Growth OS for Restaurants
          </h2>
          <p className="text-base text-black text-center font-semibold mt-1">
            Run your restaurant. Grow your customer base. All in one platform.
          </p> */}
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            <div className="flex flex-col flex-1">
              <h1 className="font-bold text-3xl sm:text-[32px] leading-tight text-gray-900 text-center sm:text-left">
                {/* AI Agents that grow your Restaurant 24/7 */}
                {/*Restaurant AI that Brings More Revenue and Glowing Reviews*/}
                The Restaurant AI Platform That Grows Customers, Reviews, and
                Revenue — Without a Growth Team
              </h1>
              <p className="text-xl sm:2xl text-black font-semibold mt-4 text-center sm:text-left">
                {/* Fuvii's AI agents never sleep. They optimize your SEO, fine-tune
                Google listings, send smart emails, collect 5-star reviews, and
                bring guests back — all while you focus on running your
                restaurant. */}
                {/*From reservations to self-ordering to collecting 5 star reviews
                — Fuvii&apos;s AI keeps your tables full and your customers
                happy*/}
                No marketing team. No agencies. No staff required — our AI
                handles your growth automatically, 24/7
              </p>
              <p className="mt-8 font-normal text-base">
                {/* See how you stack up against competitors and win more local
              searches. */}
                Check your restaurant&apos;s ranking on Google Maps and Search
                &ndash; and compare it with nearby competitors.
              </p>
              <div className="flex flex-col items-start justify-center w-full gap-4 mt-4">
                {place ? (
                  <div>
                    <p className="text-left text-base font-medium">
                      Selected Restaurant:
                    </p>
                    <p className="text-left text-base">{place.description}</p>
                    <button
                      onClick={() => {
                        setResult(null);
                        setPlace(null);
                      }}
                      className="text-sm text-fuviiblue underline text-left block mt-2"
                    >
                      Change Restaurant
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      type="text"
                      //ref={inputRef}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      //onFocus={handleFocus}
                      placeholder="Enter Your Restaurant Name"
                      className="px-4 py-4 rounded-xl border border-[#999999] outline-0 w-full"
                    />
                    {results.length > 0 && (
                      <div className="w-full max-h-72 overflow-y-auto border border-[#999999] rounded-xl">
                        {results.map((item) => (
                          <div
                            key={item.place_id}
                            onClick={async () => {
                              setQuery("");
                              setPlace(item);
                              //setShowSignup(true);
                            }}
                            className="p-4 border-b border-[#999999] cursor-pointer hover:bg-gray-300 "
                          >
                            {item.description}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
                {!result?.title && (
                  <button
                    onClick={() => {
                      if (!place) return;
                      push(
                        `/free-keyword-analysis-tool?place_id=${place.place_id}&description=${place.description}`
                      );
                    }}
                    className="flex items-center justify-center px-10 py-2 bg-[#7061F0] text-white rounded-lg font-bold text-lg w-full"
                  >
                    {/* Analyze */}
                    See your ranking & competitors in 2 mins
                  </button>
                )}
              </div>
              {/* <div className="flex flex-row items-center mt-5 gap-3 w-[90%] sm:w-full mx-auto">
                <Link
                  //href={"https://fuvii.com/merchant/signup"}
                  href={"/ai-agent"}
                  //target="_blank"
                  className="block flex-1"
                >
                  <button className="text-base font-semibold text-white bg-[#285241] border-solid border-[1px] border-black rounded-md px-3 py-2.5 cursor-pointer hover:bg-black w-full">
                    Start Winning Diners Today
                  </button>
                </Link>
              </div> */}
              {/* <Link
                href={"/pricing"}
                className="block text-center text-fuviiblue underline text-sm mt-1.5"
              >
                See Our Pricing
              </Link> */}
            </div>
            <div className="flex-1">
              <img
                src="/images/home_image_new1.png"
                alt="Fucii"
                width={100}
                height={100}
                className="w-full h-auto"
              />
            </div>
          </div>
          {/* <div className="flex flex-col sm:flex-row items-center gap-5 justify-center mt-7">
            <div className="flex flex-row items-center gap-2">
              <FaStar size={20} className="text-[#ffcd00]" />
              <p className="text-base text-black font-medium">No Contract</p>
            </div>
            <div className="flex flex-row items-center gap-2">
              <FaStar size={20} className="text-[#ffcd00]" />
              <p className="text-base text-black font-medium">
                No Credit Card Required
              </p>
            </div>
            <div className="flex flex-row items-center gap-2">
              <FaStar size={20} className="text-[#ffcd00]" />
              <p className="text-base text-black font-medium">
                24/7 Human Support
              </p>
            </div>
          </div> */}
        </div>
      </div>

      {/* {place && result?.title && (
        <div className="w-[92%] mx-auto my-16">
          <AiAgent2 result={result} place={place} />
        </div>
      )} */}

      <div className="w-[92%] mx-auto">
        <div className="container mx-auto w-full flex flex-col items-center justify-center gap-6 sm:gap-8 md:gap-10 px-4 sm:px-8 md:px-12 lg:px-20 mt-20">
          <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-[90%] sm:max-w-[80%] md:max-w-[70%]">
            Meet the AI Agents Behind Fuvii
          </p>
          <div className="grid grid-cols-3 lg:grid-cols-7 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-14">
            {[
              {
                img: "/images/retention_agent_icon.png",
                label: "Retention Agent",
                w: "w-full",
                link: "/ai-agents/retention-agent",
              },
              {
                img: "/images/visibility_agent_icon.png",
                label: "Visibility Agent",
                w: "w-full",
                link: "/ai-agents/visibility-agent",
              },
              {
                img: "/images/ai_website_icon.png",
                label: "AI Website + Chatbot Agent",
                w: "w-full",
                link: "/ai-agents/website-builder-agent",
              },
              {
                img: "/images/gbp_agent_icon.png",
                label: "GBP Agent",
                w: "w-full",
                link: "/ai-agents/gbp-agent",
              },
              {
                img: "/images/review_boost_agent_icon.png",
                label: "Review Boost Agent",
                w: "w-full",
                link: "/ai-agents/review-boost-agent",
              },
              {
                img: "/images/social_reach_agent_icon.png",
                label: "Social Reach Agent",
                w: "w-full",
                link: "/ai-agents/social-reach-agent",
              },
              {
                img: "/images/upsell_agent_icon.png",
                label: "Upsell Agent",
                w: "w-full",
                link: "/ai-agents/upsell-agent",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-2 sm:gap-3 text-center"
              >
                {/* Icon Container */}
                <Link className="flex flex-col items-center" href={item.link}>
                  <div className="bg-white rounded-full w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 flex items-center justify-center">
                    {/* {item.stars ? (
                    <div className="flex gap-[1.5px] sm:gap-[2px]">
                      {[...Array(5)].map((_, i) => (
                        <img
                          key={i}
                          src={item.img}
                          alt=""
                          className="w-[8px] sm:w-[10px] md:w-[12px]"
                        />
                      ))}
                    </div>
                  ) : ( */}
                    <img
                      src={item.img}
                      alt={item.label}
                      className={`${
                        item.w || "w-10 sm:w-12 md:w-14"
                      } object-contain`}
                    />
                    {/* )} */}
                  </div>
                  <p className="text-xs sm:text-sm md:text-base text-[#7061F0] font-medium leading-tight">
                    {item.label}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* How fuvii ai would help */}
        <div className="flex flex-col items-center justify-center pt-5 md:pt-10 mt-10">
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl">
              {" "}
              How Fuvii AI Agents Will Help Your Restaurant
            </p>
            <p className="text-[#999999] max-w-4xl">
              Fuvii&apos;s AI Agents work 24/7 to grow your restaurant&apos;s
              visibility, boost orders, and keep customers coming back for more.
              Each AI Agent is designed to handle a specific part of your
              business so you can focus on serving great food while AI takes
              care of growth.
            </p>
          </div>

          {/* Retention agent */}
          <div className="flex flex-col-reverse sm:flex-row items-start justify-between w-full pt-7 gap-5">
            <img
              src="/images/retention-agent-big.png"
              alt=""
              className="w-full md:w-1/2"
            />
            <div className="w-full md:w-1/2 md:pt-5">
              <div className="flex flex-col items-start justify-start">
                {/* Reviews Agent Section */}
                <div className="container mx-auto w-full flex flex-col items-start justify-start gap-2.5 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
                  <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                    Retention Agent
                  </p>
                  <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                    Keep your customers coming back automatically.
                  </p>
                  <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                    Every loyal customer means higher lifetime value, more
                    word-of-mouth, and steadier revenue.
                  </p>
                  <p className="text-gray-900 text-base sm:text-lg">
                    Fuvii&apos;s AI Retention Agent makes it effortless:
                  </p>
                  <div className="flex flex-col gap-3 w-full max-w-lg mt-1">
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Brings back past diners</strong> with perfectly
                        timed, personalized offers
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Celebrates birthdays & milestones</strong> to
                        make every guest feel special
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Builds loyalty automatically</strong> through
                        rewards, points, and exclusive perks
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Boosts repeat orders & revenue</strong> - all
                        through WhatsApp, SMS, and Email
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visibility agent */}
          <div className="flex flex-col-reverse sm:flex-row-reverse items-start justify-between w-full pt-18 gap-5">
            <img
              src="/images/visibility-agent-big.png"
              alt=""
              className="w-full md:w-1/2"
            />
            <div className="w-full md:w-1/2 md:pt-5">
              <div className="flex flex-col items-start justify-start">
                {/* Reviews Agent Section */}
                <div className="container mx-auto w-full flex flex-col items-start justify-start gap-2.5 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
                  <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                    Visibility Agent
                  </p>
                  <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                    Be the first restaurant customers see everywhere.
                  </p>
                  <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                    Fuvii’s AI Visibility Agent learns your restaurant, cuisine,
                    and location then boosts your presence across Google, Maps,
                    Instagram, Facebook, and the web automatically.
                  </p>
                  {/* <p className="text-gray-900 text-base sm:text-lg">
                    Fuvii&apos;s AI Retention Agent makes it effortless:
                  </p> */}
                  <div className="flex flex-col gap-3 w-full max-w-lg mt-1">
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Rank higher in local searches</strong> to
                        attract more hungry customers
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Save time and effort</strong> with automatic
                        profile optimization and updates
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Use AI-driven local keywords</strong> to
                        outperform competitors and capture attention
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>
                          Increase footfall, orders, and online engagement
                        </strong>{" "}
                        effortlessly
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-start justify-between w-full pt-18">
            <img
              src="/images/website-builder-agent-big.png"
              alt=""
              className="w-full md:w-1/2"
            />
            <div className="w-full md:w-1/2 md:pt-5">
              <div className="flex flex-col items-start justify-start">
                {/* Reviews Agent Section */}
                <div className="container mx-auto w-full flex flex-col items-start justify-start gap-2.5 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
                  <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                    AI Website Builder + AI Chatbot Agent
                  </p>
                  <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                    Your complete restaurant website Built, Written, and Managed
                    by AI.
                  </p>
                  <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                    Fuvii’s AI Website Builder creates a stunning, fully
                    functional, mobile-friendly website tailored to your brand
                    automatically.
                  </p>
                  {/* <p className="text-gray-900 text-base sm:text-lg">
                    Fuvii&apos;s AI Retention Agent makes it effortless:
                  </p> */}
                  <div className="flex flex-col gap-3 w-full max-w-lg mt-1">
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Dedicated pages for each outlet</strong> with
                        SEO-optimized local menus, photos, and offers
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>AI Chatbot on every page</strong> - greets
                        visitors, answers questions, recommends dishes, handles
                        online ordering, processes payments, and manages table
                        reservations
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Fully automated management</strong> - content,
                        updates, and optimizations happen seamlessly
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Boosts engagement and conversions</strong> -
                        smart, interactive, and frictionless online experience
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content/SEO Agent */}
          <div className="flex flex-col sm:flex-row items-start justify-between w-full pt-18 gap-5">
            <div className="w-full md:w-1/2 md:pt-5">
              <div className="flex flex-col items-start justify-start">
                {/* Reviews Agent Section */}
                <div className="container mx-auto w-full flex flex-col items-start justify-start gap-2.5 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
                  <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                    Google Business Profile (GBP) Agent
                  </p>
                  <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                    Get discovered first. Keep customers coming back.
                  </p>
                  <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                    Your Google profile is your digital storefront - the first
                    impression new customers see. Fuvii’s GBP Agent polishes it
                    automatically every day, so you stay ahead of competitors
                    without lifting a finger.
                  </p>
                  {/* <p className="text-gray-900 text-base sm:text-lg">
                    Fuvii&apos;s AI Retention Agent makes it effortless:
                  </p> */}
                  <div className="flex flex-col gap-3 w-full max-w-lg mt-1">
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        Fresh photos, menus, and offers{" "}
                        <strong>
                          keep your listing appealing and trustworthy
                        </strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        Highlights trending dishes, promotions, and events to
                        <strong>attract more diners</strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        Automated posts keep{" "}
                        <strong>your brand visible and engaging 24/7</strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        Ranks you higher in local searches so{" "}
                        <strong>hungry customers find you first</strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        <strong>Maximizes first impressions</strong> - turning
                        searches into real visits
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <img
              src="/images/gbp-agent-big.png"
              alt=""
              className="w-full md:w-1/2"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-start justify-between w-full pt-18">
            <img
              src="/images/review-boost-agent-big.png"
              alt=""
              className="w-full md:w-1/2"
            />
            <div className="w-full md:w-1/2 md:pt-5">
              <div className="flex flex-col items-start justify-start">
                {/* Reviews Agent Section */}
                <div className="container mx-auto w-full flex flex-col items-start justify-start gap-2.5 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
                  <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                    Review Boost Agent
                  </p>
                  <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                    Turn every review into growth, trust, and more customers.
                  </p>
                  <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                    Fuvii’s Review Boost Agent works 24/7 to boost your
                    reputation, attract diners, and save you time -
                    automatically.
                  </p>
                  {/* <p className="text-gray-900 text-base sm:text-lg">
                    Fuvii&apos;s AI Retention Agent makes it effortless:
                  </p> */}
                  <div className="flex flex-col gap-3 w-full max-w-lg mt-1">
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        Instant, persuasive replies to every review -{" "}
                        <strong>
                          keeps your brand voice consistent and saves 5-10 hours
                          weekly
                        </strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        Amplifies positive reviews & posts 5★ ratings to Google
                        <strong>
                          builds credibility and drives more bookings
                        </strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        Identifies strengths and recurring issues -{" "}
                        <strong>
                          helps you improve menu, service, and customer
                          experience
                        </strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="relative top-2.5">
                        <img
                          src="/images/simple-tick.png"
                          alt=""
                          className="w-6 h-auto"
                        />
                      </span>
                      <span className="text-gray-900 text-base sm:text-lg">
                        Transforms feedback into actionable growth insights -
                        <strong>make smarter business decisions</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Agent */}
        <div className="flex flex-col-reverse sm:flex-row-reverse items-start justify-between w-full pt-18 gap-5">
          <img
            src="/images/social-react-agent-big.png"
            alt=""
            className="w-full md:w-1/2"
          />
          <div className="w-full md:w-1/2 md:pt-5">
            <div className="flex flex-col items-start justify-start">
              {/* Reviews Agent Section */}
              <div className="container mx-auto w-full flex flex-col items-start justify-start gap-2.5 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
                <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                  Social Reach Agent
                </p>
                <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                  Keep your restaurant always visible and top-of-mind on social
                  media.
                </p>
                <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                  It creates, schedules, and posts engaging content
                  automatically, while also instantly replying to DMs and
                  comments, so you never miss a customer interaction.
                </p>
                {/* <p className="text-gray-900 text-base sm:text-lg">
                    Fuvii&apos;s AI Retention Agent makes it effortless:
                  </p> */}
                <div className="flex flex-col gap-3 w-full max-w-lg mt-1">
                  <div className="flex items-start gap-3">
                    <span className="relative top-2.5">
                      <img
                        src="/images/simple-tick.png"
                        alt=""
                        className="w-6 h-auto"
                      />
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      Keyword-rich, locally tailored posts -{" "}
                      <strong>attract and engage your target audience</strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="relative top-2.5">
                      <img
                        src="/images/simple-tick.png"
                        alt=""
                        className="w-6 h-auto"
                      />
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      Automated posting -{" "}
                      <strong>
                        keeps Instagram, Facebook, and other platforms active
                        daily
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="relative top-2.5">
                      <img
                        src="/images/simple-tick.png"
                        alt=""
                        className="w-6 h-auto"
                      />
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      Auto-replies to messages and comments -{" "}
                      <strong>
                        provide instant responses without hiring a team
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="relative top-2.5">
                      <img
                        src="/images/simple-tick.png"
                        alt=""
                        className="w-6 h-auto"
                      />
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      Boosts visibility, followers, and engagement -{" "}
                      <strong>
                        turning your social pages into a buzz-worthy marketing
                        channel
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upsell Order agent */}
        <div className="flex flex-col sm:flex-row-reverse items-start justify-between w-full pt-18 gap-5">
          <div className="w-full md:w-1/2 md:pt-5">
            <div className="flex flex-col items-start justify-start">
              {/* Reviews Agent Section */}
              <div className="container mx-auto w-full flex flex-col items-start justify-start gap-2.5 px-4 sm:px-8 md:px-12 lg:px-20 pt-5">
                <p className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug max-w-2xl">
                  Upsell Agent
                </p>
                <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                  Boost your average order value effortlessly.
                </p>
                <p className="text-base text-[#999999] max-w-xl font-medium mb-1">
                  It suggests relevant add-ons, drinks, and desserts during
                  checkout, using each customer’s recent order history to
                  recommend what they’re most likely to buy.
                </p>
                {/* <p className="text-gray-900 text-base sm:text-lg">
                    Fuvii&apos;s AI Retention Agent makes it effortless:
                  </p> */}
                <div className="flex flex-col gap-3 w-full max-w-lg mt-1">
                  <div className="flex items-start gap-3">
                    <span className="relative top-2.5">
                      <img
                        src="/images/simple-tick.png"
                        alt=""
                        className="w-6 h-auto"
                      />
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      <strong>Smart, personalized suggestions</strong> “Add
                      fries for just ₹49?” or “Pair with our house dessert?”
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="relative top-2.5">
                      <img
                        src="/images/simple-tick.png"
                        alt=""
                        className="w-6 h-auto"
                      />
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      <strong>Increases revenue per customer</strong> without
                      being pushy
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="relative top-2.5">
                      <img
                        src="/images/simple-tick.png"
                        alt=""
                        className="w-6 h-auto"
                      />
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      Automates upselling - quietly{" "}
                      <strong>boosts ticket size with every order</strong>
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="relative top-2.5">
                      <img
                        src="/images/simple-tick.png"
                        alt=""
                        className="w-6 h-auto"
                      />
                    </span>
                    <span className="text-gray-900 text-base sm:text-lg">
                      <strong>Generates thousands more per month</strong> from
                      small, consistent add-ons
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <img
            src="/images/upsell-agent-big.png"
            alt=""
            className="w-full md:w-1/2"
          />
        </div>

        {/* One Platform to power */}
        <div className="flex flex-col items-center justify-center pt-5 md:pt-10 mt-10">
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl">
              {" "}
              One platform to power all customer touchpoints
            </p>
            <p className="text-black max-w-4xl">
              with fuvii you don’t only get ai agent you also get the best tools
              to run your restaurant successfully
            </p>
          </div>
          <div className="w-full flex flex-col items-center justify-center py-10 bg-white">
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-8">
              {/* Top row cards */}
              {features.map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7"
                >
                  <div className="flex items-center w-full gap-2 mb-2">
                    {/* Icon */}
                    <span className="inline-flex items-center mr-2">
                      <svg width="24" height="24" fill="none">
                        <circle cx="12" cy="12" r="12" fill="#41D77A" />
                        <path
                          d="M8 13L11 16L16 11"
                          stroke="#fff"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="font-bold text-lg md:text-xl text-[#191919]">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-base text-[#979797] mb-5 w-full">
                    {item.desc}
                  </p>
                  <img
                    src={item.img}
                    alt=""
                    className="w-full h-40 object-contain rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>
          {/* <div className="flex flex-wrap gap-5 justify-center items-center py-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`px-7 py-3 rounded-xl font-semibold text-lg
                ${
                  active === tab
                    ? "bg-[#8163e5] text-white shadow-md"
                    : "bg-white border-2 border-[#8163e5] text-[#8163e5] hover:bg-[#f6f2fe]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div> */}
          <div className="w-full sm:w-[90%] mx-auto flex flex-row flex-wrap gap-5 items-center justify-center mt-10">
            <Link
              href={"/website-builder"}
              className="text-base font-medium text-[#7061f0] border-solid border-[1px] border-[#7061f0] rounded-lg px-5 py-2"
            >
              Website Builder
            </Link>
            <Link
              href="/online-ordering"
              className="text-base font-medium text-[#7061f0] border-solid border-[1px] border-[#7061f0] rounded-lg px-5 py-2"
            >
              Online Ordering
            </Link>
            <Link
              href={"/table-reservation"}
              className="text-base font-medium text-[#7061f0] border-solid border-[1px] border-[#7061f0] rounded-lg px-5 py-2"
            >
              Table Booking
            </Link>
            <Link
              href={"/interactive-dining"}
              className="text-base font-medium text-[#7061f0] border-solid border-[1px] border-[#7061f0] rounded-lg px-5 py-2"
            >
              Interactive Dining
            </Link>
            <Link
              href={"/loyalty-program"}
              className="text-base font-medium text-[#7061f0] border-solid border-[1px] border-[#7061f0] rounded-lg px-5 py-2"
            >
              Loyalty Program
            </Link>
            <Link
              href={"/reviews-feedback-management"}
              className="text-base font-medium text-[#7261f0] border-solid border-[1px] border-[#7061f0] rounded-lg px-5 py-2"
            >
              Review Management
            </Link>
            <Link
              href={"/referral"}
              className="text-base font-medium text-[#7061f0] border-solid border-[1px] border-[#7061f0] rounded-lg px-5 py-2"
            >
              Referral & Rewards
            </Link>
          </div>
          <div className="w-full border-b border-[#999999] pt-10"></div>
        </div>

        {/* Fuvii offers */}
        <div className="flex flex-col w-full gap-10">
          <div className="flex items-center justify-center">
            <button className="bg-gradient-to-r from-[#1CFF8B] to-[#1CB78B] text-black font-semibold text-base sm:text-lg md:text-xl lg:text-2xl px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-full shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300 mt-20">
              “Fuvii Offers Results Not Just Tools”
            </button>
          </div>

          <div className="flex flex-col items-center justify-center pt-5 md:pt-10 w-full shadow-2xl rounded-4xl py-10">
            <div className="flex flex-col items-center justify-center text-center gap-3">
              <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl">
                AI Powered Website Builder
              </p>
              <p className="text-black max-w-4xl">
                Launch a stunning restaurant website within 5minutes - powered
                by AI. Our Website Builder automatically creates, optimizes, and
                updates your site to rank higher, load faster, and convert more
                visitors into paying customers.
              </p>
            </div>
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-8 pt-7 px-5">
              <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
                <div className="flex items-center w-full gap-2 mb-2">
                  <span className="inline-flex items-center mr-2">
                    <svg width="24" height="24" fill="none">
                      <circle cx="12" cy="12" r="12" fill="#41D77A" />
                      <path
                        d="M8 13L11 16L16 11"
                        stroke="#fff"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="font-bold text-lg md:text-xl text-[#191919]">
                    Dominate Local Search
                  </span>
                </div>
                <p className="text-base text-[#979797] mb-5 w-full">
                  Ensures your restaurant ranks in the top 3 for local searches
                  like "best pizza nearby".
                </p>
                <img
                  src="/images/ai-powered-1.png"
                  alt=""
                  className="w-full h-40 object-contain rounded-lg"
                />
              </div>
              <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
                <div className="flex items-center w-full gap-2 mb-2">
                  <span className="inline-flex items-center mr-2">
                    <svg width="24" height="24" fill="none">
                      <circle cx="12" cy="12" r="12" fill="#41D77A" />
                      <path
                        d="M8 13L11 16L16 11"
                        stroke="#fff"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="font-bold text-lg md:text-xl text-[#191919]">
                    Optimized Everywhere
                  </span>
                </div>
                <p className="text-base text-[#979797] mb-5 w-full">
                  Optimizes across Google Maps, Google My Business, directories,
                  and AI platforms.
                </p>
                <img
                  src="/images/ai-powered-2.png"
                  alt=""
                  className="w-full h-40 object-contain rounded-lg"
                />
              </div>
              <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
                <div className="flex items-center w-full gap-2 mb-2">
                  <span className="inline-flex items-center mr-2">
                    <svg width="24" height="24" fill="none">
                      <circle cx="12" cy="12" r="12" fill="#41D77A" />
                      <path
                        d="M8 13L11 16L16 11"
                        stroke="#fff"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="font-bold text-lg md:text-xl text-[#191919]">
                    Everything Built-In
                  </span>
                </div>
                <p className="text-base text-[#979797] mb-5 w-full">
                  Built-in menu, photos, reviews, online ordering and table
                  reservations.
                </p>
                <img
                  src="/images/ai-powered-3.png"
                  alt=""
                  className="w-full h-40 object-contain rounded-lg"
                />
              </div>
              <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
                <div className="flex items-center w-full gap-2 mb-2">
                  <span className="inline-flex items-center mr-2">
                    <svg width="24" height="24" fill="none">
                      <circle cx="12" cy="12" r="12" fill="#41D77A" />
                      <path
                        d="M8 13L11 16L16 11"
                        stroke="#fff"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="font-bold text-lg md:text-xl text-[#191919]">
                    Stay Fresh and Relevant
                  </span>
                </div>
                <p className="text-base text-[#979797] mb-5 w-full">
                  Real-time content updates and menu tweaks to stay relevant and
                  rank higher.
                </p>
                <img
                  src="/images/ai-powered-4.png"
                  alt=""
                  className="w-full h-40 object-contain rounded-lg"
                />
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-3 md:gap-5 mt-5 md:mt-10">
              <p className="font-semibold text-lg">
                Checkout Fuvii Loyalty Program Demo
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                <Link
                  href="/loyalty-program/demo"
                  className="font-semibold py-3 px-6 text-lg sm:text-xl transition duration-300 rounded-lg text-white bg-gradient-to-r from-[#17B387] to-[#46DE23] hover:opacity-90"
                >
                  View Live Demo
                </Link>
                <button className="border border-[#46DE23] text-black px-6 py-3 rounded-lg text-base sm:text-lg font-semibold transition hover:bg-gray-100 cursor-pointer">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile First all in one */}
        <div className="flex flex-col items-center justify-center pt-5 md:pt-10 w-full shadow-2xl rounded-4xl py-10 mt-10">
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl">
              Online Ordering Built Right Into Your Website
            </p>
            <p className="text-black max-w-4xl">
              Turn your restaurant’s website into a powerful ordering hub.
              Customers can place Takeout, delivery, or table reservations
              directly from your site-fully integrated with your staff alerts
              and kitchen systems.
            </p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-8 pt-7 px-5">
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Fast and Optimized
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                A fast, elegantly designed site that’s optimized for both diners
                and search engines.
              </p>
              <img
                src="/images/mobile-first-1.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  All in one Ordering
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Takeout, delivery, reservations, all in one place - plus QR
                dine-in ordering.
              </p>
              <img
                src="/images/mobile-first-2.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Seamless Staff Integration
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Fully integrated with staff alerts and kitchen displays.
              </p>
              <img
                src="/images/mobile-first-3.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  No Tech Hassles
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                No tech headaches - instant bookings, responsive design and fast
                ordering.
              </p>
              <img
                src="/images/mobile-first-4.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Interactive Dine-In Ordering */}
        <div className="flex flex-col items-center justify-center pt-5 md:pt-10 w-full shadow-2xl rounded-4xl py-10 mt-10">
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl">
              Interactive Dine-In Ordering
            </p>
            <p className="text-black max-w-4xl">
              Guests scan, order, pay, or call staff - all from their table.
              Reduce staff load by up to 70%.{" "}
            </p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 pt-7 px-5">
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Smart QR Ordering
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Guests scan a QR code or tap a button to order, pay, or call
                staff right from their table.
              </p>
              <img
                src="/images/dine-in-1.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Serve Smarter
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Reduce staff load by up to 70% without sacrificing service
                quality.
              </p>
              <img
                src="/images/dine-in-2.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Accurate Listings Everywhere */}
        <div className="flex flex-col items-center justify-center pt-5 md:pt-10 w-full shadow-2xl rounded-4xl py-10 mt-10">
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl">
              Accurate Listings Everywhere
            </p>
            <p className="text-black max-w-4xl">
              Sync menus, hours, and details across platforms including Google,
              Bing and more. Eliminate duplicates.
            </p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 pt-7 px-5">
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Restaurant Info Sync
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Sync your restaurants info accross Google, Yelp, local
                directories and whereever applicable.
              </p>
              <img
                src="/images/listings-1.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Always Accurate
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Ensures accurate menus, hours, and links.
              </p>
              <img
                src="/images/listings-2.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Win Hyperlocal Intelligence */}
        <div className="flex flex-col items-center justify-center pt-5 md:pt-10 w-full shadow-2xl rounded-4xl py-10 mt-10">
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl">
              Win Hyperlocal Intelligence
            </p>
            <p className="text-black max-w-4xl">
              Tailor visibility with neighborhood-level dish popularity (e.g.,
              “Pepperoni pizza near me”) 3× more effective than city-wide SEO.{" "}
            </p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-8 pt-7 px-5">
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Neighborhood-Level Dish Trends
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Dedects local dish popularity(e.g. "Pepperoni pizza")
              </p>
              <img
                src="/images/win-1.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Visibility tunes to local demand
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Tailors your visibility and keywords to local demand waves.
              </p>
              <img
                src="/images/win-2.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  3x more impactful SEO
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                3x more effective than city-wide generic SEO.
              </p>
              <img
                src="/images/win-3.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Growth & Retention */}
        <div className="flex flex-col items-center justify-center pt-5 md:pt-10 w-full shadow-2xl rounded-4xl py-10 mt-10">
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl">
              Growth & Retention
            </p>
            <p className="text-black max-w-4xl">
              Turn Every Guest Into a Repeat Customer.
            </p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-8 pt-7 px-5">
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Loyalty and Referrals
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Built-in loyalty and referral rewards.
              </p>
              <img
                src="/images/growth-1.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Boost Every Bill
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Smart upsell features to increase AOV.
              </p>
              <img
                src="/images/growth-2.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  Smart Re-Engagement
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Automated re-engagement via WhatsApp, SMS, and email.
              </p>
              <img
                src="/images/growth-3.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-[#ececec] flex flex-col items-center p-7">
              <div className="flex items-center w-full gap-2 mb-2">
                <span className="inline-flex items-center mr-2">
                  <svg width="24" height="24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#41D77A" />
                    <path
                      d="M8 13L11 16L16 11"
                      stroke="#fff"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-bold text-lg md:text-xl text-[#191919]">
                  From Diners to Regulars
                </span>
              </div>
              <p className="text-base text-[#979797] mb-5 w-full">
                Turn one-time diners into regulars with minimal effort.
              </p>
              <img
                src="/images/growth-4.png"
                alt=""
                className="w-full h-40 object-contain rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* “Stop Juggling Tools */}
        <div className="flex flex-col items-center justify-center pt-5 md:pt-10 w-full shadow-2xl rounded-4xl py-10 mt-10 px-5">
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-snug max-w-2xl">
              “Stop Juggling Tools. Start Growing.”
            </p>
            <p className="text-black max-w-4xl">
              Forget the tech chaos. Fuvii consolidates everything into one
              smooth, easy-to-use platform saving you time, cost, and
              complexity.
            </p>
          </div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 pt-7">
            <div className="flex flex-col gap-5">
              <p className="text-lg sm:text-xl font-semibold">
                Fuvii supports every stage of the guest journey:
              </p>
              <div className="flex gap-3 items-start justify-start">
                <img
                  src="/images/green-white-tick.png"
                  alt=""
                  className="w-6 h-auto pt-1"
                />
                <p className="text-lg sm:text-xl font-semibold">
                  Discover through SEO-optimized web presence.
                </p>
              </div>
              <div className="flex gap-3 items-start justify-start">
                <img
                  src="/images/green-white-tick.png"
                  alt=""
                  className="w-6 h-auto pt-1"
                />
                <p className="text-lg sm:text-xl font-semibold">
                  Book via reservation or order food via mobile.
                </p>
              </div>
              <div className="flex gap-3 items-start justify-start">
                <img
                  src="/images/green-white-tick.png"
                  alt=""
                  className="w-6 h-auto pt-1"
                />
                <p className="text-lg sm:text-xl font-semibold">
                  Enjoy dine-in with smart QR ordering
                </p>
              </div>
              <div className="flex gap-3 items-start justify-start">
                <img
                  src="/images/green-white-tick.png"
                  alt=""
                  className="w-6 h-auto pt-1"
                />
                <p className="text-lg sm:text-xl font-semibold">
                  Give feedback and become part of the loyalty loop
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <img src="/images/juggling.png" alt="" className="max-h-72" />
            </div>
          </div>
        </div>

        {/* Real Results */}
        <div className="bg-[#7061F0] w-full text-white py-15 rounded-4xl flex flex-col items-center justify-center">
          <p className="text-center text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold leading-snug max-w-2xl">
            Real Results. Fast.
          </p>
          <div className="max-w-6xl mx-auto flex flex-col items-center justify-center w-full gap-x-8 gap-y-8 pt-7 px-10">
            <div className="flex flex-col gap-5">
              <p className="text-lg sm:text-xl font-semibold">
                Restaurants using Fuvii see:
              </p>
              <div className="flex gap-3 items-start justify-start">
                <img
                  src="/images/green-white-tick.png"
                  alt=""
                  className="w-6 h-auto pt-1"
                />
                <p className="text-lg sm:text-xl font-semibold">
                  2 - 3X increase in Google visibility
                </p>
              </div>
              <div className="flex gap-3 items-start justify-start">
                <img
                  src="/images/green-white-tick.png"
                  alt=""
                  className="w-6 h-auto pt-1"
                />
                <p className="text-lg sm:text-xl font-semibold">
                  30 - 50% more orders within the first month
                </p>
              </div>
              <div className="flex gap-3 items-start justify-start">
                <img
                  src="/images/green-white-tick.png"
                  alt=""
                  className="w-6 h-auto pt-1"
                />
                <p className="text-lg sm:text-xl font-semibold">
                  4.5+ average ratings from satisfied customers
                </p>
              </div>
              <div className="flex gap-3 items-start justify-start">
                <img
                  src="/images/green-white-tick.png"
                  alt=""
                  className="w-6 h-auto pt-1"
                />
                <p className="text-lg sm:text-xl font-semibold">
                  25% growth in repeat diners via loyalty and referral tools
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Everything Your Restaurant Needs */}
        <div className="w-full mt-14">
          <h3 className="text-2xl text-fuviiblue text-center font-bold">
            Everything Your Restaurant Needs
            <br />
            Without Paying for 10 Different Tools
          </h3>
          <div className="mt-7">
            <table
              cellPadding={0}
              cellSpacing={0}
              className="w-full data-table"
            >
              <thead>
                <tr>
                  <th className="text-left w-[50%]">
                    <p className="font-medium text-base">Features</p>
                  </th>
                  <th className="w-[25%]">
                    <p className="font-medium text-base">Replaces</p>
                  </th>
                  <th className="w-[25%] text-fuviiblue">
                    <p className="font-medium text-base">Fuvii Plan</p>
                  </th>
                </tr>
              </thead>
              {[
                {
                  text: "6 AI Agents",
                  image1: "/images/replaces-13.png",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "Branded Website",
                  image1: "/images/replace1.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "Hosting & Security",
                  image1: "/images/replace2.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "Built-in SEO & Ranking Boost",
                  image1: "/images/replace3.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "Smart Online Ordering",
                  image1: "/images/replace4.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "Interactive Dine-in",
                  image1: "/images/replace5.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "Table Booking & Reservations",
                  image1: "/images/replace6.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "Customer Loyalty & Rewards",
                  image1: "/images/replace7.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "Referral Rewards",
                  image1: "/images/replace8.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "SMS & Whatsapp Campaigns",
                  image1: "/images/replace9.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "AI Upselling + Bill Boosting",
                  image1: "/images/replace10.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "Private Feedback + Reviews",
                  image1: "/images/replace11.jpg",
                  image2: "/images/tick_mark.png",
                },
                {
                  text: "Tech Team / Maintenance",
                  image1: "/images/replace12.jpg",
                  image2: "/images/tick_mark.png",
                },
              ].map((item, idx) => (
                <tbody key={idx}>
                  <tr>
                    <td>
                      <p className="font-medium text-base">{item.text}</p>
                    </td>
                    <td>
                      <img
                        src={item.image1}
                        alt="Fuvii"
                        width={100}
                        height={100}
                        className={`${
                          item.image1 === "/images/replaces-13.png"
                            ? "h-[70px]"
                            : "h-[50px]"
                        } w-auto mx-auto`}
                      />
                    </td>
                    <td>
                      <img
                        src={item.image2}
                        alt="Fuvii"
                        width={100}
                        height={100}
                        className="h-[20px] w-auto mx-auto"
                      />
                    </td>
                  </tr>
                </tbody>
              ))}
              <tbody>
                <tr>
                  <td>
                    <p className="text-base font-medium">Overall Cost</p>
                  </td>
                  <td>
                    <p className="text-center text-base font-semibold">
                      ₹2,00,000/month
                    </p>
                  </td>
                  <td>
                    <p className="text-center text-base font-semibold text-fuviiblue">
                      ₹5,000/month
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Transparency */}
        <div className="w-full max-w-4xl mx-auto mt-14" id="pricing">
          <div className="w-fit mx-auto flex flex-col">
            <h3 className="text-3xl text-black text-center font-bold">
              Transparent Pricing
            </h3>
            <p className="text-base font-semibold text-black mt-2 text-center">
              All the tools you need to grow - in one
              <br />
              powerful platform.
            </p>
            <button className="bg-[#24A07E] px-5 py-2.5 rounded-md text-white text-xs font-semibold mt-4">
              SIMPLE PRICING. ZERO COMMISSION.
            </button>
            <h3 className="text-3xl text-black text-center font-bold mt-7">
              Just ₹5,000/month
            </h3>
            <div className="flex flex-col gap-1 mt-5">
              {["No hidden fees", "Go live in hours - not days"].map(
                (text, idx) => (
                  <div key={idx} className="flex flex-row items-start gap-3">
                    <img
                      src="/images/tick_mark1.png"
                      alt="Fuvii"
                      width={100}
                      height={100}
                      className="h-[18px] w-auto relative top-1"
                    />
                    <p className="text-base font-semibold">{text}</p>
                  </div>
                )
              )}
            </div>
            <div
              //href={"https://fuvii.com/merchant/signup"}
              //target="_blank"
              className="w-full block"
            >
              <button
                onClick={() => setShowSignup(true)}
                className="bg-[#EA7C24] text-base font-semibold text-white px-7 py-2.5 rounded-md cursor-pointer hover:bg-black mt-7 w-full"
              >
                Sign Up Now
              </button>
            </div>
          </div>
        </div>

        {/* Go Live */}
        <div className="w-full bg-fuviiblue rounded-xl py-8 px-10 mt-14">
          <h3 className="text-2xl text-white text-center font-bold">
            Go Live in Just Hours
          </h3>
          <div className="flex flex-col sm:flex-row items-end mt-4 gap-5">
            <div className="flex flex-col gap-3 flex-1">
              {[
                "No hardware required, We'll use your existing hardware.",
                "Get up and running fast.",
                "We'll help you set up your site, menu, and ordering system with minimal input.",
                "You're live in hours - not days.",
              ].map((text, idx) => (
                <div key={idx} className="flex flex-row items-start gap-3">
                  <img
                    src="/images/tick_mark1.png"
                    alt="Fuvii"
                    width={100}
                    height={100}
                    className="h-[18px] w-auto relative top-1"
                  />
                  <p className="text-base font-semibold text-white">{text}</p>
                </div>
              ))}
            </div>
            <div
            //className="block w-full sm:w-fit"
            //href={"https://fuvii.com/merchant/signup"}
            //target="_blank"
            >
              <button
                onClick={() => setShowSignup(true)}
                className="w-full bg-white text-base font-semibold text-fuviiblue px-7 py-3 rounded-md cursor-pointer hover:bg-black hover:text-white"
              >
                Sign Up Now
              </button>
            </div>
          </div>
        </div>

        {/* Made for */}
        <div className="w-full p-10 shadow-[0_0_15px_rgba(0,0,0,0.3)] mt-14 rounded-lg">
          <h2 className="text-3xl text-black font-bold text-center">
            Made For
          </h2>
          <div className="flex flex-row flex-wrap gap-7 mt-8">
            {[
              {
                text: "Single outlet restaurants",
                image: "/images/madefor1.png",
              },
              {
                text: "Cloud kitchens",
                image: "/images/madefor2.png",
              },
              {
                text: "Cafes and bakeries",
                image: "/images/madefor3.png",
              },
              {
                text: "Casual dining chains",
                image: "/images/madefor4.png",
              },
              {
                text: "Fine dining",
                image: "/images/madefor5.png",
              },
              {
                text: "Food trucks",
                image: "/images/madefor6.png",
              },
            ].map((item, idx) => (
              <div
                className="w-full sm:w-[30%] flex flex-row items-center gap-3"
                key={idx}
              >
                <img
                  src={item.image}
                  alt="Fuvii"
                  width={100}
                  height={100}
                  className="h-[35px] w-auto"
                />
                <p className="text-base font-semibold text-black">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full bg-fuviiblue rounded-xl p-10 mt-14">
          <h3 className="text-3xl text-white text-center font-bold">
            What are you waiting for?
          </h3>
          <div className="mt-5 flex justify-center items-center">
            <button
              onClick={() => setShowSignup(true)}
              className="bg-[#EA7C24] text-base font-semibold text-white px-7 py-3 rounded-md cursor-pointer hover:bg-black"
            >
              Sign Up Now
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-12 rounded-lg shadow-lg flex flex-col items-center">
            <p className="text-lg font-semibold">{loadText}</p>
            <div className="loader mt-4"></div>
          </div>
        </div>
      )}
      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </>
  );
}
