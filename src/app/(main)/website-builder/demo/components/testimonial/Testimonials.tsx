"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";
import testimonials from "./data/testimonial.json";
import Slider from "react-slick";
import { useEffect, useState } from "react";
import AddItemButton from "../ui/AddItemButton";
import AddDashedButton from "../ui/CustomButton";
import EditModal from "../ui/EditModal";
import { RotateCw } from "lucide-react";
import { usePageContent } from "../store/PageContent";

export default function Testimonials() {
    
    const [layout, setLayout] = useState<number>(1);

    const [testimonialsData, setTestimonialsData] = useState(testimonials);

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 4) + 1);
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

    type EditingField = "headline" | "image" | "testimonial" | "name" | "role" | null;

    const [headline, setHeadline] = useState("What Our Customers Say");
    const [testimonial, setTestimonial] = useState("");
    const [name, setName] = useState("");
    const [role, setRole] = useState("");

    const [editingField, setEditingField] = useState<EditingField>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    function handleEditClick(field: EditingField, id?: number) {
        if (id !== undefined) {
            const testimonialData = testimonials.find(t => t.id === id);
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
            const updatedTestimonials = testimonialsData.map(t => 
                t.id === editingId ? { ...t, testimonial: newValue } : t
            );
            setTestimonialsData(updatedTestimonials);
            setEditingId(null);
        } else if (editingField === "name") {
            const updatedTestimonials = testimonialsData.map(t => 
                t.id === editingId ? { ...t, name: newValue } : t
            );
            setTestimonialsData(updatedTestimonials);
            setEditingId(null);
        } else if (editingField === "role") {
            const updatedTestimonials = testimonialsData.map(t => 
                t.id === editingId ? { ...t, role: newValue } : t
            );
            setTestimonialsData(updatedTestimonials);
            setEditingId(null);
        }
        setIsModalOpen(false);
    }

    const { updateSection } = usePageContent();

    useEffect(() => {
        updateSection("testimonial", "testimonialsSection", {
          layout,
          headline,
          testimonialsData,
          slidesToShow,
          slidesToScroll,
        });
    }, [layout, headline, testimonialsData, slidesToShow, slidesToScroll]);

    return (
        <div className="relative container mx-auto my-10 px-4">

            <div className="absolute right-4 z-30">
                <button
                    onClick={regenerate}
                    className="bg-orange-500 text-white text-[.8rem] sm:text-[.9rem] px-2 py-1 sm:px-4 sm:py-2 rounded shadow-lg hover:bg-orange-600 transition cursor-pointer"
                >
                    <RotateCw size={16} />
                </button>
            </div>
            
            <div className="flex items-center justify-center">
                <p
                    className="text-3xl font-bold text-center mb-8 border border-transparent hover:border-dashed hover:border-gray-400 p-1"
                    onClick={() => handleEditClick("headline")}
                    dangerouslySetInnerHTML={{ __html: headline }}
                />
            </div>

            { layout == 1 && (
                <div className="px-5 ">
                    <Slider {...settings} className="w-slide">
                        {testimonialsData.map((t) => (
                            <div key={t.id} className="px-2 pb-2">
                                <div className=" p-4 flex flex-col items-center text-center gap-2">
                                    <label className="cursor-pointer">
                                        <Image
                                            src={t.image}
                                            alt={t.name}
                                            width={80}
                                            height={80}
                                            className="rounded-full border-4 border-orange-200 object-cover w-28 h-28"
                                        />
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];
                                                if (file) {
                                                    const reader = new FileReader();
                                                    reader.onloadend = () => {
                                                        setTestimonialsData(prev =>
                                                            prev.map(item =>
                                                                item.id === t.id ? { ...item, image: reader.result } : item
                                                            )
                                                        );
                                                    };
                                                    reader.readAsDataURL(file);
                                                }
                                            }}
                                        />
                                    </label>
                                    <p
                                        className="testimonial-content text-gray-700 italic max-w-2xl border border-transparent hover:border-dashed hover:border-gray-400"
                                        onClick={() => handleEditClick("testimonial", t.id)}
                                        dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                    />
                                    <div className="flex flex-col items-center">
                                        <small
                                            className="text-gray-900 font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("name", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.name }}
                                        />
                                        <span
                                            className="text-sm text-gray-500 border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("role", t.id)}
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
                        {testimonialsData.map((t) => (
                            <div key={t.id} className="px-2 pb-2 w-full">
                                <div className="bg-gray-100 shadow-md rounded-lg p-4 flex flex-col items-start hover:shadow-lg transition gap-5 h-full">
                                    <p
                                        className="text-gray-700 border border-transparent hover:border-dashed hover:border-gray-400"
                                        onClick={() => handleEditClick("testimonial", t.id)}
                                        dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                    />
                                    <div className="flex flex-col items-start gap-1">
                                        <small
                                            className="text-gray-900 font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("name", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.name }}
                                        />
                                        <span
                                            className="text-sm text-gray-500 border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("role", t.id)}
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
                        {testimonialsData.map((t, i) => (
                            <div key={t.id} className="px-2 pb-2">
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
                                                className="testimonial-content text-gray-400 italic mb-2 border border-transparent hover:border-dashed hover:border-gray-400"
                                                onClick={() => handleEditClick("testimonial", t.id)}
                                                dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                            />
                                            <p
                                                className="font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                                                onClick={() => handleEditClick("name", t.id)}
                                                dangerouslySetInnerHTML={{ __html: t.name }}
                                            />
                                            <span
                                                className="text-sm text-gray-300 border border-transparent hover:border-dashed hover:border-gray-400"
                                                onClick={() => handleEditClick("role", t.id)}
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
                    {testimonialsData.map((t) => (
                        <div key={t.id} className="px-2 pb-2">
                            <div className="relative pl-3 sm:pl-5 lg:pl-10 border-l-4 border-orange-400 flex h-full">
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
                                            className="testimonial-content text-gray-400 italic mb-2 border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("testimonial", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                        />
                                        <p
                                            className="font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("name", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.name }}
                                        />
                                        <span
                                            className="text-sm text-gray-300 border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("role", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.role }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="flex flex-col items-center justify-center mt-10 gap-2">
                <AddItemButton/>
                <AddDashedButton/>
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

        </div>
    )
}