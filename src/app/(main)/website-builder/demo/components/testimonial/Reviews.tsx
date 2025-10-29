"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import reviews from "./data/review.json";
import { useEffect, useState } from "react";
import AddItemButton from "../ui/AddItemButton";
import EditModal from "../ui/EditModal";
import { RotateCw, Trash2 } from "lucide-react";
import { usePageContent } from "../store/PageContent";
import { useTheme } from "../theme/ThemeContext";
import axios from "axios";
import { useFont, availableFonts } from "../store/FontContext";

export default function Reviews() {
  
  const { theme } = useTheme();
  const { primary, secondary } = useFont();

  const [layout, setLayout] = useState<number>(1);

  const [reviewsData, setReviewsData] = useState(reviews);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 4) + 1);
  }

  type EditingField =
    | "headline1"
    | "headline2"
    | "headline3"
    | "rating"
    | "title"
    | "review"
    | null;

  const [headline1, setHeadline1] = useState("Reviews");
  const [headline2, setHeadline2] = useState(
    "Welcome to Your Ultimate Destination for Delectable Dining Experiences!"
  );
  const [headline3, setHeadline3] = useState(
    "Creating Memorable Moments, One Bite at a Time"
  );
  const [rating, setRating] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");

  const [editingField, setEditingField] = useState<EditingField>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  function addItem() {
    const newId =
      reviewsData.length > 0
        ? Math.max(...reviewsData.map((r) => r.id)) + 1
        : 1;

    const newReview = {
      id: newId,
      rating: 5.0,
      title: "New Review Title",
      review: "This is a dummy review. Edit me!",
    };

    setReviewsData([...reviewsData, newReview]);
  }

  function deleteItem(id: number) {
    const filtered = reviewsData.filter((r) => r.id !== id);
    setReviewsData(filtered);
  }

  function handleSave(newValue: string) {
    if (editingField === "headline1") {
      setHeadline1(newValue);
    } else if (editingField === "headline2") {
      setHeadline2(newValue);
    } else if (editingField === "headline3") {
      setHeadline3(newValue);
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

  const { updateSection } = usePageContent();

  const [dataFetched, setDataFetched] = useState(false);

  async function fetchTestimonialData() {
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

      const testimonial = res.data.find(
        (section: any) => section.sectionName === "testimonial"
      );

      const reviews = testimonial?.data?.reviewsSection;

      if (reviews) {
        setLayout(reviews.layout);
        setHeadline1(reviews.headline1);
        setHeadline2(reviews.headline2);
        setHeadline3(reviews.headline3);
        setReviewsData(reviews.reviewsData);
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
    fetchTestimonialData();
  }, []);

  useEffect(() => {
    if (!dataFetched) return;
    updateSection("testimonial", "reviewsSection", {
      layout,
      headline1,
      headline2,
      headline3,
      reviewsData,
    });
  }, [layout, headline1, headline2, headline3, reviewsData]);

  return (
    <div className="relative container mx-auto py-10 px-4 mt-10">
      
      <div className="relative container mx-auto">
        <div className="absolute right-3 flex bg-fuviiblue rounded z-30">
          {[
            {
              icon: <RotateCw size={15} />,
              tooltip: "Regenerate new design",
              onClick: regenerate,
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

      <div
        className="flex flex-col items-center text-center gap-4 mb-10"
        style={{ color: theme["--card-text"] }}
      >
        <p
          className="text-lg border border-transparent hover:border-dashed hover:border-gray-400"
          onClick={() => handleEditClick("headline1")}
          dangerouslySetInnerHTML={{ __html: headline1 }}
        />
        <p
          className="text-3xl font-bold max-w-xl border border-transparent hover:border-dashed hover:border-gray-400"
          onClick={() => handleEditClick("headline2")}
          dangerouslySetInnerHTML={{ __html: headline2 }}
        />
        <p
          className="text-xl font-medium border border-transparent hover:border-dashed hover:border-gray-400"
          onClick={() => handleEditClick("headline3")}
          dangerouslySetInnerHTML={{ __html: headline3 }}
        />
      </div>

      {layout == 1 && (
        <div className={`${availableFonts[secondary].className} px-5`}>
          <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviewsData.map((t) => (
              <div key={t.id} className="px-2 pb-2">
                <div
                  className="shadow-md rounded-lg p-4 flex flex-col items-start hover:shadow-lg transition gap-3 h-full"
                  style={{
                    background: theme["--card"],
                    color: theme["--card-text"],
                  }}
                >
                  <div className="flex items-center gap-1">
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
                    <span
                      className="text-sm font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                      onClick={() => handleEditClick("rating", t.id)}
                    >
                      {t.rating.toFixed(1)}
                    </span>
                  </div>
                  <small
                    className="font-bold border border-transparent hover:border-dashed hover:border-gray-400"
                    onClick={() => handleEditClick("title", t.id)}
                    dangerouslySetInnerHTML={{ __html: t.title }}
                  />
                  <p
                    className="border border-transparent hover:border-dashed hover:border-gray-400"
                    onClick={() => handleEditClick("review", t.id)}
                    dangerouslySetInnerHTML={{ __html: t.review }}
                  />
                  <div
                    className="cursor-pointer"
                    onClick={() => deleteItem(t.id)}
                  >
                    <Trash2 size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {layout == 2 && (
        <div className={`${availableFonts[secondary].className} px-5`}>
          <div className="flex flex-col gap-6">
            {reviewsData.map((t) => (
              <div
                key={t.id}
                className="flex flex-col md:flex-row items-start md:items-center gap-4 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
                style={{
                  background: theme["--card"],
                  color: theme["--card-text"],
                }}
              >
                <div className="flex-1 flex flex-col gap-1 italic">
                  <p
                    className="border border-transparent hover:border-dashed hover:border-gray-400"
                    onClick={() => handleEditClick("review", t.id)}
                    dangerouslySetInnerHTML={{ __html: t.review }}
                  />
                  <div
                    className="cursor-pointer"
                    onClick={() => deleteItem(t.id)}
                  >
                    <Trash2 size={16} />
                  </div>
                </div>
                <div className="flex flex-col items-start md:items-end gap-2">
                  <div className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#FBBF24"
                      viewBox="0 0 24 24"
                      stroke="#FBBF24"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.946a1 1 0 00.95.69h4.148c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.286 3.946c.3.921-.755 1.688-1.538 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.783.57-1.838-.197-1.538-1.118l1.286-3.946a1 1 0 00-.364-1.118L2.027 9.373c-.783-.57-.38-1.81.588-1.81h4.148a1 1 0 00.95-.69l1.286-3.946z"
                      />
                    </svg>
                    <span
                      className="text-lg font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                      onClick={() => handleEditClick("rating", t.id)}
                    >
                      {t.rating.toFixed(1)}
                    </span>
                  </div>
                  <small
                    className="font-bold border border-transparent hover:border-dashed hover:border-gray-400"
                    onClick={() => handleEditClick("title", t.id)}
                    dangerouslySetInnerHTML={{ __html: t.title }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {layout == 3 && (
        <div className={`${availableFonts[secondary].className} px-5`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviewsData.map((t) => (
              <div
                key={t.id}
                className="relative rounded-3xl p-6 shadow-lg hover:scale-105 transition transform"
                style={{
                  background: theme["--card"],
                  color: theme["--card-text"],
                }}
              >
                <div
                  className="absolute -top-4 -left-4 bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold border border-transparent hover:border-dashed hover:border-gray-400"
                  onClick={() => handleEditClick("rating", t.id)}
                >
                  {t.rating.toFixed(1)}
                </div>

                <p
                  className="italic text-lg mb-4 border border-transparent hover:border-dashed hover:border-gray-400"
                  onClick={() => handleEditClick("review", t.id)}
                  dangerouslySetInnerHTML={{ __html: t.review }}
                />

                <small
                  className="font-bold block text-right border border-transparent hover:border-dashed hover:border-gray-400"
                  onClick={() => handleEditClick("title", t.id)}
                  dangerouslySetInnerHTML={{ __html: t.title }}
                />
                <div
                  className="cursor-pointer"
                  onClick={() => deleteItem(t.id)}
                >
                  <Trash2 size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {layout == 4 && (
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
                  <div
                    className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold z-10 border border-transparent hover:border-dashed hover:border-gray-400"
                    onClick={() => handleEditClick("rating", t.id)}
                  >
                    {t.rating.toFixed(1)}
                  </div>

                  <div
                    className={`shadow-md rounded-xl p-6 lg:max-w-md w-full hover:shadow-lg transition ${
                      isLeft
                        ? "lg:mr-auto lg:ml-0 mt-6 lg:mt-0"
                        : "lg:ml-auto lg:mr-0 mt-6 lg:mt-0"
                    }`}
                    style={{
                      background: theme["--card"],
                      color: theme["--card-text"],
                    }}
                  >
                    <p
                      className="italic border border-transparent hover:border-dashed hover:border-gray-400"
                      onClick={() => handleEditClick("review", t.id)}
                      dangerouslySetInnerHTML={{ __html: t.review }}
                    />
                    <small
                      className="block pt-3 font-bold border border-transparent hover:border-dashed hover:border-gray-400"
                      onClick={() => handleEditClick("title", t.id)}
                      dangerouslySetInnerHTML={{ __html: t.title }}
                    />
                    <div
                      className="cursor-pointer pt-2"
                      onClick={() => deleteItem(t.id)}
                    >
                      <Trash2 size={16} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex flex-col items-center justify-center pt-10 gap-2">
        <button onClick={addItem}>
          <AddItemButton />
        </button>
      </div>

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={
          editingField === "headline1"
            ? headline1
            : editingField === "headline2"
            ? headline2
            : editingField === "headline3"
            ? headline3
            : editingField === "rating"
            ? rating?.toString() || ""
            : editingField === "review"
            ? review
            : editingField === "title"
            ? title
            : ""
        }
      />
    </div>
  );
}
