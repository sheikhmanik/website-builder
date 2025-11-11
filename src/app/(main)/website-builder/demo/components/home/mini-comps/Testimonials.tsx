"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";
import testimonials from "../../testimonial/data/testimonial.json";
import EditModal from "../../ui/EditModal";
import AddItemButton from "../../ui/AddItemButton";
import Slider from "react-slick";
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
  WandSparkles,
} from "lucide-react";
import { SectionProps } from "../Homepage";
import axios from "axios";
import { useTheme } from "../../store/ThemeContext";
import ImageBoard from "../../ui/ImageBoard";
import CustomButton from "../../ui/CustomButton";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";
import AddDashedButton from "../../ui/AddDashedButton";
import { isEqual } from "lodash";

interface Testimonials {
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

const fallbackData = {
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

export default function Testimonials({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const Testimonials = Homepage?.data?.testimonials;

  const [layout, setLayout] = useState<number>(1);

  const [testimonialsData, setTestimonialsData] =
    useState<Testimonials[]>(testimonials);

  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedComp, setSelectedComp] = useState<number | null>(null);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);
  const [dataFetched, setDataFetched] = useState(false);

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

  function imageClicked(comp: number) {
    setIsImageModalOpen(true);
    setSelectedComp(comp);
  }

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 3) + 1);
  }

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
    return () => {
      window.removeEventListener("resize", updateSlides);
    };
  }, []);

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

  type EditingField =
    | "headline"
    | "image"
    | "testimonial"
    | "name"
    | "role"
    | null;

  const [headline, setHeadline] = useState("What Our Customers Say");
  const [testimonial, setTestimonial] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const [editingField, setEditingField] = useState<EditingField>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleEditClick(field: EditingField, id?: number) {
    if (id !== undefined) {
      const testimonialData = testimonialsData.find((t) => t.id === id);
      if (testimonialData) {
        setTestimonial(testimonialData.testimonial);
        setName(testimonialData.name);
        setRole(testimonialData.role);
        setEditingId(id);
      }
    }
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "headline") {
      setHeadline(newValue);
    } else if (editingField === "testimonial") {
      const updatedTestimonials = testimonialsData.map((t) =>
        t.id === editingId ? { ...t, testimonial: newValue } : t
      );
      setTestimonialsData(updatedTestimonials);
      setEditingId(null);
    } else if (editingField === "name") {
      const updatedTestimonials = testimonialsData.map((t) =>
        t.id === editingId ? { ...t, name: newValue } : t
      );
      setTestimonialsData(updatedTestimonials);
      setEditingId(null);
    } else if (editingField === "role") {
      const updatedTestimonials = testimonialsData.map((t) =>
        t.id === editingId ? { ...t, role: newValue } : t
      );
      setTestimonialsData(updatedTestimonials);
      setEditingId(null);
    }
    setIsModalOpen(false);
  }

  function deleteTestimonial(id: number) {
    const updatedTestimonials = testimonialsData.filter((t) => t.id !== id);
    setTestimonialsData(updatedTestimonials);
  }

  function addTestimonial() {
    const newTestimonial = {
      id: Date.now(),
      name: "New Customer",
      role: "Customer",
      image:
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/453f6d7255994d52a9db01789c8414dd.jpg",
      testimonial: "This is a new testimonial. Click the edit icon to modify.",
    };
    setTestimonialsData((prev) => [...prev, newTestimonial]);
  }

  // useEffect(() => {
  //   if (!homepageDataFetched || !Testimonials) return;
  
  //   const data = { ...fallbackData, ...Testimonials };
  
  //   setLayout(data.layout);
  //   setHeadline(data.headline);
  //   setTestimonialsData(data.testimonialsData || []);
  //   setButtons(data.buttons ?? []);
  // }, [Testimonials]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "testimonials", {
  //     headline,
  //     layout,
  //     testimonialsData,
  //     buttons,
  //   });
  // }, [headline, layout, testimonialsData, buttons]);

  const isUpdatingRef = useRef(false);

  // ✅ DB → Local state
  useEffect(() => {
    if (!homepageDataFetched || !Testimonials) return;

    // prevent re-triggering after updateSection
    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = { ...fallbackData, ...Testimonials };

    setLayout(data.layout);
    setHeadline(data.headline);
    setTestimonialsData(data.testimonialsData || []);
    setButtons(data.buttons ?? []);
  }, [Testimonials, homepageDataFetched]);

  // ✅ Local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      headline,
      testimonialsData,
      buttons,
    };

    // only update if data is actually different
    if (!isEqual(Testimonials, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "testimonials", newData);
    }
  }, [layout, headline, testimonialsData, buttons, homepageDataFetched]);

  return (
    <div className="relative container mx-auto my-10 px-4">
      
      <div className="relative container mx-auto pb-5 pt-15">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Testimonials</p>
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
                onClick: () => openModalButton("testimonials"),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
                onClick: () => console.log("This button is for Ai"),
              },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("testimonials", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("testimonials", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("testimonials"),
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
        </div>

        {layout == 1 && (
          <div className={`${availableFonts[secondary].className} px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4`}>
            {testimonialsData.map((t, idx) => (
              <div key={t.id} className="px-2 pb-2">
                <div
                  className="relative pl-3 sm:pl-5 lg:pl-10 border-l-4 border-orange-400 flex h-full p-3 rounded-2xl"
                  style={{
                    backgroundColor: theme["--card"],
                    color: theme["--card-text"],
                  }}
                >
                  <div className="flex items-start gap-4">
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={100}
                      height={100}
                      loading="lazy"
                      className="rounded-full object-cover flex-shrink-0 w-20 h-20 sm:w-28 sm:h-28 cursor-pointer"
                      onClick={() => imageClicked(idx)}
                    />
                    <div className="">
                      <div className="relative group">
                        <p
                          className="testimonial-content italic mb-2 border border-transparent hover:border-dashed hover:border-gray-400"
                          onClick={() => handleEditClick("testimonial", t.id)}
                          dangerouslySetInnerHTML={{ __html: t.testimonial }}
                        />
                        <SquarePen
                          size={20}
                          className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("testimonial", t.id)}
                        />
                      </div>
                      <div className="relative group">
                        <p
                          className="font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                          onClick={() => handleEditClick("name", t.id)}
                          dangerouslySetInnerHTML={{ __html: t.name }}
                        />
                        <SquarePen
                          size={20}
                          className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("name", t.id)}
                        />
                      </div>
                      <div className="relative group">
                        <span
                          className="text-sm border border-transparent hover:border-dashed hover:border-gray-400 inline-block"
                          onClick={() => handleEditClick("role", t.id)}
                          dangerouslySetInnerHTML={{ __html: t.role }}
                        />
                        <SquarePen
                          size={20}
                          className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("role", t.id)}
                        />
                      </div>
                      <button
                        onClick={() => deleteTestimonial(t.id)}
                        className="cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {layout == 2 && (
          <div className={`${availableFonts[secondary].className} px-5`}>
            <Slider {...settings} className="w-slide">
              {testimonialsData.map((t, idx) => (
                <div key={t.id} className="px-2 pb-2">
                  <div
                    className=" p-4 flex flex-col items-center text-center gap-2"
                    style={{
                      backgroundColor: theme["--card"],
                      color: theme["--card-text"],
                    }}
                  >
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={80}
                      height={80}
                      loading="lazy"
                      className="rounded-full border-4 border-orange-200 object-cover w-28 h-28"
                      onClick={() => imageClicked(idx)}
                    />
                    <div className="relative group">
                      <p
                        className="testimonial-content italic max-w-2xl border border-transparent hover:border-dashed hover:border-gray-400"
                        onClick={() => handleEditClick("testimonial", t.id)}
                        dangerouslySetInnerHTML={{ __html: t.testimonial }}
                      />
                      <SquarePen
                        size={20}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("headline")}
                      />
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="relative group">
                        <small
                          className="font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                          onClick={() => handleEditClick("name", t.id)}
                          dangerouslySetInnerHTML={{ __html: t.name }}
                        />
                        <SquarePen
                          size={20}
                          className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("headline")}
                        />
                      </div>
                      <div className="relative group">
                        <span
                          className="text-sm border border-transparent hover:border-dashed hover:border-gray-400"
                          onClick={() => handleEditClick("role", t.id)}
                          dangerouslySetInnerHTML={{ __html: t.role }}
                        />
                        <SquarePen
                          size={20}
                          className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("headline")}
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
          <div className={`${availableFonts[secondary].className} px-5`}>
            <div className="px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
              {testimonialsData.map((t) => (
                <div key={t.id} className="px-2 pb-2 w-full">
                  <div
                    className="shadow-md rounded-lg p-4 flex flex-col items-start hover:shadow-lg transition gap-5 h-full"
                    style={{
                      backgroundColor: theme["--card"],
                      color: theme["--card-text"],
                    }}
                  >
                    <div className="relative group">
                      <p
                        className="border border-transparent hover:border-dashed hover:border-gray-400 inline-block"
                        onClick={() => handleEditClick("testimonial", t.id)}
                        dangerouslySetInnerHTML={{ __html: t.testimonial }}
                      />
                      <SquarePen
                        size={20}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("headline")}
                      />
                    </div>
                    <div className="flex flex-col items-start gap-1">
                      <div className="relative group">
                        <small
                          className="font-semibold border border-transparent hover:border-dashed hover:border-gray-400 inline-block"
                          onClick={() => handleEditClick("name", t.id)}
                          dangerouslySetInnerHTML={{ __html: t.name }}
                        />
                        <SquarePen
                          size={20}
                          className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("headline")}
                        />
                      </div>
                      <div className="relative group">
                        <span
                          className="text-sm border border-transparent hover:border-dashed hover:border-gray-400 inline-block"
                          onClick={() => handleEditClick("role", t.id)}
                          dangerouslySetInnerHTML={{ __html: t.role }}
                        />
                        <SquarePen
                          size={20}
                          className="absolute -top-5 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                          onClick={() => handleEditClick("headline")}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5">
          <button onClick={() => addTestimonial()}>
            <AddItemButton />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
          {buttons.map((button) => (
            <div key={button.id} className={`${availableFonts[secondary].className} relative`}>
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
            : editingField === "image"
            ? ""
            : editingField === "testimonial"
            ? testimonial
            : editingField === "name"
            ? name
            : editingField === "role"
            ? role
            : ""
        }
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(url) => {
          if (selectedComp !== null) {
            const updatedTestimonials = testimonialsData.map((t, idx) =>
              idx === selectedComp ? { ...t, image: url } : t
            );
            setTestimonialsData(updatedTestimonials);
          }
        }}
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
