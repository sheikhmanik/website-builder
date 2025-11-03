"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import EditModal from "../../ui/EditModal";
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
import Image from "next/image";
import { useTheme } from "../../theme/ThemeContext";
import { SectionProps } from "../Homepage";
import AddItemButton from "../../ui/AddItemButton";
import ImageBoard from "../../ui/ImageBoard";
import CustomButton from "../../ui/CustomButton";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";
import AddDashedButton from "../../ui/AddDashedButton";

interface Blog {
  title: string;
  excerpt: string;
  image: string;
}

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
};

export default function Blogs({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const fallbackBlogsData = {
    layout: 1,
    header: "Latest Blogs",
    blogs: [
      {
        title: "How to Enjoy Fine Dining",
        excerpt:
          "Discover the art of fine dining and elevate your culinary experiences with our expert tips and insights.",
        image:
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/effe68a16a1b4daf85c39b5f592e9ab4.jpg",
      },
      {
        title: "Catering Trends 2025",
        excerpt:
          "Explore the latest catering trends and how they’re reshaping events and celebrations worldwide.",
        image:
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9153542ab3684476a4ce0899eb9a6b45.jpg",
      },
      {
        title: "The Future of Customer Care",
        excerpt:
          "A look at how businesses are evolving customer care for a more personalized and human touch.",
        image:
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/269cbaae5b71447087294d6f3df9d600.jpg",
      },
    ],
    buttons: [] as CustomButton[],
  };

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, homepageData, updateSection } = usePageContent();

  const [layout, setLayout] = useState<number>(1);
  const [header, setHeader] = useState("Latest Blogs");

  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedBlogIndex, setSelectedBlogIndex] = useState<number | null>(
    null
  );

  function imageClicked(id: number) {
    setIsImageModalOpen(true);
    setSelectedBlogIndex(id);
  }

  const [blogs, setBlogs] = useState<Blog[]>([
    {
      title: "How to Enjoy Fine Dining",
      excerpt:
        "Discover the art of fine dining and elevate your culinary experiences with our expert tips and insights.",
      image:
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/effe68a16a1b4daf85c39b5f592e9ab4.jpg",
    },
    {
      title: "Catering Trends 2025",
      excerpt:
        "Explore the latest catering trends and how they’re reshaping events and celebrations worldwide.",
      image:
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9153542ab3684476a4ce0899eb9a6b45.jpg",
    },
    {
      title: "The Future of Customer Care",
      excerpt:
        "A look at how businesses are evolving customer care for a more personalized and human touch.",
      image:
        "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/269cbaae5b71447087294d6f3df9d600.jpg",
    },
  ]);

  type EditingField = "header" | `blog${number}title` | `blog${number}excerpt`;

  const [editingField, setEditingField] = useState<EditingField | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

  // async function fetchHomepageBlogsData() {
  //   try {
  //     const slug = window.localStorage.getItem("website_slug");
  //     const res = await axios.post(
  //       "https://api.fuvii.com/website/draft/get",
  //       {
  //         slug,
  //       },
  //       {
  //         headers: { "Content-Type": "application/json" },
  //       }
  //     );

  //     const homepage = res.data.find(
  //       (section: any) => section.sectionName === "homepage"
  //     );
  //     const homepageBlogsData = homepage.data.blogs;

  //     if (homepageBlogsData) {
  //       setLayout(homepageBlogsData.layout);
  //       setHeader(homepageBlogsData.header);
  //       setBlogs(homepageBlogsData.blogs);
  //       setButtons(homepageBlogsData.buttons || []);
  //     }
  //   } catch (error: any) {
  //     if (error.response) {
  //       console.error(
  //         "Error fetching blogs data:",
  //         `Status: ${error.response.status}, Response:`,
  //         error.response.data
  //       );
  //     } else {
  //       console.error("Error fetching blogs data:", error.message);
  //     }
  //   }

  //   setDataFetched(true);
  // }

  // useEffect(() => {
  //   fetchHomepageBlogsData();
  // }, []);

  function handleAddButton() {
    const id = Date.now();
    setEditingButtonId(id);
    setIsButtonModification(true);
    const newButton: CustomButton = {
      id,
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

  function handleEditClick(field: EditingField) {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (!editingField) return;

    if (editingField === "header") {
      setHeader(newValue);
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

  function addBlog() {
    setBlogs((prev) => [
      ...prev,
      {
        title: "New Blog Title",
        excerpt: "New blog excerpt goes here.",
        image:
          "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/96d5e0f103494388b8f317451d5b99ef.jpg",
      },
    ]);
  }

  function deleteBlog(index: number) {
    if (blogs.length > 1) {
      setBlogs(blogs.filter((_, i) => i !== index));
    }
  }

  useEffect(() => {
    if (!homepageDataFetched || !homepageData) return;
  
    const blogsData = homepageData?.data?.blogs;
  
    const data = { ...fallbackBlogsData, ...blogsData };
  
    setLayout(data.layout);
    setHeader(data.header);
    setBlogs(data.blogs);
    setButtons(data.buttons ?? []);
  }, [homepageDataFetched, homepageData]);

  useEffect(() => {
    if (!homepageDataFetched) return;
    updateSection("homepage", "blogs", {
      layout,
      header,
      blogs,
      buttons,
    });
  }, [layout, header, blogs, buttons]);

  return (
    <div
      className="relative container mx-auto px-5 mt-15"
      style={{ color: theme["--text"] }}
    >
      
      {/* Action buttons */}
      <div className="relative container mx-auto pb-5 pt-15">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Blogs</p>
          <div className="flex rounded z-30">
            {[
              {
                icon: <RotateCw size={15} />,
                tooltip: "Regenerate new design",
                onClick: regenerate,
              },
              // {
              //   icon: <Plus size={15} />,
              //   tooltip: "Add a new Section / Page",
              //   onClick: () => openModalButton("blogs"),
              // },
              // {
              //   icon: <WandSparkles size={15} />,
              //   tooltip: "Edit content with Ai",
              // },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("blogs", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("blogs", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("blogs"),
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

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full">
        <div className="flex items-center justify-center w-full">
          <div className="bg-fuviiblue text-white rounded-md flex items-center">
            <button
              className="flex items-center hover:bg-blue-700 hover:rounded-l-md md:px-4 py-2 gap-1 text-sm md:text-base"
              onClick={() => openModalButton("blogs")}
            >
              <Plus size={16} />
              <p>Add Section</p>
            </button>
            <button
              className="flex items-center hover:bg-blue-700 hover:rounded-r-md md:px-4 py-2 gap-1 text-sm md:text-base"
              // onClick={() => setShowEditWithAI(true)}
            >
              <WandSparkles size={16} />
              <p>Edit With Ai</p>
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="mt-15 flex items-center justify-center">
        <div className="relative group">
          <p
            className="text-3xl sm:text-4xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
            onClick={() => handleEditClick("header")}
            dangerouslySetInnerHTML={{ __html: header }}
          />
          <SquarePen
            size={24}
            className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
            onClick={() => handleEditClick("header")}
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
                  onClick={() => imageClicked(idx)}
                >
                  <div className="bg-orange-500 p-3 rounded-full shadow-lg">
                    <Upload size={28} className="text-white" />
                  </div>
                </div>
              </div>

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
                <div className={`${availableFonts[secondary].className} relative group inline-block mt-2`}>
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
                <div
                  className="cursor-pointer pt-1"
                  onClick={() => deleteBlog(idx)}
                >
                  <Trash2 size={16} />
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
                  onClick={() => imageClicked(idx)}
                >
                  <div className="bg-orange-500 p-3 rounded-full shadow-lg">
                    <Upload size={28} className="text-white" />
                  </div>
                </div>
              </div>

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

                <div className={`${availableFonts[secondary].className} relative group inline-block`}>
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
                <div
                  className="cursor-pointer pt-1"
                  onClick={() => deleteBlog(idx)}
                >
                  <Trash2 size={16} />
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

      <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
        {buttons.map((button) => (
          <div key={button.id} className={`${availableFonts[secondary].className} relative`}>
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

      <button
        className={`${buttons.length > 0 && "mt-5"}`}
        onClick={() => handleAddButton()}
      >
        <AddDashedButton/>
      </button>

      <EditButtonModal
        isOpen={isButtonModification}
        buttons={buttons}
        editingButtonId={editingButtonId}
        setButtons={setButtons}
        setIsOpen={setIsButtonModification}
        handleDeleteButton={handleDeleteButton}
      />

      {/* Edit Modal */}
      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={
          editingField === "header"
            ? header
            : editingField?.includes("title")
            ? blogs[parseInt(editingField.match(/blog(\d+)/)?.[1] || "1") - 1]
                ?.title
            : editingField?.includes("excerpt")
            ? blogs[parseInt(editingField.match(/blog(\d+)/)?.[1] || "1") - 1]
                ?.excerpt
            : ""
        }
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(img) => {
          if (selectedBlogIndex !== null) {
            setBlogs((prev) =>
              prev.map((b, i) =>
                i === selectedBlogIndex ? { ...b, image: img } : b
              )
            );
          }
          setIsImageModalOpen(false);
          setSelectedBlogIndex(null);
        }}
      />
    </div>
  );
}
