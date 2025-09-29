"use client";

import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useWebsiteData } from "../store/WebsiteDataContext";

interface Blog {
  title: string;
  excerpt: string;
  image: string;
}

export default function Blogs() {

  const { data, loading } = useWebsiteData();

  if (loading) return <p>Loading...</p>;
  if (!data) return <p>No data available</p>;

  const blogSection = data.find((s: any) => s.sectionName === "blog");
  const blogsData = blogSection?.data?.blogsSection;

  if (!blogsData) return null;

  const {
    layout,
    header,
    subHeader,
    blogs = [],
  } = blogsData;

  return (
    <div className="pb-20 bg-[var(--background)] text-[var(--text)] ">
    <div className="relative container mx-auto px-5">

      {/* Header & Sub Header */}
      <div className="pt-15 flex flex-col items-center justify-center">
        <div className="relative group">
          <p
            className="text-xl sm:text-2xl mb-2 md:mb-4 text-center lg:text-start"
            dangerouslySetInnerHTML={{ __html: header }}
          />
        </div>
        <div className="relative group">
          <p
            className="text-3xl sm:text-4xl mb-2 md:mb-4 text-center lg:text-start"
            dangerouslySetInnerHTML={{ __html: subHeader }}
          />
        </div>
      </div>

      {/* Blog Layouts */}

        {layout === 1 && (
        <div className="space-y-8 mt-10">
            {blogs.map((blog, idx) => (
            <div
                key={idx}
                className="flex flex-col md:flex-row bg-[var(--card)] text-[var(--text)] rounded-2xl shadow-lg overflow-hidden transition hover:scale-[1.02]"
            >
                {/* Blog Image */}
                <div className="relative w-full md:w-1/3 h-56 group">
                <Image src={blog.image} alt={blog.title} fill className="object-cover md:rounded-l-xl" />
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
                      className="text-sm leading-relaxed"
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
                className="flex flex-col items-center text-center bg-[var(--card)] text-[var(--card-text)] rounded-xl shadow-lg overflow-hidden transition hover:shadow-xl hover:-translate-y-1"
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
                      className="text-sm"
                      dangerouslySetInnerHTML={{ __html: blog.excerpt }}
                    />
                </div>
                </div>
            </div>
            ))}
        </div>
        )}
    </div>
    </div>
  );
}
