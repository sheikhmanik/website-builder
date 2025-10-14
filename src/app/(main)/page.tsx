"use client";
import AiAgent2 from "@/components/ai-agent/comps/AiAgent2";
import Auth from "@/components/auth";
import MetaTags from "@/components/meta_tags";
import axios from "axios";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaStar } from "react-icons/fa";

export default function Home() {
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
  const sessionToken = useRef(crypto.randomUUID());

  function mixArrays(
    arr1: string[],
    arr2: string[],
    chunkSize = 3,
    locality = []
  ) {
    const resultArr = [];
    const location = locality[locality.length - 1];
    let i = 0,
      j = 0;

    while (i < arr1.length || j < arr2.length) {
      // take chunk from arr1
      if (i < arr1.length) {
        resultArr.push(...arr1.slice(i, i + chunkSize));
        i += chunkSize;
      }
      // take chunk from arr2
      if (j < arr2.length) {
        resultArr.push(...arr2.slice(j, j + chunkSize));
        j += chunkSize;
      }
    }

    return resultArr.map((r) => {
      if (r.includes("near me") && location) {
        r = r.replace("near me", `in ${location}`);
      }
      return r;
    });
  }

  const doSavePlace = async () => {
    if (!place) return;
    setLoading(true);
    try {
      /*const { data } = await axios.get(
        `https://aiagent.fuvii.com/save-place-details?place_id=${place.place_id}`,
        {
          headers: { "ngrok-skip-browser-warning": "1" },
        }
      );

      // Analyze keywords
      const filename = data?.filename;
      //const filename = "place_16747910430417942352.json"; // For testing purpose, use static file
      if (filename) {
        setLoadText("Analyzing keywords...");
        const { data } = await axios.get(
          `https://aiagent.fuvii.com/generate-meta-tags?filename=${filename}`,
          {
            headers: { "ngrok-skip-browser-warning": "1" },
          }
        );*/

      setLoadText("Analyzing keywords. Please wait...");
      const { data: competitorsData } = await axios.get(
        //`https://aiagent.fuvii.com/key-competition?filename=${filename}&competitor_limit=5`,
        `https://aiagent.fuvii.com/pipeline?place_id=${place.place_id}`
      );

      setLoadText("Analyzing results...");
      setResult({
        title: place.description,
        //keywords: competitorsData.primary_keywords,
        llm_info: competitorsData.llm_info,
        seo_keywords: {
          positive_keywords: competitorsData.seo_keywords.positive_keywords,
          negative_keywords: competitorsData.seo_keywords.negative_keywords,
          primary_keywords: mixArrays(
            competitorsData.seo_keywords.negative_keywords,
            competitorsData.seo_keywords.positive_keywords,
            3,
            competitorsData.llm_info.locality
          ),
        },
        extracted_data: competitorsData.extracted_data,
        keywords: mixArrays(
          competitorsData.seo_keywords.negative_keywords,
          competitorsData.seo_keywords.positive_keywords,
          3,
          competitorsData.llm_info.locality
        ),
        competition: {},
        //competition: competitorsData.competition,
      });
      // } else {
      //   setLoading(false);
      //   alert("Error saving place. Please try again.");
      // }
    } catch (error) {
      console.error("Error saving place:", error);
    } finally {
      setLoading(false);
    }
  };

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
              <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-gray-900 text-center sm:text-left">
                {/* AI Agents that grow your Restaurant 24/7 */}
                {/*Restaurant AI that Brings More Revenue and Glowing Reviews*/}
                Your Agentic AI Restaurant Growth Platform
              </h1>
              <p className="text-lg text-black font-normal mt-4 text-center sm:text-left">
                {/* Fuvii's AI agents never sleep. They optimize your SEO, fine-tune
                Google listings, send smart emails, collect 5-star reviews, and
                bring guests back — all while you focus on running your
                restaurant. */}
                {/*From reservations to self-ordering to collecting 5 star reviews
                — Fuvii&apos;s AI keeps your tables full and your customers
                happy*/}
                Fill More Seats, Drive Repeat Orders, Collect Glowing Reviews,
                Build Customer Loyalty & Increase your sales — Automatically
                with Fuvii AI
              </p>
              <p className="mt-8 font-bold text-base">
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
                    onClick={() => doSavePlace()}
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

      {place && result?.title && (
        <div className="w-[92%] mx-auto my-16">
          <AiAgent2 result={result} place={place} />
        </div>
      )}

      <div className="w-[92%] mx-auto my-16">
        <h2 className="text-3xl font-bold text-center text-black">
          Meet the AI Agents Behind Fuvii
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-5 mt-6">
          <Link href={"#"}>
            <div className="w-full h-[110px] flex items-center justify-center">
              <img
                src={"/images/review_ai.png"}
                alt="Review Agent"
                className="w-[50%] max-w-[100px] h-auto"
              />
            </div>
            <p className="text-fuviiblue text-base font-semibold text-center">
              Reviews Agent
            </p>
          </Link>
          <Link href={"#"}>
            <div className="w-full h-[110px] flex items-center justify-center">
              <img
                src={"/images/visibility_ai.png"}
                alt="Review Agent"
                className="w-[60%] max-w-[80px] h-auto"
              />
            </div>
            <p className="text-fuviiblue text-base font-semibold text-center">
              Visibility Agent
            </p>
          </Link>
          <Link href={"#"}>
            <div className="w-full h-[110px] flex items-center justify-center">
              <img
                src={"/images/retention_ai.png"}
                alt="Retention Agent"
                className="w-[60%] max-w-[100px] h-auto"
              />
            </div>
            <p className="text-fuviiblue text-base font-semibold text-center">
              Retention Agent
            </p>
          </Link>
          <Link href={"#"}>
            <div className="w-full h-[110px] flex items-center justify-center">
              <img
                src={"/images/upsell_ai.png"}
                alt="Upsell Agent"
                className="w-[50%]  max-w-[100px] h-auto"
              />
            </div>
            <p className="text-fuviiblue text-base font-semibold text-center">
              Upsell Agent
            </p>
          </Link>
          <Link href={"#"}>
            <div className="w-full h-[110px] flex items-center justify-center">
              <img
                src={"/images/seo_ai.png"}
                alt="Content/SEO Agent"
                className="w-[50%] max-w-[50px] h-auto"
              />
            </div>
            <p className="text-fuviiblue text-base font-semibold text-center">
              Content/SEO Agent
            </p>
          </Link>
          <Link href={"#"}>
            <div className="w-full h-[110px] flex items-center justify-center">
              <img
                src={"/images/social_ai.png"}
                alt="Social Agent"
                className="w-[50%] max-w-[60px] h-auto"
              />
            </div>
            <p className="text-fuviiblue text-base font-semibold text-center">
              Social Agent
            </p>
          </Link>
        </div>
      </div>

      <div className="w-[92%] mx-auto mt-20">
        <h2 className="text-3xl font-bold text-center text-black">
          How Fuvii AI Agents Will Help Your Restaurant
        </h2>
        <p className="text-base mt-4 text-center w-[90%] sm:w-[65%] mx-auto">
          Fuvii&apos;s AI Agents work 24/7 to grow your restaurant&apos;s
          visibility, boost orders, and keep customers coming back for more.
          Each AI Agent is designed to handle a specific part of your business
          so you can focus on serving great food while AI takes care of growth.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-10 mt-6">
          <div className="flex-1">
            <img src="/images/ai_group1.png" alt="Reviews Agent" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">Reviews Agent</h2>
            <p className="text-base text-[#999999]">
              Turn every happy customer into a powerful marketing tool.
            </p>
            <div className="flex flex-col gap-3 mt-4">
              {[
                "Collects customer feedback automatically via Email, SMS, and WhatsApp.",
                "Filters out negative reviews and pushes 5-star reviews directly to your Google Business Profile to improve your rankings.",
                "Generates smart auto-replies to reviews, saving you time while building trust.",
              ].map((t, idx) => (
                <div key={idx} className="flex flex-row gap-2 items-start">
                  <img
                    src="/images/simple-tick.png"
                    alt="Tick"
                    className="w-auto h-[12px] relative top-2"
                  />
                  <p className="text-base">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-[92%] mx-auto mt-20">
        <div className="flex flex-col sm:flex-row-reverse items-center gap-10">
          <div className="flex-1">
            <img src="/images/ai_group2.png" alt="Reviews Agent" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">Visibility Agent</h2>
            <p className="text-base text-[#999999]">
              Dominate local search and attract more hungry customers.
            </p>
            <div className="flex flex-col gap-3 mt-4">
              {[
                "Optimizes your Google Business Profile with localized keywords.",
                "Posts updates, engages with customers, and replies automatically.",
                "Helps your restaurant rank higher in local search results.",
              ].map((t, idx) => (
                <div key={idx} className="flex flex-row gap-2 items-start">
                  <img
                    src="/images/simple-tick.png"
                    alt="Tick"
                    className="w-auto h-[12px] relative top-2"
                  />
                  <p className="text-base">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-[92%] mx-auto mt-20">
        <div className="flex flex-col sm:flex-row items-center gap-10">
          <div className="flex-1">
            <img src="/images/ai_group3.png" alt="Reviews Agent" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">Retention Agent</h2>
            <p className="text-base text-[#999999]">
              Turn first-time diners into loyal regulars.
            </p>
            <div className="flex flex-col gap-3 mt-4">
              {[
                "Sends personalized offers and rebooking reminders.",
                "Rewards customers with loyalty points, gifts, and special occasion discounts.",
                "Reaches them via Email, Message and WhatsApp to maximize conversions.",
              ].map((t, idx) => (
                <div key={idx} className="flex flex-row gap-2 items-start">
                  <img
                    src="/images/simple-tick.png"
                    alt="Tick"
                    className="w-auto h-[12px] relative top-2"
                  />
                  <p className="text-base">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-[92%] mx-auto mt-20">
        <div className="flex flex-col sm:flex-row-reverse items-center gap-10">
          <div className="flex-1">
            <img src="/images/ai_group4.png" alt="Reviews Agent" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">Upsell Order Agent</h2>
            <p className="text-base text-[#999999]">
              Boost your average order value instantly.
            </p>
            <div className="flex flex-col gap-3 mt-4">
              {[
                "Suggests relevant add-ons, drinks, and desserts during checkout.",
                "Uses customer’s recent order history to recommend what they’re most likely to buy.",
                "Increases revenue per customer without feeling pushy.",
              ].map((t, idx) => (
                <div key={idx} className="flex flex-row gap-2 items-start">
                  <img
                    src="/images/simple-tick.png"
                    alt="Tick"
                    className="w-auto h-[12px] relative top-2"
                  />
                  <p className="text-base">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-[92%] mx-auto mt-20">
        <div className="flex flex-col sm:flex-row items-center gap-10">
          <div className="flex-1">
            <img src="/images/ai_group5.png" alt="Reviews Agent" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">Content/SEO Agent</h2>
            <p className="text-base text-[#999999]">
              Never worry about “what to post” again.
            </p>
            <div className="flex flex-col gap-3 mt-4">
              {[
                "Creates blog posts, website content, and promotional updates automatically",
                "Keeps your audience engaged with AI-powered content ideas.",
                "Auto-schedules posts to keep your brand active and fresh.",
              ].map((t, idx) => (
                <div key={idx} className="flex flex-row gap-2 items-start">
                  <img
                    src="/images/simple-tick.png"
                    alt="Tick"
                    className="w-auto h-[12px] relative top-2"
                  />
                  <p className="text-base">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-[92%] mx-auto mt-20">
        <div className="flex flex-col sm:flex-row-reverse items-center gap-10">
          <div className="flex-1">
            <img src="/images/ai_group6.png" alt="Reviews Agent" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">Social Agent</h2>
            <p className="text-base text-[#999999]">
              Keep your restaurant always visible on social media.
            </p>
            <div className="flex flex-col gap-3 mt-4">
              {[
                "Creates engaging, keyword-rich posts tailored to your local audience.",
                "Schedules content automatically to keep your profiles active.",
                "Increases visibility, followers, and engagement while you focus on food.",
              ].map((t, idx) => (
                <div key={idx} className="flex flex-row gap-2 items-start">
                  <img
                    src="/images/simple-tick.png"
                    alt="Tick"
                    className="w-auto h-[12px] relative top-2"
                  />
                  <p className="text-base">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* <div className="w-[92%] mx-auto bg-fuviiblue rounded-3xl px-5 py-10 my-10">
        <h2 className="text-3xl text-white font-bold text-center">
          &ldquo;Be Everywhere Your Customers Are.&rdquo;
        </h2>
        <p className="text-center text-base sm:text-lg text-white mt-1.5">
          A hungry customer searches for restaurants near me
          <br />
          Do they find you first - or your competitor?
        </p>
        <div className="w-full sm:w-[65%] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
          <div className="bg-white rounded-lg px-6 pt-6">
            <p className="text-black text-base font-semibold text-center">
              If your restaurant isn't visible online, you're
              <strong className="font-bold">invisible to customers</strong>
            </p>
            <img
              src="/images/section1_image1.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-5"
            />
          </div>
          <div className="bg-white rounded-lg px-6 pt-6">
            <p className="text-black text-base font-semibold text-center">
              80% of new users read{" "}
              <strong className="font-bold">Google reviews</strong> before
              ordering
            </p>
            <img
              src="/images/section1_image2.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-5"
            />
          </div>
          <div className="bg-white rounded-lg px-6 pt-6">
            <p className="text-black text-base font-semibold text-center">
              <strong className="font-bold">
                &ldquo;Restaurant near me&rdquo;
              </strong>{" "}
              searches are up 754%
            </p>
            <img
              src="/images/section1_image3.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-5"
            />
          </div>
          <div className="bg-white rounded-lg px-6 pt-6">
            <p className="text-black text-base font-semibold text-center">
              76% of local searches{" "}
              <strong className="font-bold">convert</strong> within 24 hours
            </p>
            <img
              src="/images/section1_image4.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-5"
            />
          </div>
        </div>
      </div> */}

      <div
        className="w-[92%] mx-auto px-5 py-10 border-solid border-b-[1px] border-b-black/20 mt-16"
        id="demo"
        style={{ scrollMarginTop: "100px" }}
      >
        <h2 className="text-3xl font-bold text-center text-black">
          &ldquo;One platform to power all customer touchpoints&rdquo;
        </h2>
        <p className="w-full sm:w-[80%] mx-auto text-sm font-medium text-center mt-7">
          Stop juggling multiple tools. With Fuvii, your restaurant gets
          everything in one place-from SEO optimized websites, online ordering,
          table reservations, apps and QR-based dine-in menus to review
          management, loyalty programs, and real-time feedback.
        </p>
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
            Interactive Dine-In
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
            Referral
          </Link>
        </div>
      </div>

      <div className="w-[92%] mx-auto px-5 py-14">
        <button className="text-base font-bold text-black block mx-auto px-7 py-3 bg-gradient-to-r from-[#1cfe8b] to-[#1cb88b] rounded-full">
          &ldquo;Fuvii Offers Results Not Just Tools&rdquo;
        </button>
      </div>

      <div className="w-[92%] mx-auto px-5 py-10 border-solid border-[2px] border-black/10 rounded-2xl">
        <h2 className="text-3xl font-bold text-center text-black">
          Local SEO Optimized Website builder
        </h2>
        <p className="w-full sm:w-[55%] mx-auto text-sm font-medium text-center mt-7">
          Get visible on Google Maps, GMB, directories, and AI platforms, with
          dynamic menus, photos, and real-time updates.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mt-7">
          <div className="bg-[#e1f9f5] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Dominate Local Search</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Ensures your restaurant ranks in the top 3 for local searches like
              "best pizza nearby".
            </p>
            <img
              src="/images/section2_image1.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#d5f6e4] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Optimized Everywhere</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Optimizes across Google Maps, Google My Business, directories, and
              AI platforms.
            </p>
            <img
              src="/images/section2_image2.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#e6fbdd] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Everything Built-In</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Built-in menu, photos, reviews, online ordering and table
              reservations.
            </p>
            <img
              src="/images/section2_image3.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#fff6d6] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Stay Fresh and Relevant</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Real-time content updates and menu tweaks to stay relevant and
              rank higher.
            </p>
            <img
              src="/images/section2_image4.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
        </div>
        <div className="flex flex-col mt-10">
          <p className="text-base font-medium text-black text-center">
            Checkout Fuvii Website Builder Demo
          </p>
          <div className="flex flex-row items-center justify-center gap-4 mt-3">
            <button className="text-base font-bold text-white px-7 py-2.5 bg-gradient-to-r from-[#17b387] to-[#46de24] rounded-md">
              View Live Demo
            </button>
            <div className="p-[2px] rounded-md bg-gradient-to-r from-[#17b387] to-[#46de24]">
              <div className="bg-white rounded-md text-base font-bold text-black px-7 py-2">
                Learn More
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[92%] mx-auto px-5 py-10 border-solid border-[2px] border-black/10 rounded-2xl mt-14">
        <h2 className="text-3xl font-bold text-center text-black">
          Mobile First (All in one ordering) website
        </h2>
        <p className="w-full sm:w-[55%] mx-auto text-sm font-medium text-center mt-7">
          Fast, elegant mobile sites handle dine-in via QR, takeout, delivery,
          and reservations fully integrated with staff alerts and kitchen
          systems.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mt-7">
          <div className="bg-[#fffbe9] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Fast and Optimized</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              A fast, elegantly designed site that&apos;s optimized for both
              diners and search engines.
            </p>
            <img
              src="/images/section3_image1.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#eeffeb] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">All in One Ordering</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Takeout, delivery, reservations, all in one place - plus QR
              dine-in ordering.
            </p>
            <img
              src="/images/section3_image2.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#f3ffff] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">
                Seamless Staff Integration
              </h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Fully integrated with staff alerts and kitchen displays.
            </p>
            <img
              src="/images/section3_image3.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#ffe9e9] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">No Tech Hassles</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              No tech headaches - instant bookings, responsive design and fast
              ordering.
            </p>
            <img
              src="/images/section3_image4.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
        </div>
      </div>

      <div className="w-[92%] mx-auto px-5 sm:px-10 py-10 border-solid border-[2px] border-black/10 rounded-2xl mt-14">
        <h2 className="text-3xl font-bold text-center text-black">
          Interactive Dine-In Ordering
        </h2>
        <p className="w-full sm:w-[55%] mx-auto text-sm font-medium text-center mt-7">
          Guests scan, order, pay, or call staff - all from their table. Reduce
          staff load by up to 70%.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-7">
          <div className="bg-[#eeffeb] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Smart QR Ordering</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Guests scan a QR code or tap a button to order, pay, or call staff
              right from their table.
            </p>
            <img
              src="/images/section4_image1.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#fffbe9] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Serve Smarter</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Reduce staff load by up to 70% without sacrificing service
              quality.
            </p>
            <img
              src="/images/section4_image2.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
        </div>
      </div>

      <div className="w-[92%] mx-auto px-5 sm:px-10 py-10 border-solid border-[2px] border-black/10 rounded-2xl mt-14">
        <h2 className="text-3xl font-bold text-center text-black">
          Accurate Listings Everywhere
        </h2>
        <p className="w-full sm:w-[55%] mx-auto text-sm font-medium text-center mt-7">
          Sync menus, hours, and details across platforms including Google, Bing
          and more. Eliminate duplicates.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-7">
          <div className="bg-[#ffe9e9] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Restaurant Info Sync</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Syncs your restaurant&apos;s info across Google, Yelp, local
              directories and where ever applicable
            </p>
            <img
              src="/images/section5_image1.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#f3ffff] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Always Accurate</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Ensures accurate menus, hours, and links.
            </p>
            <img
              src="/images/section5_image2.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
        </div>
      </div>

      <div className="w-[92%] mx-auto px-5 sm:px-10 py-10 border-solid border-[2px] border-black/10 rounded-2xl mt-14">
        <h2 className="text-3xl font-bold text-center text-black">
          Win Hyperlocal Intelligence
        </h2>
        <p className="w-full sm:w-[55%] mx-auto text-sm font-medium text-center mt-7">
          Tailor visibility with neighborhood-level dish popularity (e.g.,
          &ldquo;Pepperoni pizza near me&rdquo;). 3x more effective than
          city-wide SEO.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-7">
          <div className="bg-[#ffe9e9] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">
                Neighborhood-Level Dish Trends
              </h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Detects local dish popularity (e.g. &ldquo;Pepperoni pizza near
              me&rdquo;) by neighborhood.
            </p>
            <img
              src="/images/section6_image1.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="w-full flex flex-col gap-5">
            <div className="bg-[#dff7e5] rounded-md p-3.5">
              <div className="flex flex-row items-start gap-1.5">
                <img
                  src="/images/tick_mark.png"
                  alt="Fuvii"
                  width={100}
                  height={100}
                  className="w-[15px] h-auto relative top-1"
                />
                <h3 className="text-base font-bold">
                  Visibility Tuned to Local Demand
                </h3>
              </div>
              <p className="text-sm font-medium mt-2">
                Tailors your visibility and keywords to local demand waves.
              </p>
              <img
                src="/images/section6_image2.jpg"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-full h-auto mt-3"
              />
            </div>

            <div className="bg-[#fff7d7] rounded-md p-3.5">
              <div className="flex flex-row items-start gap-1.5">
                <img
                  src="/images/tick_mark.png"
                  alt="Fuvii"
                  width={100}
                  height={100}
                  className="w-[15px] h-auto relative top-1"
                />
                <h3 className="text-base font-bold">3× More Impactful SEO</h3>
              </div>
              <p className="text-sm font-medium mt-2">
                3× more effective than city-wide generic SEO.
              </p>
              <img
                src="/images/section6_image3.jpg"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-full h-auto mt-3"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="w-[92%] mx-auto px-5 py-10 border-solid border-[2px] border-black/10 rounded-2xl mt-14">
        <h2 className="text-3xl font-bold text-center text-black">
          Growth & Retention
        </h2>
        <p className="w-full sm:w-[55%] mx-auto text-sm font-medium text-center mt-7">
          Turn Every Guest Into a Repeat Customer.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mt-7">
          <div className="bg-[#e1f9f5] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Loyalty and Referrals</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Built-in loyalty and referral rewards.
            </p>
            <img
              src="/images/section7_image1.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#d5f6e4] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Boost Every Bill</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Smart upsell features to increase AOV.
            </p>
            <img
              src="/images/section7_image2.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#e6fbdd] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">Smart Re-Engagement</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Automated re-engagement via WhatsApp, SMS, and email.
            </p>
            <img
              src="/images/section7_image3.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
          <div className="bg-[#fff6d6] rounded-md p-3.5">
            <div className="flex flex-row items-start gap-1.5">
              <img
                src="/images/tick_mark.png"
                alt="Fuvii"
                width={100}
                height={100}
                className="w-[15px] h-auto relative top-1"
              />
              <h3 className="text-base font-bold">From Diners to Regulars</h3>
            </div>
            <p className="text-sm font-medium mt-2">
              Turn one-time diners into regulars with minimal effort.
            </p>
            <img
              src="/images/section7_image4.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto mt-3"
            />
          </div>
        </div>
      </div>

      {/* <div className="w-full py-10 relative mx-auto">
        <div className="w-[92%] mx-auto bg-fuviiblue rounded-2xl px-5 py-10">
          <h2 className="text-xl font-semibold text-white text-center">
            “If your business isn&apos;t visible,
            <br />
            your customers will go elsewhere.”
          </h2>
          <div className="flex flex-col sm:flex-row items-center gap-5 mt-7">
            <div className="flex-1 bg-white p-5 rounded-xl">
              <p className="text-base font-semibold text-black text-center">
                80% of new users read google reviews before ordering
              </p>
            </div>
            <div className="flex-1 bg-white p-5 rounded-xl">
              <p className="text-base font-semibold text-black text-center">
                “Restaurant near me” searches are up 754%
              </p>
            </div>
            <div className="flex-1 bg-white p-5 rounded-xl">
              <p className="text-base font-semibold text-black text-center">
                76% of local searches convert within 24 hours
              </p>
            </div>
          </div>
          <div className="mt-7 flex justify-center items-center">
            <Link href={'https://fuvii.com/merchant/signup'} target="_blank">
              <button className="bg-[#EA7C24] text-base font-semibold text-white px-7 py-3 rounded-md cursor-pointer hover:bg-black">
                Sign Up Now at Fuvii.com
              </button>
            </Link>
          </div>
        </div>
        <div
          className="absolute top-0 left-0 w-full h-1/2 -z-10"
          style={{ backgroundColor: '#D5C0FF' }}
        />
      </div> */}
      {/* <div className="w-[92%] mx-auto mt-6" id="features">
        <h2 className="text-3xl text-black font-bold text-center">What Fuvii Does</h2>
        <div className="mt-8">
          <h3 className="text-2xl text-black font-bold">
            1. Local SEO Optimized website for Restaurants
          </h3>
          <div className="mt-5 flex flex-col gap-2">
            {[
              'Ensures your restaurant ranks in the top 3 for local searches like "best pizza nearby"',
              'Optimizes across Google Maps, Google My Business, directories, and AI platforms',
              'Built-in menu, photos, reviews, online ordering and table reservations',
              'Real-time content updates and menu tweaks to stay relevant and rank higher',
            ].map((text, idx) => (
              <div key={idx} className="flex flex-row items-start gap-3">
                <img
                  src="/images/tick_mark.png"
                  alt="Fuvii"
                  width={100}
                  height={100}
                  className="h-[18px] w-auto relative top-1"
                />
                <p className="text-base font-semibold">{text}</p>
              </div>
            ))}
          </div>
          <img
            src={HomeImage2}
            alt="Fuvii"
            width={100}
            height={100}
            className="w-full h-auto mt-8 max-w-[100%] mx-auto"
          />
        </div>

        <div className="mt-12">
          <h3 className="text-2xl text-black font-bold">
            2. Mobile-First (All-in-one Ordering) Website
          </h3>
          <div className="mt-5 flex flex-col gap-2">
            {[
              'A fast, elegantly designed site that’s optimized for both diners and search engines',
              'Dine-in QR code menu and ordering. Takeout, delivery, and table reservations all from one place',
              'Fully integrated with staff alerts and kitchen displays',
              'No tech headaches - instant bookings, responsive design and fast ordering',
            ].map((text, idx) => (
              <div key={idx} className="flex flex-row items-start gap-3">
                <img
                  src="/images/tick_mark.png"
                  alt="Fuvii"
                  width={100}
                  height={100}
                  className="h-[18px] w-auto relative top-1"
                />
                <p className="text-base font-semibold">{text}</p>
              </div>
            ))}
          </div>
          <img
            src={HomeImage3}
            alt="Fuvii"
            width={100}
            height={100}
            className="w-full h-auto mt-8 max-w-[65%] mx-auto"
          />
        </div>

        <div className="mt-12">
          <h3 className="text-2xl text-black font-bold">3. Interactive Dine-In Ordering</h3>
          <div className="flex flex-col sm:flex-row items-start mt-5">
            <div className="flex flex-col gap-2 flex-1">
              <div className="flex flex-col gap-2">
                {[
                  'Guests scan a QR code or tap a button to order, pay, or call staff - right from their table.',
                  'Reduce staff load by up to 70% without sacrificing service quality.',
                ].map((text, idx) => (
                  <div key={idx} className="flex flex-row items-start gap-3">
                    <img
                      src="/images/tick_mark.png"
                      alt="Fuvii"
                      width={100}
                      height={100}
                      className="h-[18px] w-auto relative top-1"
                    />
                    <p className="text-base font-semibold">{text}</p>
                  </div>
                ))}
              </div>
              <Link
                href="https://youtube.com/shorts/mMwSwJ-b5Kc?feature=share"
                target="_blank"
                className="text-base font-semibold text-white bg-[#285241] border-solid border-[1px] border-black rounded-md px-5 py-2.5 cursor-pointer hover:bg-black w-fit mt-2"
              >
                See Demo Video
              </Link>
            </div>
            <div className="flex-1 flex justify-end mt-7 sm:mt-0">
              <img
                src={HomeImage9}
                alt="Fuvii"
                width={100}
                height={100}
                className="h-auto w-full sm:w-[85%]"
              />
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-2xl text-black font-bold">4. Accurate Listings on 50+ Platforms</h3>
          <div className="mt-5 flex flex-col gap-2">
            {[
              'Syncs your restaurant’s info across Google, Yelp, Zomato/Swiggy, local directories and where ever applicable',
              'Ensures accurate menus, hours, and links',
              'Eliminates confusion and duplicate listings',
            ].map((text, idx) => (
              <div key={idx} className="flex flex-row items-start gap-3">
                <img
                  src="/images/tick_mark.png"
                  alt="Fuvii"
                  width={100}
                  height={100}
                  className="h-[18px] w-auto relative top-1"
                />
                <p className="text-base font-semibold">{text}</p>
              </div>
            ))}
          </div>
          <img
            src={HomeImage4}
            alt="Fuvii"
            width={100}
            height={100}
            className="w-full h-auto mt-8 max-w-[70%] mx-auto"
          />
        </div>

        <div className="mt-12">
          <h3 className="text-2xl text-black font-bold">5. Hyperlocal Intelligence</h3>
          <div className="mt-5 flex flex-col gap-2">
            {[
              'Detects local dish popularity (e.g. “Kerala fish fry near me”) by neighborhood',
              'Tailors your visibility and keywords to local demand waves',
              '3× more effective than city‑wide generic SEO ',
            ].map((text, idx) => (
              <div key={idx} className="flex flex-row items-start gap-3">
                <img
                  src="/images/tick_mark.png"
                  alt="Fuvii"
                  width={100}
                  height={100}
                  className="h-[18px] w-auto relative top-1"
                />
                <p className="text-base font-semibold">{text}</p>
              </div>
            ))}
          </div>
          <img
            src={HomeImage5}
            alt="Fuvii"
            width={100}
            height={100}
            className="w-full h-auto mt-8 max-w-[70%] mx-auto"
          />
        </div>

        <div className="mt-12">
          <h3 className="text-2xl text-black font-bold">6. Customer Marketing that Works</h3>
          <div className="mt-5 flex flex-col gap-2">
            {[
              'Built-in loyalty program and referral rewards',
              'Smart upsells to increase average order value',
              'Automated re-engagement via WhatsApp, SMS, and email ',
            ].map((text, idx) => (
              <div key={idx} className="flex flex-row items-start gap-3">
                <img
                  src="/images/tick_mark.png"
                  alt="Fuvii"
                  width={100}
                  height={100}
                  className="h-[18px] w-auto relative top-1"
                />
                <p className="text-base font-semibold">{text}</p>
              </div>
            ))}
          </div>
          <img
            src={HomeImage6}
            alt="Fuvii"
            width={100}
            height={100}
            className="w-full h-auto mt-8"
          />
        </div>
      </div> */}
      <div
        className="w-[92%] mx-auto px-6 py-10 border-solid border-[2px] border-black/10 rounded-2xl mt-14"
        id="whyfuvii"
        style={{ scrollMarginTop: "100px" }}
      >
        <h2 className="text-3xl text-black font-bold text-center">
          &ldquo;Stop Juggling Tools. Start Growing.&rdquo;
        </h2>
        <p className="text-sm text-center w-full sm:w-[60%] mx-auto mt-2.5">
          Forget the tech chaos. Fuvii consolidates everything into one smooth,
          easy-to-use platform saving you time, cost, and complexity.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-8 mt-7">
          <div className="flex-[2.5]">
            <p className="text-base font-semibold">
              Fuvii supports every stage of the guest journey:
            </p>
            <div className="flex flex-col gap-5 mt-7">
              {[
                "Discover through SEO-optimized web presence.",
                "Book via reservation or order food via mobile.",
                "Enjoy dine-in with smart QR ordering",
                "Give feedback and become part of the loyalty loop",
              ].map((text, idx) => (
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
              ))}
            </div>
          </div>
          <div className="flex-1">
            <img
              src="/images/home_image8.jpg"
              alt="Fuvii"
              width={100}
              height={100}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
      <div className="w-[95%] bg-fuviiblue rounded-xl py-8 px-10 mt-14 mx-auto">
        <h3 className="text-2xl text-white text-center font-bold">
          Real Results. Fast.
        </h3>
        <p className="text-base font-semibold text-white mt-7">
          Restaurants using Fuvii see:
        </p>
        <div className="flex flex-col gap-3 mt-4">
          {[
            "2 - 3X increase in Google visibility",
            "30 - 50% more orders within the first month",
            "4.5+ average ratings from satisfied customers",
            "25% growth in repeat diners via loyalty and referral tools",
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
      </div>
      <div className="w-[95%] mx-auto mt-14">
        <h3 className="text-2xl text-fuviiblue text-center font-bold">
          Everything Your Restaurant Needs
          <br />
          Without Paying for 10 Different Tools
        </h3>
        <div className="mt-7">
          <table cellPadding={0} cellSpacing={0} className="w-full data-table">
            <thead>
              <tr>
                <th className="text-left w-[50%]">Features</th>
                <th className="w-[25%]">Replaces</th>
                <th className="w-[25%] text-fuviiblue">Fuvii Plan</th>
              </tr>
            </thead>
            {[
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
                  <td>{item.text}</td>
                  <td>
                    <img
                      src={item.image1}
                      alt="Fuvii"
                      width={100}
                      height={100}
                      className="h-[50px] w-auto mx-auto"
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
                <td>Overall Cost</td>
                <td className="text-center font-semibold">$1,868/month</td>
                <td className="text-center font-semibold text-fuviiblue">
                  $99/month
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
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
            Just $99/month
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
      {/* <div className="w-[95%] mx-auto mt-14">
        <h3 className="text-2xl text-fuviiblue text-center font-bold">Why Fuvii Is Different</h3>
        <div className="mt-7">
          <table cellPadding={0} cellSpacing={0} className="w-full data-table">
            <thead>
              <tr>
                <th className="text-left w-[50%]">Feature</th>
                <th className="w-[25%]">Marketing Agency</th>
                <th className="w-[25%] text-fuviiblue">Fuvii</th>
              </tr>
            </thead>
            {[
              {
                text: 'Smart Ordering',
                image1: TickX,
                image2: TickMark,
              },
              {
                text: 'Table reservation & Booking',
                image1: TickX,
                image2: TickMark,
              },
              {
                text: 'SEO & Discovery',
                image1: TickMark,
                image2: TickMark,
              },
              {
                text: 'Feedback Management',
                image1: TickX,
                image2: TickMark,
              },
              {
                text: 'Loyalty & Referrals',
                image1: TickX,
                image2: TickMark,
              },
              {
                text: 'Website & Apps',
                image1: TickX,
                image2: TickMark,
              },
              {
                text: 'Smart Upsell',
                image1: TickX,
                image2: TickMark,
              },
              {
                text: 'Review Management',
                image1: TickX,
                image2: TickMark,
              },
            ].map((item, idx) => (
              <tbody key={idx}>
                <tr>
                  <td>{item.text}</td>
                  <td>
                    <img
                      src={item.image1}
                      alt="Fuvii"
                      width={100}
                      height={100}
                      className="h-[20px] w-auto mx-auto"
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
                <td>Cost</td>
                <td className="text-center font-semibold">$250-500/month</td>
                <td className="text-center font-semibold text-fuviiblue">$99/month</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div> */}
      <div className="w-[95%] mx-auto bg-fuviiblue rounded-xl py-8 px-10 mt-14">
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
      <div className="w-[92%] mx-auto p-10 shadow-[0_0_15px_rgba(0,0,0,0.3)] mt-14 rounded-lg">
        <h2 className="text-3xl text-black font-bold text-center">Made For</h2>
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
              <p className="text-base font-semibold text-black">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="w-[95%] mx-auto bg-fuviiblue rounded-xl p-10 mt-14">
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
