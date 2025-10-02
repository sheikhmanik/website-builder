"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { getNames } from "country-list";
import Image from "next/image";
const countries = getNames();
import { Info } from "lucide-react";

export default function signupDesign() {

  // 1st DESIGN's JS
  const [isOnlineOrderingOpen, setIsOnlineOrderingOpen] = useState(true);
  const [isTableBookingOpen, setIsTableBookingOpen] = useState(false);

  const [formData, setFormData] = useState({
    businessName: "",
    country: "",
    address: "",
    city: "",
    pin: "",
    gstVat: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    console.log("Form Data:", formData);
  };

  // 5th DESIGN's JS
  const tools = [
    { id: 1, label: "Website for this outlet" },
    { id: 2, label: "Online Ordering" },
    { id: 3, label: "Table Reservations" },
    { id: 4, label: "Interactive Dine-In" },
    { id: 5, label: "Loyalty Program" },
    { id: 6, label: "Referral Rewards" },
    { id: 7, label: "SMS & Whatsapp Marketing" },
    { id: 8, label: "AI Smart Upsell" },
    { id: 9, label: "Bill Boost Module" },
    { id: 10, label: "Reviews & Feedback Management" },
    { id: 11, label: "Google Business Profile" },
  ];

  const [selected, setSelected] = useState<number[]>([1]); // default: Website checked

  const toggleTool = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // For the image and video
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      alert("Banner image must be less than 1MB!");
      e.target.value = "";
      return;
    }

    setBannerFile(file);
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setVideoFile(file);
  };

  return (
    <div className="space-y-20">
      
      {/* 1st DESIGN */}
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row gap-20 sm:gap-10 lg:gap-20">
          <div className="w-full md:max-w-[300px] flex flex-col items-start shadow-lg px-5 py-7">
            <div className="flex items-center justify-between md:justify-start w-full">
              <img src="/images/fuvii.png" alt="" className="w-16" />
              <div className="w-full flex md:hidden items-end justify-end">
                <Image 
                  width={72} 
                  height={72} 
                  src="/images/profile.png"
                  alt="profile"
                  className="w-5"
                />
              </div>
            </div>
            <div className="pt-5 w-full flex flex-col gap-2">
              <button className="text-[#7061F0] py-3 w-full rounded-xl bg-[#F1EFFF] text-start pl-5">
                Google Business Profile
              </button>
              <button className="text-[#24242D] py-3 w-full rounded-xl text-start pl-5">
                Website Builder
              </button>

              {/* Online Ordering Dropdown */}
              <div className="w-full flex flex-col items-start justify-start">
                <div className="flex items-start justify-start w-full pl-5">
                  <div
                    className="flex items-center justify-between w-full rounded-xl"
                    onClick={() => setIsOnlineOrderingOpen(!isOnlineOrderingOpen)}
                  >
                    <button className="text-[#24242D] py-3 rounded-xl">
                      Online Ordering
                    </button>
                    <div>
                      {isOnlineOrderingOpen ? <ChevronUp /> : <ChevronDown />}
                    </div>
                  </div>
                </div>
                {isOnlineOrderingOpen && (
                  <div className="pl-8 pt-1 flex flex-col items-start justify-center gap-3">
                    <button className="text-sm cursor-pointer">Manage Orders</button>
                    <button className="text-sm cursor-pointer">Manage Menu</button>
                    <button className="text-sm cursor-pointer">Manage Categories</button>
                    <button className="text-sm cursor-pointer">Manage Order Types</button>
                  </div>
                )}
              </div>
              
              {/* Table Booking */}
              <div className="w-full flex flex-col items-center justify-center">
                <div
                  className="flex items-center justify-between w-full rounded-xl pl-5"
                  onClick={() => setIsTableBookingOpen(!isTableBookingOpen)}
                >
                  <button className="text-[#24242D] py-3 rounded-xl">
                    Table Booking
                  </button>
                  <div>
                    {isTableBookingOpen ? <ChevronUp /> : <ChevronDown />}
                  </div>
                </div>
              </div>

              <button className="text-[#24242D] py-3 w-full rounded-xl text-start pl-5">
                Interactive Dine-In
              </button>
              <button className="text-[#24242D] py-3 w-full rounded-xl text-start pl-5">
                Loyalty Program
              </button>
              <button className="text-[#24242D] py-3 w-full rounded-xl text-start pl-5">
                Reviews & Feedback
              </button>
              <button className="text-[#24242D] py-3 w-full rounded-xl text-start pl-5">
                Log Out
              </button>

            </div>
          </div>
          <div className="flex flex-col items-center md:items-start gap-10 px-5">
            <div className="w-full hidden md:flex items-end justify-end">
              <Image 
                width={72} 
                height={72} 
                src="/images/profile.png"
                alt="profile"
                className="w-5"
              />
            </div>

            <p className="text-[#7061F0] text-2xl md:text-3xl font-medium text-center md:text-start px-4 md:px-0">
              Create Business to unlock your Fuvii dashboard
            </p>

            <div className="flex flex-col gap-5 max-w-lg w-full">

              <input
                type="text"
                placeholder="Business Name"
                value={formData.businessName}
                onChange={(e) => handleChange("businessName", e.target.value)}
                className="border border-[#999999] rounded-lg p-4 outline-0"
              />

              <div className="relative w-full">
                <select
                  className="appearance-none w-full border border-[#999999] rounded-lg p-4 pr-10 outline-0"
                  value={formData.country}
                  onChange={(e) => handleChange("country", e.target.value)}
                >
                  <option value="" disabled>
                    Select Country
                  </option>
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                  ▼
                </div>
              </div>

              <input
                type="text"
                placeholder="Business Full Address*"
                value={formData.address}
                onChange={(e) => handleChange("address", e.target.value)}
                className="border border-[#999999] rounded-lg p-4 outline-0"
              />

              <div className="w-full flex gap-3">
                <input
                  type="text"
                  placeholder="City*"
                  value={formData.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
                />
                <input
                  type="text"
                  placeholder="Pin/Zip Code*"
                  value={formData.pin}
                  onChange={(e) => handleChange("pin", e.target.value)}
                  className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
                />
              </div>

              <input
                type="text"
                placeholder="GST / VAT (Optional)"
                value={formData.gstVat}
                onChange={(e) => handleChange("gstVat", e.target.value)}
                className="border border-[#999999] rounded-lg p-4 outline-0"
              />

              <div className="w-full flex items-end justify-end">
                <button
                  onClick={handleNext}
                  className="bg-[#7061F0] rounded-md w-full py-3 font-bold text-xl text-white"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2nd DESIGN */}
      <div className="flex flex-col md:flex-row gap-10 w-full">
        <div className="bg-[#7061F0] flex items-center justify-center min-h-[300px] w-full md:w-1/3 2xl:w-1/2">
          <Image
            alt=""
            width={500}
            height={500}
            src="/images/fuvii-white.png"
            className="w-[100px] xl:w-[150px]"
          />
        </div>
        <div className="flex justify-center md:justify-start px-5 w-full md:w-2/3 xl:w-1/2 max-w-lg">
          <div className="flex-1 flex flex-col items-center md:items-start gap-7 py-10 max-w-lg">
            <p className="text-2xl text-[#7061F0]">Sign Up</p>
            <div className="flex flex-col w-full gap-3">
              <div className="flex items-center justify-center w-full gap-1">
                <p className="">Already have an account?</p>
                <a className="text-[#7061F0] underline">Log in</a>
              </div>
              <div className="p-3 flex items-center justify-center w-full border border-[#999999] rounded-md gap-3">
                <Image
                  alt=""
                  width={300}
                  height={300}
                  src="/images/google-logo.png"
                  className="w-7"
                />
                <p className="text-xl">Sign up with Google</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 w-full">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.businessName}
                onChange={(e) => handleChange("businessName", e.target.value)}
                className="border border-[#999999] rounded-lg p-4 outline-0"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.businessName}
                onChange={(e) => handleChange("businessName", e.target.value)}
                className="border border-[#999999] rounded-lg p-4 outline-0"
              />
              <input
                type="email"
                placeholder="Your Mobile No."
                value={formData.businessName}
                onChange={(e) => handleChange("businessName", e.target.value)}
                className="border border-[#999999] rounded-lg p-4 outline-0"
              />
              <div className="w-full flex items-end justify-end">
                <button
                  onClick={handleNext}
                  className="bg-[#7061F0] rounded-md w-full py-3 font-bold text-xl text-white"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 3rd DESIGN */}
      <div className="flex flex-col md:flex-row gap-10 w-full">
        <div className="flex- bg-[#7061F0] flex items-center justify-center min-h-[300px] w-full md:w-1/3 2xl:w-1/2">
          <Image
            alt=""
            width={500}
            height={500}
            src="/images/fuvii-white.png"
            className="w-[100px] xl:w-[150px]"
          />
        </div>
        <div className="flex flex-col items-center md:items-start gap-10 px-5 py-10 w-full md:w-2/3 xl:w-1/2 max-w-lg">

          <p className="text-[#7061F0] text-2xl md:text-3xl font-medium text-center md:text-start px-4 md:px-0 max-w-sm">
            Create Business to unlock your Fuvii dashboard
          </p>

          <div className="flex flex-col gap-5 max-w-lg w-full">

            <input
              type="text"
              placeholder="Business Name"
              value={formData.businessName}
              onChange={(e) => handleChange("businessName", e.target.value)}
              className="border border-[#999999] rounded-lg p-4 outline-0"
            />

            <div className="relative w-full">
              <select
                className="appearance-none w-full border border-[#999999] rounded-lg p-4 pr-10 outline-0"
                value={formData.country}
                onChange={(e) => handleChange("country", e.target.value)}
              >
                <option value="" disabled>
                  Select Country
                </option>
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                ▼
              </div>
            </div>

            <input
              type="text"
              placeholder="Business Full Address*"
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className="border border-[#999999] rounded-lg p-4 outline-0"
            />

            <div className="w-full flex gap-3">
              <input
                type="text"
                placeholder="City*"
                value={formData.city}
                onChange={(e) => handleChange("city", e.target.value)}
                className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
              />
              <input
                type="text"
                placeholder="Pin/Zip Code*"
                value={formData.pin}
                onChange={(e) => handleChange("pin", e.target.value)}
                className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
              />
            </div>

            <input
              type="text"
              placeholder="GST / VAT (Optional)"
              value={formData.gstVat}
              onChange={(e) => handleChange("gstVat", e.target.value)}
              className="border border-[#999999] rounded-lg p-4 outline-0"
            />

            <div className="w-full flex items-end justify-end">
              <button
                onClick={handleNext}
                className="bg-[#7061F0] rounded-md w-full py-3 font-bold text-xl text-white"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4th DESIGN */}
      <div className="flex flex-col md:flex-row gap-10 w-full">
        <div className="flex- bg-[#7061F0] flex items-center justify-center min-h-[300px] w-full md:w-1/3 2xl:w-1/2">
          <Image
            alt=""
            width={500}
            height={500}
            src="/images/fuvii-white.png"
            className="w-[100px] xl:w-[150px]"
          />
        </div>
        <div className="flex flex-col items-center md:items-start gap-3 px-5 py-10 w-full md:w-2/3 2xl:w-1/2 max-w-lg">

          <p className="text-[#7061F0] underline">Go back and edit business details</p>

          <p className="text-[#7061F0] text-2xl md:text-3xl font-medium text-center md:text-start px-4 md:px-0 max-w-sm">
            Create Brand
          </p>

          <input
            type="text"
            placeholder="Brand Name"
            value={formData.businessName}
            onChange={(e) => handleChange("businessName", e.target.value)}
            className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
          />

          <p className="text-lg font-bold text-[#7061F0]">+ Add Another Brand</p>

          <div className="w-full flex items-end justify-end">
            <button
              onClick={handleNext}
              className="bg-[#7061F0] rounded-md w-full py-3 font-bold text-xl text-white"
            >
              Next
            </button>
          </div>

        </div>
      </div>

      {/* 5th DESIGN */}
      <div className="flex flex-col md:flex-row gap-10 w-full">
        <div className="flex- bg-[#7061F0] flex items-center justify-center min-h-[300px] w-full md:w-1/3 2xl:w-1/2">
          <Image
            alt=""
            width={500}
            height={500}
            src="/images/fuvii-white.png"
            className="w-[100px] xl:w-[150px]"
          />
        </div>
        <div className="flex flex-col items-center md:items-start gap-5 px-5 py-10 w-full md:w-2/3 2xl:w-1/2 max-w-lg">

          <p className="text-[#7061F0] underline">Go back and edit brand details</p>

          <p className="text-[#7061F0] text-2xl md:text-3xl font-medium text-center md:text-start px-4 md:px-0 max-w-sm">
            Create Outlet
          </p>

          <div className="flex flex-col gap-3">

            <div className="relative w-full">
              <select
                className="appearance-none w-full border border-[#999999] rounded-lg p-4 pr-10 outline-0"
                value={formData.country}
                onChange={(e) => handleChange("country", e.target.value)}
              >
                <option value="" disabled>
                  Select Brand
                </option>
                <option key="abc" value="abc">
                  ABC
                </option>
                <option key="abc" value="abc">
                  ABC
                </option>
                <option key="abc" value="abc">
                  ABC
                </option>
              </select>
              <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                ▼
              </div>
            </div>

            <input
              type="text"
              placeholder="Outlet Name"
              value={formData.businessName}
              onChange={(e) => handleChange("businessName", e.target.value)}
              className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
            />

            <div className="relative w-full">
              <select
                className="appearance-none w-full border border-[#999999] rounded-lg p-4 pr-10 outline-0"
                value={formData.country}
                onChange={(e) => handleChange("country", e.target.value)}
              >
                <option value="" disabled>
                  Select Country
                </option>
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                ▼
              </div>
            </div>

            <input
              type="text"
              placeholder="Outlet Phone Number (Optional)"
              className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
            />
            
            <input
              type="text"
              placeholder="Outlet Full Address*"
              className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
            />

            <div className="w-full flex flex-col md:flex-row gap-3">
              <input
                type="text"
                placeholder="City*"
                value={formData.city}
                onChange={(e) => handleChange("city", e.target.value)}
                className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
              />
              <input
                type="text"
                placeholder="Area/Location*"
                value={formData.pin}
                onChange={(e) => handleChange("pin", e.target.value)}
                className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
              />
              <input
                type="text"
                placeholder="Pin/Zip Code*"
                value={formData.pin}
                onChange={(e) => handleChange("pin", e.target.value)}
                className="flex-1 border border-[#999999] rounded-lg p-4 outline-0 w-full"
              />
            </div>

            <input
              type="text"
              placeholder="GST / VAT (Optional)*"
              className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
            />
            <input
              type="text"
              placeholder="FSSAI (Optional)"
              className="border border-[#999999] rounded-lg p-4 outline-0 w-full"
            />

            <div className="w-full max-w-3xl mx-auto">
              <h3 className="font-semibold text-lg mb-4">
                Select the tools you want for this outlet
              </h3>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
                {tools.map((tool) => (
                  <div key={tool.id} className="flex gap-2">
                    <input
                      id={`tool-${tool.id}`}
                      type="checkbox"
                      checked={selected.includes(tool.id)}
                      onChange={() => toggleTool(tool.id)}
                      className="h-5 w-5 accent-green-600 cursor-pointer"
                    />
                    <label htmlFor={`tool-${tool.id}`} className="cursor-pointer select-none">
                      {tool.label}
                    </label>
                    <Info
                      size={14}
                      className="text-gray-400 cursor-pointer"
                      onClick={() => console.log("Info clicked for:", tool.label)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full flex items-end justify-end">
              <button
                onClick={handleNext}
                className="bg-[#7061F0] rounded-md w-full py-3 font-bold text-xl text-white"
              >
                Next
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* 6th DESIGN */}
      <div className="flex flex-col md:flex-row gap-10 w-full">
        <div className="flex- bg-[#7061F0] flex items-center justify-center min-h-[300px] w-full md:w-1/3 2xl:w-1/2">
          <Image
            alt=""
            width={500}
            height={500}
            src="/images/fuvii-white.png"
            className="w-[100px] xl:w-[150px]"
          />
        </div>
        <div className="flex flex-col items-center md:items-start gap-5 px-5 py-10 w-full md:w-2/3 2xl:w-1/2 max-w-3xl">

          <p className="text-[#7061F0] underline">Go back and edit outlet details</p>

          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-[#7061F0] text-2xl md:text-3xl font-medium text-center md:text-start px-4 md:px-0">
              Outlet Setup
            </p>
            <div className="flex gap-3">
              <div className="relative w-full">
                <select
                  className="appearance-none w-full border border-[#999999] rounded-lg p-4 pr-10 outline-0"
                  value=""
                >
                  <option value="" disabled>
                    Select Brand
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                </select>
                <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                  ▼
                </div>
              </div>
              <div className="relative w-full">
                <select
                  className="appearance-none w-full border border-[#999999] rounded-lg p-4 pr-10 outline-0"
                  value=""
                >
                  <option value="" disabled>
                    Select Outlet
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                </select>
                <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                  ▼
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 w-full">
            {[
              { id: 1, title: "Webpage For this outlet" },
              { id: 2, title: "Online Ordering" },
              { id: 3, title: "Table Reservations" },
              { id: 4, title: "Interactive Dine-In" },
              { id: 4, title: "Loyalty Program" },
              { id: 4, title: "Referral Rewards" },
              { id: 4, title: "SMS & Whatsapp Marketing" },
              { id: 4, title: "AI Smart Upsell" },
              { id: 4, title: "Bill Boost Module" },
              { id: 4, title: "Reviews & Feedback Management" },
            ].map((outlet) => (
              <div
                key={outlet.id}
                className="flex items-center justify-between w-full border border-[#999999] rounded-md p-5 gap-3"
              >
                <p>{outlet.title}</p>
                <button className="border border-[#7061F0] px-5 py-2 rounded-md">
                  Setup
                </button>
              </div>
            ))}
          </div>

          <div className="w-full flex items-end justify-end">
            <button
              onClick={handleNext}
              className="bg-[#7061F0] rounded-md w-full py-3 font-bold text-xl text-white"
            >
              Next
            </button>
          </div>

        </div>
      </div>

      {/* 7th DESIGN */}
      <div className="flex flex-col md:flex-row gap-10 w-full">
        <div className="flex- bg-[#7061F0] flex items-center justify-center min-h-[300px] w-full md:w-1/3 2xl:w-1/2">
          <Image
            alt=""
            width={500}
            height={500}
            src="/images/fuvii-white.png"
            className="w-[100px] xl:w-[150px]"
          />
        </div>
        <div className="flex flex-col items-center md:items-start gap-5 px-5 py-10 w-full md:w-2/3 2xl:w-1/2 max-w-3xl">

          <p className="text-[#7061F0] underline">Go back and edit outlet setup</p>

          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-[#7061F0] text-2xl md:text-3xl font-medium text-center md:text-start px-4 md:px-0">
              Loyalty Program Setup
            </p>
            <div className="flex gap-3">
              <div className="relative w-full">
                <select
                  className="appearance-none w-full border border-[#999999] rounded-lg p-4 pr-10 outline-0"
                  value=""
                >
                  <option value="" disabled>
                    Select Brand
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                </select>
                <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                  ▼
                </div>
              </div>
              <div className="relative w-full">
                <select
                  className="appearance-none w-full border border-[#999999] rounded-lg p-4 pr-10 outline-0"
                  value=""
                >
                  <option value="" disabled>
                    Select Outlet
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                  <option key="abc" value="abc">
                    ABC
                  </option>
                </select>
                <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
                  ▼
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="bg-[#7061F0] rounded-md px-2 py-3 text-white font-semibold">
              Spend based loyalty
            </button>
            <button className="bg-[#E9E9E9] text-[#4A4D50] rounded-md px-2 py-3 font-semibold">
              Tier based loyalty
            </button>
          </div>

          <div className="flex flex-col gap-5">
            <p className="font-semibold">Spend Based Loyalty</p>
            <p>Rewards points to customers based on their spends on your restaurants.</p>
            <div className="flex items-center gap-5">
              <div className="flex flex-col gap-1">
                <p className="font-semibold">Spend Amount</p>
                <input
                  type="text"
                  placeholder="Set spend amount"
                  className="border border-[#999999] rounded-lg p-2 outline-0 w-full"
                />
              </div>
              <p className="text-2xl font-bold flex items-end justify-center pt-5">=</p>
              <div className="flex flex-col gap-1">
                <p className="font-semibold">Loyalty Points</p>
                <input
                  type="text"
                  placeholder="Set loyalty points"
                  className="border border-[#999999] rounded-lg p-2 outline-0 w-full"
                />
              </div>
            </div>
            <p>Loyalty points are awarded based on multiples of the spend amount. For example, if a spend of $10 earns 5 points, then a spend of $100 will earn 50 points.</p>
            <div className="flex flex-col gap-1">
              <p className="font-semibold">Minimum Order Value (Optional)</p>
              <input
                type="text"
                placeholder="Set min. value"
                className="border border-[#999999] rounded-lg p-2 outline-0 w-full"
              />
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <p className="font-semibold">Upload banner for this offer (Optional)</p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBannerChange}
                  className="hidden"
                  id="banner-upload"
                />
                <label
                  htmlFor="banner-upload"
                  className="border border-[#999999] rounded-lg p-2 cursor-pointer bg-white hover:bg-gray-50"
                >
                  {bannerFile ? bannerFile.name : "Choose banner image"}
                </label>
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-semibold">Upload promo video for this offer (Optional)</p>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoChange}
                  className="hidden"
                  id="video-upload"
                />
                <label
                  htmlFor="video-upload"
                  className="border border-[#999999] rounded-lg p-2 cursor-pointer bg-white hover:bg-gray-50"
                >
                  {videoFile ? videoFile.name : "Choose promo video"}
                </label>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-semibold">Share YouTube or Instagram promo video for this offer (Optional)</p>
              <input
                type="text"
                placeholder="YouTube or Instagram video link"
                className="border border-[#999999] rounded-lg p-2 outline-0 w-full"
              />
            </div>
            <div className="flex items-start justify-between gap-5">
              <p className="font-semibold">Allow users to refer this offer and earn</p>
              <label className="relative inline-flex items-center cursor-pointer mt-[2px]">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-300"></div>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-6 shadow-md"></span>
              </label>
            </div>
            <div className="flex items-start justify-between gap-5">
              <div className="flex flex-col items-start justify-start">
                <p className="font-semibold">{"Enable 'NO' order limit"}</p>
                <p className="text-sm">If this option is enabled , then this discount / offer will be applied for every order untill the discount / offer gets disabled or expired.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer mt-[2px]">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-300"></div>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-6 shadow-md"></span>
              </label>
            </div>
            <div className="flex items-start justify-between gap-5">
              <p className="font-semibold">Enable this discount / offer for all order types</p>
              <label className="relative inline-flex items-center cursor-pointer mt-[2px]">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-300"></div>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-6 shadow-md"></span>
              </label>
            </div>
            <div className="flex items-start justify-between gap-5">
              <p className="font-semibold">Enable this discount / offer for all days</p>
              <label className="relative inline-flex items-center cursor-pointer mt-[2px]">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-300"></div>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-6 shadow-md"></span>
              </label>
            </div>
            <div className="flex items-start justify-between gap-5">
              <p className="font-semibold">Never expire this discount / offer</p>
              <label className="relative inline-flex items-center cursor-pointer mt-[2px]">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-300"></div>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-6 shadow-md"></span>
              </label>
            </div>
            <div className="flex items-start justify-between gap-5">
              <div className="flex flex-col items-start justify-start">
                <p className="font-semibold">Allow multi discount</p>
                <p className="text-sm">This dicount / offer can be clubbed with other discounts / offers in a single order.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer mt-[2px]">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-300"></div>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-6 shadow-md"></span>
              </label>
            </div>
            <div className="flex items-start justify-between gap-5">
              <p className="font-semibold">Apply this dicount only for new customers (first order only)</p>
              <label className="relative inline-flex items-center cursor-pointer mt-[2px]">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-300"></div>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-6 shadow-md"></span>
              </label>
            </div>
            <div className="flex items-start justify-between gap-5">
              <p className="font-semibold">Apply this dicount only for all customers</p>
              <label className="relative inline-flex items-center cursor-pointer mt-[2px]">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-300"></div>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-6 shadow-md"></span>
              </label>
            </div>
            <div className="flex items-start justify-between gap-5">
              <p className="font-semibold">Discount / Offer status</p>
              <label className="relative inline-flex items-center cursor-pointer mt-[2px]">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-300"></div>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 peer-checked:translate-x-6 shadow-md"></span>
              </label>
            </div>
          </div>
          

          <div className="w-full flex items-end justify-end">
            <button
              onClick={handleNext}
              className="bg-[#7061F0] rounded-md w-full py-3 font-bold text-xl text-white"
            >
              Save Changes
            </button>
          </div>

        </div>
      </div>

    </div>
  )
}
