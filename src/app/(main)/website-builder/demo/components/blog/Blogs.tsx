"use client";

import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Plus,
  RotateCw,
  Save,
  SquarePen,
  Trash,
  Upload,
} from "lucide-react";
import Image from "next/image";
import { debounce } from "lodash";
import { useTheme } from "../../components/theme/ThemeContext";
import EditModal from "../..//components/ui/EditModal";
import AddItemButton from "../../components/ui/AddItemButton";
import { usePageContent } from "../store/PageContent";
import { Metadata } from "next";

interface Blog {
  title: string;
  excerpt: string;
  image: string;
}

export const blogsMetadata: Metadata = {
  title: "Blogs",
  description: "Learn more about our company and team.",
  keywords: "about, company, team",
};

export default function Blogs() {
  const { theme } = useTheme();
  const { updateSection } = usePageContent();

  const [layout, setLayout] = useState<number>(1);
  const [header, setHeader] = useState("Latest Blogs");
  const [subHeader, setSubHeader] = useState(
    "Stay updated with our latest news and articles"
  );

  const [blogs, setBlogs] = useState<Blog[]>([
    {
      title: "How to Enjoy Fine Dining",
      excerpt:
        "Discover the art of fine dining and elevate your culinary experiences with our expert tips and insights.",
      image:
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp", // gallery-3.webp
    },
    {
      title: "Catering Trends 2025",
      excerpt:
        "Explore the latest catering trends and how they’re reshaping events and celebrations worldwide.",
      image:
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cc175d0f92ff4315affd9018c70ca904.webp", // gallery-8.webp
    },
    {
      title: "The Future of Customer Care",
      excerpt:
        "A look at how businesses are evolving customer care for a more personalized and human touch.",
      image:
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/acc1d8c2f2184df4ba787fbfdc6a93c5.jpg", // gallery-6.jpg
    },
  ]);

  type EditingField =
    | "header"
    | "subHeader"
    | `blog${number}title`
    | `blog${number}excerpt`;

  const [editingField, setEditingField] = useState<EditingField | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleEditClick(field: EditingField) {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function addBlog() {
    setBlogs((prev) => [
      ...prev,
      {
        title: "New Blog Title",
        excerpt: "This is a new blog excerpt. Click to edit.",
        image: "/images/gallery-1.jpg",
      },
    ]);
  }

  function handleSave(newValue: string) {
    if (!editingField) return;

    if (editingField === "header") {
      setHeader(newValue);
    } else if (editingField === "subHeader") {
      setSubHeader(newValue);
    } else if (editingField.startsWith("blog")) {
      const match = editingField.match(/blog(\d+)(title|excerpt)/);
      if (match) {
        const index = parseInt(match[1]) - 1;
        const fieldType = match[2];
        setBlogs((prev) =>
          prev.map((blog, idx) =>
            idx === index ? { ...blog, [fieldType]: newValue } : blog
          )
        );
      }
    }
    setIsModalOpen(false);
  }

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 2) + 1);
  }

  const [dataFetched, setDataFetched] = useState(false);

  async function fetchBlogsData() {
    try {
      const res = await axios.post(
        "https://api.fuvii.com/website/content/get",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const blogs = res.data.find(
        (section: any) => section.sectionName === "blogs"
      );

      const blogData = blogs.data.blogData;

      if (blogData) {
        setLayout(blogData.layout);
        setHeader(blogData.header);
        setSubHeader(blogData.subHeader);
        setBlogs(blogData.blogs);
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
    fetchBlogsData();
  }, []);

  useEffect(() => {
    if(!dataFetched) return;
    updateSection("blogs", "blogData", {
      layout,
      header,
      subHeader,
      blogs,
    });
  }, [layout, header, subHeader, blogs]);

  return (
    <div
      className="pb-20"
      style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
    >
      <div className="relative container mx-auto pt-15 px-5">
        {/* Action buttons */}
        <div className="relative container mx-auto">
          <div className="absolute right-0 flex bg-orange-500 rounded z-30">
            {[
              {
                icon: <RotateCw size={15} />,
                tooltip: "Regenerate",
                onClick: regenerate,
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

        {/* Header & Sub Header */}
        <div className="mt-15 flex flex-col items-center justify-center">
          <div className="relative group">
            <p
              className="text-xl sm:text-2xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
              onClick={() => handleEditClick("header")}
              dangerouslySetInnerHTML={{ __html: header }}
            />
            <SquarePen
              size={24}
              className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
              onClick={() => handleEditClick("header")}
            />
          </div>
          <div className="relative group">
            <p
              className="text-3xl sm:text-4xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
              onClick={() => handleEditClick("subHeader")}
              dangerouslySetInnerHTML={{ __html: subHeader }}
            />
            <SquarePen
              size={24}
              className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
              onClick={() => handleEditClick("subHeader")}
            />
          </div>
        </div>

        {/* Blog Layouts */}

        {layout === 1 && (
          <div className="space-y-8 mt-10">
            {blogs.map((blog, idx) => (
              <div
                key={idx}
                className="flex flex-col md:flex-row bg-[var(--card)] rounded-2xl shadow-lg overflow-hidden transition hover:scale-[1.02]"
                style={{
                  backgroundColor: theme["--card"],
                  color: theme["--card-text"],
                }}
              >
                {/* Blog Image */}
                <div className="relative w-full md:w-1/3 h-56 group">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover md:rounded-l-xl"
                  />
                  <div
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer"
                    onClick={() =>
                      document.getElementById(`blogImg${idx}`)?.click()
                    }
                  >
                    <div className="bg-orange-500 p-3 rounded-full shadow-lg">
                      <Upload size={28} className="text-white" />
                    </div>
                  </div>
                </div>
                <input
                  id={`blogImg${idx}`}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setBlogs((prev) =>
                          prev.map((b, i) =>
                            i === idx
                              ? { ...b, image: reader.result as string }
                              : b
                          )
                        );
                        e.target.value = "";
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />

                {/* Blog Content */}
                <div className="p-6 flex-1 flex flex-col justify-center">
                  <div className="relative group inline-block">
                    <h3
                      className="text-xl font-semibold mb-3 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                      onClick={() =>
                        handleEditClick(`blog${idx + 1}title` as EditingField)
                      }
                      dangerouslySetInnerHTML={{ __html: blog.title }}
                    />
                    <SquarePen
                      size={20}
                      className="absolute -top-5 left-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={() =>
                        handleEditClick(`blog${idx + 1}title` as EditingField)
                      }
                    />
                  </div>

                  <div className="relative group inline-block mt-2">
                    <p
                      className="text-sm text-[var(--text-muted)] leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                      onClick={() =>
                        handleEditClick(`blog${idx + 1}excerpt` as EditingField)
                      }
                      dangerouslySetInnerHTML={{ __html: blog.excerpt }}
                    />
                    <SquarePen
                      size={20}
                      className="absolute -top-5 left-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={() =>
                        handleEditClick(`blog${idx + 1}excerpt` as EditingField)
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {layout === 2 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
            {blogs.map((blog, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center bg-[var(--card)] rounded-xl shadow-lg overflow-hidden transition hover:shadow-xl hover:-translate-y-1"
                style={{
                  backgroundColor: theme["--card"],
                  color: theme["--card-text"],
                }}
              >
                {/* Blog Image */}
                <div className="relative w-full h-48 group">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer"
                    onClick={() =>
                      document.getElementById(`blogImg${idx}`)?.click()
                    }
                  >
                    <div className="bg-orange-500 p-3 rounded-full shadow-lg">
                      <Upload size={28} className="text-white" />
                    </div>
                  </div>
                </div>
                <input
                  id={`blogImg${idx}`}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setBlogs((prev) =>
                          prev.map((b, i) =>
                            i === idx
                              ? { ...b, image: reader.result as string }
                              : b
                          )
                        );
                        e.target.value = "";
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />

                {/* Blog Content */}
                <div className="p-5 flex flex-col items-center">
                  <div className="relative group inline-block">
                    <h3
                      className="text-lg font-bold mb-2 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                      onClick={() =>
                        handleEditClick(`blog${idx + 1}title` as EditingField)
                      }
                      dangerouslySetInnerHTML={{ __html: blog.title }}
                    />
                    <SquarePen
                      size={20}
                      className="absolute -top-5 left-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={() =>
                        handleEditClick(`blog${idx + 1}title` as EditingField)
                      }
                    />
                  </div>

                  <div className="relative group inline-block">
                    <p
                      className="text-sm text-[var(--text-muted)] border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                      onClick={() =>
                        handleEditClick(`blog${idx + 1}excerpt` as EditingField)
                      }
                      dangerouslySetInnerHTML={{ __html: blog.excerpt }}
                    />
                    <SquarePen
                      size={20}
                      className="absolute -top-5 left-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={() =>
                        handleEditClick(`blog${idx + 1}excerpt` as EditingField)
                      }
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5">
          <button onClick={() => addBlog()}>
            <AddItemButton />
          </button>
        </div>

        {/* Edit Modal */}
        <EditModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          value={
            editingField === "header"
              ? header
              : editingField === "subHeader"
              ? subHeader
              : editingField?.includes("title")
              ? blogs[parseInt(editingField.match(/blog(\d+)/)?.[1] || "1") - 1]
                  ?.title
              : editingField?.includes("excerpt")
              ? blogs[parseInt(editingField.match(/blog(\d+)/)?.[1] || "1") - 1]
                  ?.excerpt
              : ""
          }
        />
      </div>
    </div>
  );
}
