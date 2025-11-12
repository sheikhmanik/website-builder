"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import reviews from "../../testimonial/data/review.json";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  FilePlus2,
  Plus,
  RotateCw,
  SquarePen,
  Trash,
  Trash2,
  Upload,
  WandSparkles,
} from "lucide-react";
import EditModal from "../../ui/EditModal";
import { SectionProps } from "../Homepage";
import { useTheme } from "../../store/ThemeContext";
import AddItemButton from "../../ui/AddItemButton";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";
import Image from "next/image";
import ImageBoard from "../../ui/ImageBoard";
import AddDashedButton from "../../ui/AddDashedButton";
import { isEqual } from "lodash";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

export default function Reviews({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const fallbackData = {
    layout: 4,
    headline: "What Our Guests Say",
    subHeader: "Rated 4.8/5 based on 256 reviews",
    reviewsData: [
        {
          "id": 1,
          "name": "Aarav Mehta",
          "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6881c0453f3347d59a52bea814c52668.jpg",
          "rating": 4.8,
          "title": "Excellent Customer Service",
          "review": "The staff was incredibly friendly and attentive. They made my experience unforgettable."
        },
        {
          "id": 2,
          "name": "Priya Sharma",
          "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/ccfa65a25dbb42f29f4f495b15c81973.jpg",
          "rating": 4.6,
          "title": "Fast and Reliable Delivery",
          "review": "My order arrived on time and in perfect condition. Very satisfied with the service."
        },
        {
          "id": 3,
          "name": "Rohan Das",
          "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/977c7a774c354f99af49a1930ff76491.jpg",
          "rating": 4.7,
          "title": "User-Friendly Interface",
          "review": "Navigating the website was a breeze. I could find what I needed in seconds."
        },
        {
          "id": 4,
          "name": "Maya Iyer",
          "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/5782a9d493014a3d86d9872dee3532ff.jpg",
          "rating": 4.9,
          "title": "Amazing Quality",
          "review": "The product exceeded my expectations in terms of quality and performance. Highly recommend!"
        },
        {
          "id": 5,
          "name": "Aditya Verma",
          "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3220172ff67d44bab3e40e4b9fa7d562.jpg",
          "rating": 4.5,
          "title": "Great Value for Money",
          "review": "Affordable pricing without compromising on quality. Will definitely buy again."
        },
        {
          "id": 6,
          "name": "Neha Kapoor",
          "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/4c656be88d21463cafcb4f406f0dedd0.jpg",
          "rating": 4.7,
          "title": "Quick Support Response",
          "review": "I had an issue with my order and support resolved it within hours. Excellent service!"
        },
        {
          "id": 7,
          "name": "Vikram Singh",
          "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/ebc9f70514d04e97b7d97221e29f2342.jpg",
          "rating": 4.6,
          "title": "Seamless Booking Experience",
          "review": "Booking my appointment online was simple and hassle-free. Very convenient."
        },
        {
          "id": 8,
          "name": "Ishita Roy",
          "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/bb1c51e076364b418abbf9eba940aaca.jpg",
          "rating": 4.8,
          "title": "High-Quality Product",
          "review": "The item arrived exactly as described and works perfectly. Very happy with my purchase."
        },
        {
          "id": 9,
          "name": "Kabir Nair",
          "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/54321d72b3f041e59f1d546e29f2e5c9.jpg",
          "rating": 4.7,
          "title": "Friendly and Helpful Staff",
          "review": "Everyone I interacted with was polite and helpful. Made my visit enjoyable."
        },
        {
          "id": 10,
          "name": "Sanya Khanna",
          "image": "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/147c62d5763341f59c0a3f6cc2dfd7e3.jpg",
          "rating": 4.9,
          "title": "Excellent Overall Experience",
          "review": "From start to finish, the entire experience was smooth, professional, and satisfying."
        }
    ],
    buttons: [],
  };

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const Reviews = Homepage?.data?.reviews;

  const [layout, setLayout] = useState<number>(4);

  const [reviewsData, setReviewsData] = useState(reviews);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 4) + 1);
  }

  type EditingField = "headline" | "subHeader" | "rating" | "name" | "title" | "review" | null;

  const [headline, setHeadline] = useState("What Our Guests Say");
  const [subHeader, setSubHeader] = useState("Rated 4.8/5 based on 256 reviews");
  const [rating, setRating] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");
  const [name, setName] = useState("");

  const [editingField, setEditingField] = useState<EditingField>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

  function handleAddButton() {
    const id = Date.now();
    setEditingButtonId(id);
    setIsButtonModification(true);
    const newButton: CustomButton = {
      id,
      text: "New Button",
      bgColor: "#3B82F6", // default blue background
      textColor: "#000000", // default white text
      url: "#",
      buttonStyle: "filled",
    };
    setButtons((prevButtons) => [...prevButtons, newButton]);
  }

  function handleDeleteButton(id: number | null) {
    if (id === null) return;
    setButtons((prevButtons) => prevButtons.filter((btn) => btn.id !== id));
    setIsButtonModification(false);
    setEditingButtonId(null);
  }

  const generateLiveReviewbutton = "www.google.com";

  function handleEditClick(field: EditingField, id?: number) {
    if (id !== undefined) {
      const reviewData = reviewsData.find((t) => t.id === id);
      if (reviewData) {
        setRating(reviewData.rating);
        setTitle(reviewData.title);
        setReview(reviewData.review);
        setName(reviewData.name);
        setEditingId(id);
      }
    }
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    switch (editingField) {
      case "headline":
        setHeadline(newValue);
        break;

      case "review": {
        const updatedReviews = reviewsData.map((t) =>
          t.id === editingId ? { ...t, review: newValue } : t
        );
        setReviewsData(updatedReviews);
        setEditingId(null);
        break;
      }
  
      case "title": {
        const updatedReviews = reviewsData.map((t) =>
          t.id === editingId ? { ...t, title: newValue } : t
        );
        setReviewsData(updatedReviews);
        setEditingId(null);
        break;
      }
  
      case "rating": {
        const numericValue = parseFloat(newValue.replace(/<[^>]*>?/gm, ""));
        const updatedReviews = reviewsData.map((t) =>
          t.id === editingId ? { ...t, rating: numericValue } : t
        );
        setReviewsData(updatedReviews);
        setEditingId(null);
        break;
      }
  
      case "name": {
        const updatedReviews = reviewsData.map((t) =>
          t.id === editingId ? { ...t, name: newValue } : t
        );
        setReviewsData(updatedReviews);
        setEditingId(null);
        break;
      }
  
      default:
        break;
    }
  
    setIsModalOpen(false);
  }  

  function deleteReview(id: number) {
    const updatedReviews = reviewsData.filter((t) => t.id !== id);
    setReviewsData(updatedReviews);
    setEditingId(null);
    setIsModalOpen(false);
  }

  function addReview() {
    const newReview = {
      id:
        reviewsData.length > 0
          ? Math.max(...reviewsData.map((t) => t.id)) + 1
          : 1,
      rating: 5,
      name: "New name",
      image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/147c62d5763341f59c0a3f6cc2dfd7e3.jpg",
      title: "New Review Title",
      review: "New review content goes here.",
    };
    setReviewsData([...reviewsData, newReview]);
  }

  function imageClicked(reviewId: number) {
    setIsImageModalOpen(true);
    setEditingId(reviewId);
  }

  // useEffect(() => {
  //   if (!homepageDataFetched || !Reviews) return;
  
  //   const data = { ...fallbackData, ...Reviews };
  
  //   setLayout(data.layout);
  //   setHeadline(data.headline);
  //   setSubHeader(data.subHeader);
  //   setReviewsData(data.reviewsData || []);
  //   setButtons(data.buttons ?? []);
  // }, [Reviews]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "reviews", {
  //     layout,
  //     headline,
  //     subHeader,
  //     reviewsData,
  //     buttons,
  //   });
  // }, [layout, headline, reviewsData, buttons]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync DB → Local state
  useEffect(() => {
    if (!homepageDataFetched || !Reviews) return;

    // Prevent running immediately after local→DB sync
    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = { ...fallbackData, ...Reviews };

    setLayout(data.layout);
    setHeadline(data.headline);
    setSubHeader(data.subHeader);
    setReviewsData(data.reviewsData || []);
    setButtons(data.buttons ?? []);
  }, [Reviews, homepageDataFetched]);

  // ✅ Sync Local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      headline,
      subHeader,
      reviewsData,
      buttons,
    };

    if (!isEqual(Reviews, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "reviews", newData);
    }
  }, [layout, headline, subHeader, reviewsData, buttons, homepageDataFetched]);

  return (
    <div className="relative container mx-auto px-4 py-10 pt-15">
      
      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Reviews</p>
          <div className="flex rounded z-30">
            {[
              {
                icon: <RotateCw size={15} />,
                tooltip: "Regenerate new design",
                onClick: regenerate,
              },
              {
                icon: <Plus size={15} />,
                tooltip: "Add a new Section / Page",
                onClick: () => openModalButton("reviews"),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
                onClick: () => console.log("This button is for Ai"),
              },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("reviews", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("reviews", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("reviews"),
              },
            ].map(({ icon, tooltip, onClick }, idx) => (
              <button
                key={idx}
                onClick={onClick}
                className="relative text-white text-[.8rem] sm:text-[.9rem] px-2 py-2 shadow-lg hover:bg-blue-700 transition cursor-pointer group flex items-center justify-center"
              >
                {icon}
                <span className="absolute -top-7 right-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                  {tooltip}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-15">
        <div className="flex flex-col items-center justify-center gap-4 mb-10">
          <div className="relative group">
            <p
              className="font-bold text-2xl border border-transparent hover:border-dashed hover:border-gray-400"
              onClick={() => handleEditClick("headline")}
              dangerouslySetInnerHTML={{ __html: headline }}
            />
            <SquarePen
              size={20}
              className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
              onClick={() => handleEditClick("headline")}
            />
          </div>
          <div className="relative group">
            <h1
              className={`${availableFonts[secondary].className} text-md sm:text-lg font-light border border-transparent hover:border-dashed group-hover:border-[var(--text)] max-w-4xl text-center`}
              onClick={() => handleEditClick("subHeader")}
              dangerouslySetInnerHTML={{ __html: subHeader }}
            />
            <SquarePen
              size={24}
              className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
              onClick={() => handleEditClick("subHeader")}
            />
          </div>
        </div>

        {layout == 1 && (
          <div className={`${availableFonts[secondary].className} px-5`}>
            <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {reviewsData.map((t) => (
                <div key={t.id} className="px-2 pb-2">
                  <div
                    className="shadow-md rounded-lg p-4 flex flex-col items-start hover:shadow-lg transition gap-3 h-full"
                    style={{
                      backgroundColor: theme["--card"],
                      color: theme["--card-text"],
                    }}
                  >
                    <div className="flex items-center justify-between w-full gap-1">
                      <div className="flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="#FBBF24"
                          viewBox="0 0 24 24"
                          stroke="#FBBF24"
                          className="w-5 h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.946a1 1 0 00.95.69h4.148c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.286 3.946c.3.921-.755 1.688-1.538 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.783.57-1.838-.197-1.538-1.118l1.286-3.946a1 1 0 00-.364-1.118L2.027 9.373c-.783-.57-.38-1.81.588-1.81h4.148a1 1 0 00.95-.69l1.286-3.946z"
                          />
                        </svg>
                        <div className="relative group">
                          <span
                            className="text-sm font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                            onClick={() => handleEditClick("rating", t.id)}
                          >
                            {t.rating.toFixed(1)}
                          </span>
                          <SquarePen
                            size={20}
                            className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("rating", t.id)}
                          />
                        </div>
                      </div>
                      <div
                        onClick={() => deleteReview(t.id)}
                        className="cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </div>
                    </div>
                    <div className="relative group">
                      <small
                        className="font-semibold border border-transparent hover:border-dashed hover:border-gray-400 inline-block"
                        onClick={() => handleEditClick("title", t.id)}
                        dangerouslySetInnerHTML={{ __html: t.title }}
                      />
                      <SquarePen
                        size={20}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("title", t.id)}
                      />
                    </div>
                    <div className="relative group">
                      <p
                        className="border border-transparent hover:border-dashed hover:border-gray-400"
                        onClick={() => handleEditClick("review", t.id)}
                        dangerouslySetInnerHTML={{ __html: t.review }}
                      />
                      <SquarePen
                        size={20}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("review", t.id)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {layout == 2 && (
          <div className={`${availableFonts[secondary].className} px-5`}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviewsData.map((t) => (
                <div
                  key={t.id}
                  className="relative rounded-3xl p-6 shadow-lg hover:scale-105 transition transform"
                  style={{
                    backgroundColor: theme["--card"],
                    color: theme["--card-text"],
                  }}
                >
                  {/* Rating */}
                  <div
                    className="absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold border border-transparent hover:border-dashed hover:border-gray-400 group"
                    style={{
                      backgroundColor: theme["--button-bg"],
                      color: theme["--button-text"],
                    }}
                  >
                    <span onClick={() => handleEditClick("rating", t.id)}>
                      {t.rating.toFixed(1)}
                    </span>
                    <SquarePen
                      size={20}
                      className="absolute -top-5 -right-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("rating", t.id)}
                    />
                  </div>

                  {/* Review */}
                  <div className="relative group">
                    <p
                      className="italic text-lg mb-4 border border-transparent hover:border-dashed hover:border-gray-400"
                      onClick={() => handleEditClick("review", t.id)}
                      dangerouslySetInnerHTML={{ __html: t.review }}
                    />
                    <SquarePen
                      size={20}
                      className="absolute -top-5 right-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("review", t.id)}
                    />
                  </div>

                  {/* Title */}
                  <div className="flex items-center justify-between w-full">
                    <div
                      onClick={() => deleteReview(t.id)}
                      className="cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </div>
                    <div className="relative group">
                      <small
                        className="font-bold block text-right border border-transparent hover:border-dashed hover:border-gray-400"
                        onClick={() => handleEditClick("title", t.id)}
                        dangerouslySetInnerHTML={{ __html: t.title }}
                      />
                      <SquarePen
                        size={20}
                        className="absolute -top-5 right-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("title", t.id)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {layout == 3 && (
          <div className={`${availableFonts[secondary].className} px-5 py-10 relative`}>
            <div className="relative max-w-4xl mx-auto">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-orange-300"></div>

              {reviewsData.map((t, idx) => {
                const isLeft = idx % 2 === 0;

                return (
                  <div
                    key={t.id}
                    className={`relative mb-12 flex flex-col lg:flex-row items-center lg:justify-${
                      isLeft ? "start" : "end"
                    } w-full`}
                  >
                    {/* Rating */}
                    <div
                      className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center font-bold z-10 border border-transparent hover:border-dashed hover:border-gray-400 group"
                      style={{
                        backgroundColor: theme["--button-bg"],
                        color: theme["--button-text"],
                      }}
                    >
                      <span onClick={() => handleEditClick("rating", t.id)}>
                        {t.rating.toFixed(1)}
                      </span>
                      <SquarePen
                        size={20}
                        className="absolute -top-5 -right-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("rating", t.id)}
                      />
                    </div>

                    {/* Review + Title */}
                    <div
                      className={`shadow-md rounded-xl p-6 lg:max-w-md w-full hover:shadow-lg transition ${
                        isLeft
                          ? "lg:mr-auto lg:ml-0 mt-6 lg:mt-0"
                          : "lg:ml-auto lg:mr-0 mt-6 lg:mt-0"
                      }`}
                      style={{
                        backgroundColor: theme["--card"],
                        color: theme["--card-text"],
                      }}
                    >
                      <div className="relative group">
                        <p
                          className="italic border border-transparent hover:border-dashed hover:border-gray-400"
                          onClick={() => handleEditClick("review", t.id)}
                          dangerouslySetInnerHTML={{ __html: t.review }}
                        />
                        <SquarePen
                          size={20}
                          className="absolute -top-5 right-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("review", t.id)}
                        />
                      </div>

                      <div className="flex items-center justify-between w-full pt-3">
                        <div
                          onClick={() => deleteReview(t.id)}
                          className="cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </div>
                        <div className="relative group">
                          <small
                            className="block mt-3 font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                            onClick={() => handleEditClick("title", t.id)}
                            dangerouslySetInnerHTML={{ __html: t.title }}
                          />
                          <SquarePen
                            size={20}
                            className="absolute -top-5 right-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                            onClick={() => handleEditClick("title", t.id)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {layout === 4 && (
          <div className={`${availableFonts[secondary].className} px-5 relative`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-5 gap-8">
              {reviewsData.map((review, i) => (
                <div
                  key={i}
                  className="relative flex flex-col items-center justify-center text-white bg-[#2A514E] p-8 pt-20 pb-10 w-full gap-5  shadow-md mt-16"
                >
                  <div className="absolute -top-16 md:-top-18 flex justify-center w-full">
                    <div className="relative group">
                    <Image
                      alt=""
                      src={review.image}
                      sizes="(max-width: 768px) 128px, 144px"
                      width={144}
                      height={144}
                      loading="lazy"
                      className="w-32 md:w-36 aspect-square rounded-full border-4 border-white shadow-md object-cover"
                    />
                      <div
                        className="absolute bg-black/40 rounded-full inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                        onClick={() => imageClicked(review.id)}
                      >
                        <div className="bg-orange-500 p-3 rounded-full shadow-lg cursor-pointer">
                          <Upload size={28} className="text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative group">
                    <p
                      className="text-sm sm:text-lg md:text-xl text-center border border-transparent hover:border-dashed hover:border-white"
                      onClick={() => handleEditClick("review", review.id)}
                      dangerouslySetInnerHTML={{ __html: review.review }}
                    />
                    <SquarePen
                      size={20}
                      className="absolute -top-5 left-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("title", review.id)}
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    {[...Array(5)].map((_, idx) => (
                      <Image
                        key={idx}
                        alt="star"
                        width={100}
                        height={100}
                        src="/images/star4.png"
                        className="w-6 sm:w-7"
                      />
                    ))}
                  </div>
                  <div className="relative group">
                    <p
                      className="text-md sm:text-lg md:text-xl font-bold border border-transparent hover:border-dashed hover:border-white"
                      onClick={() => handleEditClick("name", review.id)}
                      dangerouslySetInnerHTML={{ __html: review.name }}
                    />
                    <SquarePen
                      size={20}
                      className="absolute -top-5 left-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("name", review.id)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5">
          <button onClick={() => addReview()}>
            <AddItemButton />
          </button>
        </div>

        <a
          style={{
            backgroundColor: theme["--button-bg"],
            color: theme["--button-text"],
          }}
          className="px-4 py-2 rounded-md cursor-pointer bg-[var(--button-bg)] text-[var(--button-text)] inline-block mt-5"
          href={
            generateLiveReviewbutton.startsWith("http://") ||
            generateLiveReviewbutton.startsWith("https://")
              ? generateLiveReviewbutton
              : `https://${generateLiveReviewbutton}`
          }
          target="_blank"
          rel="noopener noreferrer"
        >
          Collect Review
        </a>

        <div className={`${availableFonts[secondary].className} flex flex-wrap items-center justify-center gap-4 mt-3`}>
          {buttons.map((button) => (
            <div key={button.id} className="relative">
              <a
                style={{
                  backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                  color: button.textColor,
                  border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
                }}
                className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
                onClick={() => {
                  setIsButtonModification(true);
                  setEditingButtonId(button.id);
                }}
              >
                {button.text}
              </a>
            </div>
          ))}
        </div>
        <button
          className={`${buttons.length > 0 && "mt-5"}`}
          onClick={() => handleAddButton()}
        >
          <AddDashedButton/>
        </button>
      </div>

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={
          editingField === "headline"
            ? headline
            : editingField === "subHeader"
            ? subHeader
            : editingField === "rating"
            ? rating?.toString() || ""
            : editingField === "review"
            ? review
            : editingField === "title"
            ? title
            : editingField === "name"
            ? name
            : ""
        }
      />

      <EditButtonModal
        isOpen={isButtonModification}
        buttons={buttons}
        editingButtonId={editingButtonId}
        setButtons={setButtons}
        setIsOpen={setIsButtonModification}
        handleDeleteButton={handleDeleteButton}
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(url) => {
          if (!editingId) return;
          const updatedReviews = reviewsData.map((r) =>
            r.id === editingId ? { ...r, image: url } : r
          )
          setReviewsData(updatedReviews);
          setIsImageModalOpen(false);
          setEditingId(null);
        }}
      />
      
    </div>
  );
}
