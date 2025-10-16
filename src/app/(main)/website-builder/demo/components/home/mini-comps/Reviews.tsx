"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import reviews from "../../testimonial/data/review.json";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  FilePlus2,
  Plus,
  RotateCw,
  SquarePen,
  Trash,
  Trash2,
  WandSparkles,
} from "lucide-react";
import EditModal from "../../ui/EditModal";
import { SectionProps } from "../Homepage";
import axios from "axios";
import { useTheme } from "../../theme/ThemeContext";
import AddItemButton from "../../ui/AddItemButton";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
};

export default function Reviews({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {
  const { theme } = useTheme();
  const { primary, secondary } = useFont();

  const [layout, setLayout] = useState<number>(1);

  const [reviewsData, setReviewsData] = useState(reviews);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 3) + 1);
  }

  type EditingField = "headline" | "rating" | "title" | "review" | null;

  const [headline, setHeadline] = useState("Reviews");
  const [rating, setRating] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");

  const [editingField, setEditingField] = useState<EditingField>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);
  const [dataFetched, setDataFetched] = useState(false);

  async function fetchReviewsData() {
    try {
      const slug = window.localStorage.getItem("website_slug");
      const res = await axios.post(
        "https://api.fuvii.com/website/draft/get",
        {
          slug,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const homepage = res.data.find(
        (section: any) => section.sectionName === "homepage"
      );
      const reviewsData = homepage.data.reviews;

      if (reviewsData) {
        setLayout(reviewsData.layout);
        setHeadline(reviewsData.headline);
        setReviewsData(reviewsData.reviewsData || []);
        setButtons(reviewsData.buttons);
      }
    } catch (error: any) {
      if (error.response) {
        console.error(
          "Error fetching data:",
          `Status: ${error.response.status}, Response:`,
          error.response.data
        );
      } else {
        console.error("Error fetching data:", error.message);
      }
    }
    setDataFetched(true);
  }

  useEffect(() => {
    fetchReviewsData();
  }, []);

  function handleAddButton() {
    const newButton: CustomButton = {
      id: Date.now(),
      text: "New Button",
      bgColor: "#3B82F6", // default blue background
      textColor: "#FFFFFF", // default white text
      url: "#",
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
        setEditingId(id);
      }
    }
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "headline") {
      setHeadline(newValue);
    } else if (editingField === "review") {
      const updatedReviews = reviewsData.map((t) =>
        t.id === editingId ? { ...t, review: newValue } : t
      );
      setReviewsData(updatedReviews);
      setEditingId(null);
    } else if (editingField === "title") {
      const updatedReviews = reviewsData.map((t) =>
        t.id === editingId ? { ...t, title: newValue } : t
      );
      setReviewsData(updatedReviews);
      setEditingId(null);
    } else if (editingField === "rating") {
      const numericValue = parseFloat(newValue.replace(/<[^>]*>?/gm, ""));
      const updatedReviews = reviewsData.map((t) =>
        t.id === editingId ? { ...t, rating: numericValue } : t
      );
      setReviewsData(updatedReviews);
      setEditingId(null);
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
      title: "New Review Title",
      review: "New review content goes here.",
    };
    setReviewsData([...reviewsData, newReview]);
  }

  const { updateSection } = usePageContent();

  useEffect(() => {
    if (!dataFetched) return;
    updateSection("homepage", "reviews", {
      layout,
      headline,
      reviewsData,
      buttons,
    });
  }, [layout, headline, reviewsData, buttons]);

  return (
    <div className="relative container mx-auto px-4 py-10">
      <div className="relative container mx-auto">
        <div className="absolute right-0 flex bg-orange-500 rounded z-30">
          {[
            {
              icon: <RotateCw size={15} />,
              tooltip: "Regenerate",
              onClick: regenerate,
            },
            {
              icon: <FilePlus2 size={15} />,
              tooltip: "Add Section",
              onClick: () => openModalButton("reviews"),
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
            {
              icon: <WandSparkles size={15} />,
              tooltip: "Edit With Ai",
              onClick: () => console.log("This button is for Ai"),
            },
            {
              icon: <Plus size={15} />,
              tooltip: "Add Button",
              onClick: () => handleAddButton(),
            },
          ].map(({ icon, tooltip, onClick }, idx) => (
            <button
              key={idx}
              onClick={onClick}
              className="relative text-white text-[.8rem] sm:text-[.9rem] px-2 py-2 shadow-lg hover:bg-orange-600 transition cursor-pointer group flex items-center justify-center"
            >
              {icon}
              <span className="absolute -top-7 right-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                {tooltip}
              </span>
            </button>
          ))}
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
                  backgroundColor: button.bgColor,
                  color: button.textColor,
                }}
                className="px-4 py-2 rounded-md text-white font-medium shadow hover:opacity-90 transition cursor-pointer"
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
      </div>

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={
          editingField === "headline"
            ? headline
            : editingField === "rating"
            ? rating?.toString() || ""
            : editingField === "review"
            ? review
            : editingField === "title"
            ? title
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
    </div>
  );
}
