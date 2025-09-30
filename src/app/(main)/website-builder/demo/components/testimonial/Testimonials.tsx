"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";
import testimonials from "./data/testimonial.json";
import Slider from "react-slick";
import { useEffect, useState } from "react";
import AddItemButton from "../ui/AddItemButton";
import EditModal from "../ui/EditModal";
import { RotateCw, Trash2 } from "lucide-react";
import { usePageContent } from "../store/PageContent";
import ImageBoard from "../ui/ImageBoard";
import { useTheme } from "../theme/ThemeContext";
import axios from "axios";

export default function Testimonials() {
    
    const { theme } = useTheme();

    const [layout, setLayout] = useState<number>(1);

    const [testimonialsData, setTestimonialsData] = useState(testimonials);

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 4) + 1);
    }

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
    
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
    function handleEditImage(id: number) {
        setEditingId(id);
        setIsImageModalOpen(true);
    }
    function addItem() {
        const newId =
            testimonialsData.length > 0
                ? Math.max(...testimonialsData.map((t) => t.id)) + 1
                : 1;
      
        const newTestimonial = {
            id: newId,
            image: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/e4f77db143e643d08ae983f2874dabe4.jpg",
            testimonial: "This is a sample testimonial. Edit me!",
            name: "New User",
            role: "Customer",
        };
      
        setTestimonialsData([...testimonialsData, newTestimonial]);
    }
    function deleteItem(id: number) {
        const filtered = testimonialsData.filter(r => r.id !== id);
        setTestimonialsData(filtered);
    }

    function handleEditClick(field: EditingField, id?: number) {
        if (id !== undefined) {
            const testimonials = testimonialsData.find(t => t.id === id);
            if (testimonials) {
                setTestimonial(testimonials.testimonial);
                setName(testimonials.name);
                setRole(testimonials.role);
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

    const [dataFetched, setDataFetched] = useState(false);

    async function fetchTestimonialData() {
        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/get",
                {},
                {
                headers: {
                    "Content-Type": "application/json",
                },
                }
            );
        
            const testimonial = res.data.find(
                (section: any) => section.sectionName === "testimonial"
            );
        
            const testimonials = testimonial?.data?.testimonialsSection;
        
            if (testimonials) {
                setLayout(testimonials.layout);
                setHeadline(testimonials.headline);
                setTestimonialsData(testimonials.testimonialsData);
            }
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error fetching data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                )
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
        updateSection("testimonial", "testimonialsSection", {
            layout,
            headline,
            testimonialsData,
        });
    }, [layout, headline, testimonialsData]);

    return (
        <div
            className="relative container mx-auto my-10 px-4"
            style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
        >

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
                                <div className="p-5 flex flex-col items-center text-center gap-2 rounded-2xl"
                                    style={{
                                        background: theme["--card"],
                                        color: theme["--card-text"],
                                    }}
                                >
                                    <label
                                        className="cursor-pointer"
                                        onClick={() => handleEditImage(t.id)}
                                    >
                                        <Image
                                            src={t.image}
                                            alt={t.name}
                                            width={80}
                                            height={80}
                                            className="rounded-full border-4 border-orange-200 object-cover w-28 h-28"
                                        />
                                    </label>
                                    <p
                                        className="testimonial-content italic max-w-2xl border border-transparent hover:border-dashed hover:border-gray-400"
                                        onClick={() => handleEditClick("testimonial", t.id)}
                                        dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                    />
                                    <div className="flex flex-col items-center">
                                        <small
                                            className="font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("name", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.name }}
                                        />
                                        <span
                                            className="text-sm border border-transparent hover:border-dashed hover:border-gray-400 inline-block"
                                            onClick={() => handleEditClick("role", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.role }}
                                        />
                                    </div>
                                    <div
                                        className="cursor-pointer pt-2"
                                        onClick={() => deleteItem(t.id)}
                                    >
                                        <Trash2 size={16} />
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
                            <div key={t.id} className="w-full">
                                <div className="shadow-md rounded-lg p-4 flex flex-col items-start hover:shadow-lg transition gap-5 h-full"
                                    style={{
                                        background: theme["--card"],
                                        color: theme["--card-text"],
                                    }}
                                >
                                    <p
                                        className="border border-transparent hover:border-dashed hover:border-gray-400"
                                        onClick={() => handleEditClick("testimonial", t.id)}
                                        dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                    />
                                    <div className="flex flex-col items-start gap-1">
                                        <small
                                            className="font-bold border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("name", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.name }}
                                        />
                                        <span
                                            className="text-sm border border-transparent hover:border-dashed hover:border-gray-400 inline-block"
                                            onClick={() => handleEditClick("role", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.role }}
                                        />
                                    </div>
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
            
            { layout == 3 && (
                <div className="px-5">
                    <Slider className="w-slide">
                        {testimonialsData.map((t, i) => (
                            <div key={t.id} className="px-2 pb-2" style={{color: theme["--card-text"]}}>
                                <div className="relative pl-3 sm:pl-5 lg:pl-10 border-l-4 border-orange-400 flex">
                                    <div className="flex items-start gap-4">
                                        <Image
                                            src={t.image}
                                            alt={t.name}
                                            width={100}
                                            height={100}
                                            className="rounded-full object-cover flex-shrink-0 w-20 h-20 sm:w-28 sm:h-28 cursor-pointer"
                                            onClick={() => handleEditImage(t.id)}
                                        />
                                        <div>
                                            <p
                                                className="testimonial-content italic mb-2 border border-transparent hover:border-dashed hover:border-gray-400"
                                                onClick={() => handleEditClick("testimonial", t.id)}
                                                dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                            />
                                            <p
                                                className="font-semibold border border-transparent hover:border-dashed hover:border-gray-400"
                                                onClick={() => handleEditClick("name", t.id)}
                                                dangerouslySetInnerHTML={{ __html: t.name }}
                                            />
                                            <span
                                                className="text-sm border border-transparent hover:border-dashed hover:border-gray-400 inline-block"
                                                onClick={() => handleEditClick("role", t.id)}
                                                dangerouslySetInnerHTML={{ __html: t.role }}
                                            />
                                            <div
                                                className="cursor-pointer pt-2"
                                                onClick={() => deleteItem(t.id)}
                                            >
                                                <Trash2 size={16} />
                                            </div>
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
                            <div className="relative pl-3 sm:pl-5 lg:pl-10 border-l-4 border-orange-400 flex h-full p-5"
                                style={{
                                    background: theme["--card"],
                                    color: theme["--card-text"],
                                }}
                            >
                                <div className="flex items-start gap-4">
                                    <Image
                                        src={t.image}
                                        alt={t.name}
                                        width={100}
                                        height={100}
                                        className="rounded-full object-cover flex-shrink-0 w-20 h-20 sm:w-28 sm:h-28 cursor-pointer"
                                        onClick={() => handleEditImage(t.id)}
                                    />
                                    <div>
                                        <p
                                            className="testimonial-content italic mb-2 border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("testimonial", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.testimonial }}
                                        />
                                        <p
                                            className="font-bold border border-transparent hover:border-dashed hover:border-gray-400"
                                            onClick={() => handleEditClick("name", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.name }}
                                        />
                                        <span
                                            className="text-sm border border-transparent hover:border-dashed hover:border-gray-400 inline-block"
                                            onClick={() => handleEditClick("role", t.id)}
                                            dangerouslySetInnerHTML={{ __html: t.role }}
                                        />
                                        <div
                                            className="cursor-pointer pt-2"
                                            onClick={() => deleteItem(t.id)}
                                        >
                                            <Trash2 size={16} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="flex flex-col items-center justify-center mt-10 gap-2">
                <button onClick={addItem}>
                    <AddItemButton/>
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
                onSelectImage={(imgUrl: string) => {
                    if (editingId !== null) {
                    const updatedTestimonials = testimonialsData.map((t) =>
                        t.id === editingId ? { ...t, image: imgUrl } : t
                    );
                    setTestimonialsData(updatedTestimonials);
                    setEditingId(null);
                    }
                    setIsImageModalOpen(false);
                }}
            />

        </div>
    )
}