import Auth from "@/components/auth";
import BounceLoading from "@/components/bounce_loading";
import Signup from "@/components/signup";
import { useUser } from "@/context/user_context";
import axios from "axios";
import Link from "next/link";
import { FC, useEffect, useState } from "react";

type Props = {
  place: {
    description: string;
    place_id: string;
  };
  result: {
    title: string;
    keywords: string[];
    llm_info: {
      locality: string[];
      dishes_list: string[];
    };
    seo_keywords: {
      primary_keywords: string[];
      positive_keywords: string[];
      negative_keywords: string[];
      //long_tail_keywords: string[];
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
  } | null;
};

const AiAgent2: FC<Props> = ({ result, place }) => {
  const [postItem, setPostItem] = useState("");
  const [loading, setLoading] = useState(false);
  const [processKeywordText, setProcessKeywordText] = useState("");
  const [processKeyword, setProcessKeyword] = useState(false);
  const [keywordsToProcess, setKeywordsToProcess] = useState<string[]>([]);
  const [showAllKeywords, setShowAllKeywords] = useState(false);
  const [showAddNewKeyword, setShowAddNewKeyword] = useState(false);
  const [newKeyword, setNewKeyword] = useState("");
  const [customKeywords, setCustomKeywords] = useState<string[]>([]);
  const [showSignup, setShowSignup] = useState(false);
  const [posts, setPosts] = useState<
    {
      summary: string;
    }[]
  >([]);
  const [competition, setCompetition] = useState<
    Record<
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
    >
  >({});
  const { userId } = useUser();
  //   const keywordData = [
  //     {
  //       keyword: "biryani near me",
  //       searches: "90452 searches",
  //       rank: "#4",
  //       competition: "High",
  //       avgPrice: "$16",
  //       revenue: "$2.7K",
  //       conversion: "1.86%",
  //     },
  //     {
  //       keyword: "chicken near me",
  //       searches: "80452 searches",
  //       rank: "#5",
  //       competition: "High",
  //       avgPrice: "$12",
  //       revenue: "$1.2K",
  //       conversion: "1.24%",
  //     },
  //     {
  //       keyword: "biryani lunch near me",
  //       searches: "78020 searches",
  //       rank: "#12",
  //       competition: "High",
  //       avgPrice: "$17",
  //       revenue: "$580.2",
  //       conversion: "0.90%",
  //     },
  //     {
  //       keyword: "ambur biryani near me",
  //       searches: "60762 searches",
  //       rank: "#20",
  //       competition: "Medium",
  //       avgPrice: "$16",
  //       revenue: "$76.0",
  //       conversion: "$76.0",
  //     },
  //     {
  //       keyword: "seeraga samba biryani",
  //       searches: "40380 searches",
  //       rank: "#7",
  //       competition: "High",
  //       avgPrice: "$15",
  //       revenue: "$56.0",
  //       conversion: "1.21%",
  //     },
  //   ];

  useEffect(() => {
    if (result?.keywords.length) {
      setKeywordsToProcess([
        result.keywords[0],
        result.keywords[1],
        result.keywords[2],
      ]);
      setProcessKeywordText(
        "Analysing competitors for first 3 keywords for you..."
      );
    }
  }, [result]);

  useEffect(() => {
    if (keywordsToProcess.length == 0) return;
    doProcessKeywords();
  }, [keywordsToProcess]);

  const onAddKeyword = () => {
    if (!newKeyword && newKeyword.length < 10) {
      alert("Keyword should have atleast 10 characters");
      return;
    }

    setCustomKeywords([...customKeywords, newKeyword]);
    setNewKeyword("");
    setShowAddNewKeyword(false);
  };

  const doProcessKeywords = async () => {
    if (Object.keys(competition).length == 6) {
      alert(
        "You can analyse upto 6 keywords. For more keywords, please upgrade your plan"
      );
      return;
    }

    setLoading(true);
    setProcessKeyword(true);
    for (let i = 0; i < keywordsToProcess.length; i++) {
      const { data } = await axios.get(
        `https://aiagent.fuvii.com/competitors?place_id=${place.place_id}&keyword=${keywordsToProcess[i]}`
      );

      if (
        data &&
        data[keywordsToProcess[i]] &&
        data[keywordsToProcess[i]]?.competitors?.length > 0
      ) {
        setCompetition((prev) => ({ ...prev, ...data }));
        // Scroll to position
      }
    }
    setProcessKeyword(false);
    setLoading(false);

    setTimeout(() => {
      // const keyword = keywordsToProcess[0].toLowerCase().replaceAll(" ", "_");
      // alert(keyword);
      const el = document.getElementById("competition_results");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 500);
  };

  // const doGeneratePost = async () => {
  //   setProcessKeywordText("Creating a post for you...");
  //   setLoading(true);
  //   const filename = `place_${place.place_id}.json`;

  //   const formData = new URLSearchParams();
  //   formData.append("json_filename", filename);
  //   formData.append("highlight_dish", postItem);

  //   const { data } = await axios
  //     .post("https://aiagent.fuvii.com/generate_update_post", formData, {
  //       headers: { "Content-Type": "application/x-www-form-urlencoded" },
  //     })
  //     .catch((err) => {
  //       return { data: null };
  //     });

  //   //console.log(data);
  //   if (data?.post) {
  //     setPosts([...posts, data.post]);
  //   }
  //   setLoading(false);
  // };

  if (!result) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col ">
      {/* Ai Agent 1 */}
      <div className="flex flex-col gap-5">
        <p className="text-2xl font-semibold text-center sm:text-left">
          {result.title}
        </p>
        {/* <p className="text-xl font-semibold text-center sm:text-left">
          Your Revenue Opportunities
        </p>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex flex-col gap-5 flex-1">
            <div className="flex flex-col gap-1 bg-white p-4 rounded-lg shadow">
              <p className="text-gray-500">Additional revenue opportunity</p>
              <p className="text-2xl font-semibold">+$9.7K</p>
              <p className="text-gray-500">If you ranked #1</p>
            </div>

            <div className="flex flex-col gap-1 bg-white p-4 rounded-lg shadow">
              <p className="text-gray-500">Highest demand keyword</p>
              <p className="text-2xl font-semibold">{result.keywords[0]}</p>
              <p className="text-gray-500">986.3K annual searches, rank #3</p>
            </div>
          </div>
          <div className="flex flex-col gap-5 flex-1">
            <div className="flex flex-col gap-1 bg-white p-4 rounded-lg shadow">
              <p className="text-gray-500">Your Current Average Position</p>
              <p className="text-2xl font-semibold">7</p>
              <p className="text-gray-500">Across all keywords</p>
            </div>

            <div className="flex flex-col gap-1 bg-white p-4 rounded-lg shadow">
              <p className="text-gray-500">Top Competitor</p>
              <p className="text-2xl font-semibold">
                {result.competition[0]?.competitors[0]?.name}
              </p>
              <p className="text-2xl font-semibold">
                {result.competition[0]?.competitors[0]?.address}
              </p>
              <p className="text-gray-500">Across all keywords</p>
            </div>
          </div>
        </div> */}
      </div>

      {/* Ai Agent 2 */}
      <div className="flex flex-col gap-5">
        <div className="flex gap-3">
          {/* <button className="bg-[#329552] border border-[#329552] text-white px-4 py-2 rounded-md font-semibold">
            Keywords & Competitors
          </button> */}
          {/* <button className="text-[#329552] border border-[#329552] bg-white px-4 py-2 rounded-md font-semibold">
            Competitors
          </button> */}
        </div>
        {result.keywords.length && (
          <div className="border-solid border-[1px] border-[#999] rounded-md p-5">
            <h3 className="text-lg font-medium">
              We have found top {result.keywords.length} keywords for your
              business
            </h3>
            <p className="text-sm">
              You can analyse upto <strong>6 keywords</strong>. For more
              keywords, please <strong>upgrade your plan.</strong>
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              {!showAllKeywords &&
                result.keywords.slice(0, 3).map((kw, idx) => (
                  <button
                    key={idx}
                    className={`border-solid border-[1px] border-[#bbb] rounded-md text-sm font-medium text-left ${
                      competition[kw] && "bg-fuviigreen text-white"
                    }`}
                  >
                    <span className={`inline-block px-5 py-2`}>{kw}</span>
                  </button>
                ))}
              {showAllKeywords &&
                result.keywords.map((kw, idx) => (
                  <button
                    key={idx}
                    className={`border-solid border-[1px] border-[#bbb] rounded-md text-sm font-medium text-left flex flex-row items-center ${
                      competition[kw] && "bg-fuviigreen text-white"
                    }`}
                  >
                    <span
                      className={`inline-block px-5 ${
                        competition[kw] && "py-2"
                      }`}
                    >
                      {kw}
                    </span>
                    {!competition[kw] && (
                      <span
                        className="bg-fuviiblue inline-block text-sm text-white px-2 py-2"
                        onClick={() => {
                          if (!userId) {
                            setShowSignup(true);
                          } else {
                            if (Object.keys(competition).length >= 6) {
                              alert(
                                "Please upgrade your plan to analyse more keywords"
                              );
                              return;
                            }
                            setProcessKeywordText("Analysing your keyword...");
                            setKeywordsToProcess([kw]);
                          }
                        }}
                      >
                        Analyse
                      </span>
                    )}
                  </button>
                ))}
              {customKeywords.map((kw, idx) => (
                <button
                  key={idx}
                  className={`border-solid border-[1px] border-[#bbb] rounded-md text-sm font-medium text-left flex flex-row items-center`}
                >
                  <span className="inline-block px-5">{kw}</span>
                  {!competition[kw] && (
                    <span
                      className="bg-fuviiblue inline-block text-sm text-white px-2 py-2"
                      onClick={() => {
                        if (Object.keys(competition).length >= 6) {
                          alert(
                            "Please upgrade your plan to analyse more keywords"
                          );
                          return;
                        }
                        setProcessKeywordText("Analysing your keyword...");
                        setKeywordsToProcess([kw]);
                      }}
                    >
                      Analyse
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="flex flex-row mt-6 w-full gap-4 border-solid border-t-[1px] border-t-fuviigreen pt-5">
              <div>
                <button
                  onClick={() => setShowAllKeywords(true)}
                  className="text-base font-medium text-fuviiblue underline"
                >
                  View All Keywords
                </button>
              </div>
              <button
                onClick={() => setShowAddNewKeyword((prev) => !prev)}
                className="text-base font-medium text-fuviiblue underline"
              >
                {showAddNewKeyword ? "Hide / Close" : "Add a New Keyword"}
              </button>
            </div>
            {showAddNewKeyword && (
              <div className="flex flex-row mt-2 w-full gap-2">
                <input
                  type="text"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  className="border-solid border-[1px] border-[#aaa] rounded-md text-base font-medium py-2 flex-1"
                />
                <button
                  className="bg-black text-xs sm:text-base font-medium text-white py-2 px-3 rounded-md cursor-pointer whitespace-nowrap"
                  onClick={() => onAddKeyword()}
                >
                  Add New Keyword
                </button>
              </div>
            )}
          </div>
        )}
        {processKeyword && (
          <div className="flex flex-row items-center gap-3">
            <p className="text-base text-fuviiblue font-medium">
              {processKeywordText}
            </p>
            <div role="status" className="inline-block">
              <div className="w-5 h-5 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
              {/* <span className="sr-only">Loading...</span> */}
            </div>
          </div>
        )}
        <div
          id="competition_results"
          style={{ scrollMarginTop: "300px" }}
        ></div>
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between w-full border border-x-0 border-b-0 border-[#B7B7B7] gap-5">
          {/* Mobile view */}
          <div className="visible sm:hidden w-full flex flex-col gap-4 mt-4">
            {Object.keys(competition).map((keyword) => (
              <div
                id={keyword.toLowerCase().replaceAll(" ", "_")}
                key={keyword}
                className="border-solid border-[1px] border-[#bbb] rounded-md p-4"
              >
                <p className="text-xs">Keyword:</p>
                <h2 className="text-base font-medium">{keyword}</h2>
                <p className="text-sm">
                  Your Rank for this keyword:{" "}
                  <strong>{competition[keyword]?.my_rank}</strong>
                </p>
                <p className="text-base font-medium mt-2">
                  Revenue Opportunities: <strong>+$2.1K</strong>
                </p>
                <p className="text-xs">
                  If you are on top in search for this keywword
                </p>
                {competition[keyword]?.competitors.map((item, idx) => (
                  <div key={idx} className="py-2 text-black font-bold">
                    <h4 className="text-base font-bold underline">
                      Competitor #{idx + 1}
                    </h4>
                    <p className="text-base font-medium">{item.name}</p>
                    <p className="font-normal text-xs">{item.address}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="hidden sm:flex overflow-x-auto w-full border-[#B7B7B7]">
            <table className="w-full border-separate border-spacing-y-4 text-sm md:text-base">
              <thead>
                <tr>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Keywords</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Your Rank</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  {/* <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Revenue Opportunities</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th> */}
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Competitor #1</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Competitor #2</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Competitor #3</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Competitor #4</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Competitor #5</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>

                  {/* <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Avg. Price</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="text-left whitespace-nowrap px-4 py-2">
                    <div className="inline-flex items-center gap-1">
                      <span>Conversion</span>
                      <img src="/images/i.png" alt="" className="w-3 h-3" />
                    </div>
                  </th> */}
                </tr>
              </thead>
              {Object.keys(competition).map((keyword) => (
                <tbody
                  key={keyword}
                  id={keyword.toLowerCase().replaceAll(" ", "_")}
                >
                  <tr className="bg-[#ECEAFF] rounded-2xl">
                    <td className="px-5 py-2">
                      <div className="flex flex-col gap-1">
                        <span>{keyword}</span>
                        {/* <span className="text-gray-500 text-sm">
                          {item.searches}
                        </span> */}
                      </div>
                    </td>
                    <td className="px-5 py-2 text-[#329552] font-bold">
                      {competition[keyword]?.my_rank}
                    </td>
                    {/* <td className="px-5 py-2">+$2.7K</td> */}
                    {competition[keyword]?.competitors.map((item, idx) => (
                      <td key={idx} className="px-5 py-2 text-black font-bold">
                        <p>{item.name}</p>
                        <p className="font-normal text-xs">{item.address}</p>
                      </td>
                    ))}
                  </tr>
                </tbody>
              ))}
              {/* <tbody>
                {keywordData.map((item, index) => (
                  <tr key={index} className="bg-[#ECEAFF] rounded-2xl">
                    <td className="px-5 py-2">
                      <div className="flex flex-col gap-1">
                        <span>{item.keyword}</span>
                        <span className="text-gray-500 text-sm">
                          {item.searches}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-2 text-[#329552] font-bold">
                      {item.rank}
                    </td>
                    <td className="px-5 py-2 text-[#FD4343] font-bold">
                      {item.competition}
                    </td>
                    <td className="px-5 py-2">{item.avgPrice}</td>
                    <td className="px-5 py-2">{item.revenue}</td>
                    <td className="px-5 py-2">{item.conversion}</td>
                  </tr>
                ))}
              </tbody> */}
            </table>
          </div>
          {/* <div className="w-full lg:w-1/3 max-w-[400px] lg:max-w-[400px] lg:pt-5">
            <div className="flex flex-col bg-[#F0F1FF] p-5 rounded-2xl gap-3">
              <div className="flex gap-3">
                <img src="/images/tick.png" alt="" className="w-5 h-5" />
                <p className="text-xl font-semibold">
                  Outrank competitors without lifting a finger
                </p>
              </div>
              <p>
                Our AI SEO Agent turns your keyword and competitor data into
                action - optimizing your site, boosting Google Maps rank, and
                bringing in more customers
              </p>
              <img src="/images/ai-agent-2.png" alt="" />
              <button className="bg-[#7061F0] text-white py-3 w-full rounded-md font-bold">
                Start Free
              </button>
            </div>
          </div> */}
        </div>
        {Object.keys(competition).length > 0 && (
          <div className="w-full mx-auto bg-fuviiblue rounded-xl p-10">
            <h3 className="text-3xl text-white text-center font-bold">
              Want to get competitors for more keywords?
            </h3>
            <div className="mt-5 flex justify-center items-center">
              <div>
                <button
                  onClick={() => setShowSignup(true)}
                  className="bg-[#EA7C24] text-base font-semibold text-white px-7 py-3 rounded-md cursor-pointer hover:bg-black"
                >
                  Sign Up Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Extra information */}
      {/* <div className="flex flex-col gap-5 mt-5">
        <h2 className="text-lg font-medium">
          Create AI Posts for your Google Business Page
        </h2>
        <div className="flex flex-row gap-3">
          <select
            value={postItem}
            onChange={(e) => setPostItem(e.target.value)}
            className="p-3 border-solid border-[1px] border-[#999] rounded-md"
          >
            <option value={""}>Create Post for any Item</option>
            {result.llm_info.dishes_list.map((mi, idx) => (
              <option value={mi} key={idx}>
                {mi}
              </option>
            ))}
          </select>
          <button
            onClick={() => doGeneratePost()}
            className="bg-fuviiblue text-base font-semibold rounded-md text-white px-5"
          >
            Create Post
          </button>
        </div>
        {loading && (
          <p className="text-base font-semibold mt-5">
            Generating a new post. Please wait...
          </p>
        )}
        <div className="mt-5 flex flex-col gap-3">
          {posts.map((post, idx) => (
            <div
              key={idx}
              className="border-solid border-[#999] border-[1px] p-3 rounded-md"
            >
              <p className="text-sm">{post.summary}</p>
            </div>
          ))}
        </div>
      </div> */}
      {/* <div className="flex flex-col gap-5">
        <div>
          <h3 className="text-lg font-medium underline">Extracted Data</h3>
          <p className="text-base font-medium">User Reviews Summary</p>
          <div>
            {result.extracted_data?.user_reviews_summary?.map((item, idx) => (
              <p key={idx} className="text-sm">
                {idx + 1}. {item}
              </p>
            ))}
          </div>
          <p className="mt-4 font-medium text-base">
            Most Relevant Descriptions
          </p>
          <div className="flex flex-col gap-2">
            {result.extracted_data?.most_relevant_descriptions?.map(
              (item, idx) => (
                <p key={idx} className="text-sm">
                  {idx + 1}. {item}
                </p>
              )
            )}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-medium underline">LLM Data</h3>
          <p className="mt-2 font-medium text-base">Locality</p>
          <div>
            {result.llm_info?.locality?.map((item, idx) => (
              <p className="text-sm" key={idx}>
                {idx + 1}. {item}
              </p>
            ))}
          </div>
          <p className="mt-4 font-medium text-base">Dishes List</p>
          <div>
            {result.llm_info?.dishes_list?.map((item, idx) => (
              <p className="text-sm" key={idx}>
                {idx + 1}. {item}
              </p>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-medium underline">Keywords</h3>
          <p className="mt-2 font-medium text-base">Primary Keywords</p>
          <div>
            {result.seo_keywords?.primary_keywords?.map((item, idx) => (
              <p className="text-sm" key={idx}>
                {idx + 1}. {item}
              </p>
            ))}
          </div>
          <p className="mt-4 font-medium text-base">Long Tail Keywords</p>
          <div>
            {result.seo_keywords?.long_tail_keywords?.map((item, idx) => (
              <p className="text-sm" key={idx}>
                {idx + 1}. {item}
              </p>
            ))}
          </div>
        </div>
      </div>s */}

      {loading && (
        <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-12 rounded-lg shadow-lg flex flex-col items-center">
            <p className="text-lg font-semibold">{processKeywordText}</p>
            {/* <div className="loader mt-4"></div> */}
            <BounceLoading loading={loading} />
          </div>
        </div>
      )}

      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </div>
  );
};

export default AiAgent2;
