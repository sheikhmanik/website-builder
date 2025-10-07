"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function HavenPage() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-10">
      
      <nav className="w-full bg-white">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <Image
            alt="Haven Logo"
            width={500}
            height={500}
            src="/images/haven-logo.png"
            className="w-28"
          />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 text-[#2A514E]">
            <button className="text-lg font-medium hover:text-[#1b3634]">Home</button>
            <button className="text-lg font-medium hover:text-[#1b3634]">Order Online</button>
            <button className="text-lg font-medium hover:text-[#1b3634]">Table Reservation</button>
            <button className="text-lg font-medium hover:text-[#1b3634]">About Us</button>
            <button className="text-lg font-medium hover:text-[#1b3634]">Location</button>
          </div>

          {/* Hamburger Icon (Mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#2A514E] focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden flex flex-col items-center gap-4 pb-4 text-[#2A514E] animate-slideDown">
            <button className="text-lg font-medium">Home</button>
            <button className="text-lg font-medium">Order Online</button>
            <button className="text-lg font-medium">Table Reservation</button>
            <button className="text-lg font-medium">About Us</button>
            <button className="text-lg font-medium">Location</button>
          </div>
        )}
      </nav>

      <div className="relative w-full h-auto overflow-hidden bg-[#FFF9D6]">
        <Image alt="" width={1000} height={500} src="/images/paper.png" className="absolute w-full h-full" />
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between py-10">
          <div className="flex flex-col w-full sm:w-1/2 p-8 gap-5 z-10">
            <p className="text-2xl sm:text-3xl md:text-4xl font-bold">Malai Broccoli</p>
            <p className="text-lg sm:text-xl md:text-2xl">Indulge in this creamy, smoky delight fresh broccoli florets marinated in rich malai, cheese,  and aromatic spices, then char-grilled to perfection. A crowd-favorite vegetarian starter, it melts in your mouth  with every bite, blending comfort, flavor, and finesse.</p>
          </div>
          <div className="w-full sm:w-1/2 flex items-center justify-center">
            <Image alt="" width={500} height={500} src="/images/malai-broccoli.png" className="w-3/4 z-10"/>
          </div>
        </div>
      </div>

      <div className="px-5 pt-10">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between bg-[#FFF9D6]">
          <div className="relative w-full md:w-1/2 py-5 md:py-0 md:h-[350px] lg:h-[400px] overflow-hidden shadow-md">
            <Image
              alt="Paper Background"
              width={1000}
              height={500}
              src="/images/paper.png"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 flex flex-col justify-center h-full p-5 sm:p-8">
              {[
                ["Category:", "Main Course"],
                ["Cuisine:", "Hyderabadi, Indian"],
                ["Spice Level:", "Medium"],
                ["Preparation Time:", "30 minutes"],
                ["Price:", "₹470"],
                ["Availability:", "Dine-in, Takeaway, Delivery"],
              ].map(([label, value], index) => (
                <div key={index} className="flex flex-wrap items-center gap-2 sm:gap-4 mb-1">
                  <p className="text-base sm:text-lg md:text-xl font-bold text-gray-800">{label}</p>
                  <p className="text-sm sm:text-base md:text-lg font-medium text-gray-700">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative w-full md:w-1/2 h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden shadow-md">
            <Image
              alt="Broccoli Cuisine"
              width={1000}
              height={500}
              src="/images/broccoli-cuisine.png"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto flex flex-col items-center justify-center gap-3 px-5 pt-10">
        <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2A514E]">Top Rated Dish in Chennai</p>
        <p className="text-lg sm:text-xl md:text-2xl">Rated 4.8/5 based on 256 reviews</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-5 gap-8">
          {[
            {
              name: "Michael Kors",
              img: "/images/reviewer1.png",
              text: "Food quality is excellent, portion sizes are generous. Seating is more spacious.",
            },
            {
              name: "Ashley Brook",
              img: "/images/reviewer2.png",
              text: "Authentic flavors and perfect spice balance. The ambience is cozy and family-friendly.",
            },
            {
              name: "Jennifer Rose",
              img: "/images/reviewer3.png",
              text: "A true taste of Continental. The Malai Broccoli is perfectly cooked and flavorful.",
            }
          ].map((review, i) => (
            <div
              key={i}
              className="relative flex flex-col items-center justify-center text-white bg-[#2A514E] p-8 pt-20 pb-10 w-full gap-5  shadow-md mt-16"
            >
              <div className="absolute -top-16 md:-top-18 flex justify-center w-full">
                <Image
                  alt=""
                  width={700}
                  height={700}
                  src={review.img}
                  className="w-32 md:w-36 rounded-full border-4 border-white shadow-md"
                />
              </div>
              <p className="text-sm sm:text-lg md:text-xl text-center">{review.text}</p>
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
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold">{review.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-10 pt-10">
        <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-center">Malai Broccoli served at Haven in Anna Nagar</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          <div className="relative w-full h-[400px]">
            <Image alt="" width={500} height={500} src="/images/gallery-1.png" className="w-full h-full object-cover" />
          </div>
          <div className="relative w-full h-[400px]">
            <Image alt="" width={500} height={500} src="/images/gallery-2.png" className="w-full h-full object-cover" />
          </div>
          <div className="relative w-full h-[400px]">
            <Image alt="" width={500} height={500} src="/images/gallery-3.png" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

    </div>
  )
}