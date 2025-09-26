import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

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

export default function Blogs() {

  const [layout, setLayout] = useState<number>();
  const [header, setHeader] = useState("");
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [buttons, setButtons] = useState<CustomButton[]>([])

  async function fetchMiniBlogsData() {
    try {
        const res = await axios.post(
            "https://api.fuvii.com/website/content/get",
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );

        const homepage = res.data.find(
          (section: any) => section.sectionName === "homepage"
        )
        const miniBlogsData = homepage.data.blogs;

        if (miniBlogsData) {
            setLayout(miniBlogsData.layout);
            setHeader(miniBlogsData.header);
            setBlogs(miniBlogsData.blogs);     
            setButtons(miniBlogsData.buttons);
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
}

useEffect(() => {
  fetchMiniBlogsData();
}, []);

  return (
    <div className="relative container mx-auto px-5">
      
      {/* Header */}

      <div className="mt-15 flex items-center justify-center">
        <div className="relative group">
          <p
            className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
            dangerouslySetInnerHTML={{ __html: header }}
          />
        </div>
      </div>


      {/* Blogs Layout */}

      {layout === 1 && (
        <div className="space-y-8 mt-10">
          {blogs.map((blog, idx) => (
            <div
              key={idx}
              className="flex flex-col md:flex-row bg-[var(--card)] text-[var(--card-text)] rounded-2xl shadow-lg overflow-hidden transition hover:scale-[1.02]"
            >
              {/* Blog Image */}
              <div className="relative w-full md:w-1/3 h-56 group">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover md:rounded-l-xl"
                />
              </div>

              {/* Blog Content */}
              <div className="p-6 flex-1 flex flex-col justify-center">
                <div className="relative group inline-block">
                  <h3
                    className="text-xl font-semibold mb-3"
                    dangerouslySetInnerHTML={{ __html: blog.title }}
                  />
                </div>

                <div className="relative group inline-block mt-2">
                  <p
                    className="text-sm text-[var(--text-muted)] leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                    dangerouslySetInnerHTML={{ __html: blog.excerpt }}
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
            >
              {/* Blog Image */}
              <div className="relative w-full h-48 group">
                <Image src={blog.image} alt={blog.title} fill className="object-cover" />
              </div>

              {/* Blog Content */}
              <div className="p-5 flex flex-col items-center">
                <div className="relative group inline-block">
                  <h3
                    className="text-lg font-bold mb-2"
                    dangerouslySetInnerHTML={{ __html: blog.title }}
                  />
                </div>

                <div className="relative group inline-block">
                  <p
                    className="text-sm text-[var(--text-muted)]"
                    dangerouslySetInnerHTML={{ __html: blog.excerpt }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
          {buttons.map((button) => (
              <div key={button.id} className="relative">
                  <a
                      style={{ backgroundColor: button.bgColor, color: button.textColor }}
                      className="px-4 py-2 rounded-md text-white font-medium shadow hover:opacity-90 transition cursor-pointer"
                      href={button.url.startsWith("http://") || button.url.startsWith("https://") ? button.url : `https://${button.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                  >
                      {button.text}
                  </a>
              </div>
          ))}
      </div>

    </div>
  );
}
