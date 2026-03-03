"use client";

import { useEffect, useState } from "react";
import { Palette, PlusCircle, Redo2, Triangle, Undo2, X } from "lucide-react";
import ColorTheme from "./theme/ColorTheme";
import Brand from "./theme/Brand";
import { useModalContext } from "./store/Modal";
import { IoClose } from "react-icons/io5";
import { useUser } from "@/context/user_context";
import Signup from "@/components/signup";
import { useRestaurant } from "@/context/restaurant_context";
import { toast } from "react-toastify";
import axios from "axios";
import { usePageContent } from "./store/PageContent";

export default function Header() {
  
  const { undo, redo, previewMode, setPreviewMode } = usePageContent();
  
  const { setIsModalFromOutside } = useModalContext();

  const [isOpen, setIsOpen] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"colorTheme" | "brand">(
    "colorTheme"
  );
  const [slugName, setSlugName] = useState<string | null>(null);
  const [siteUrl, setSiteUrl] = useState<string | null>(null);
  const [editSiteUrl, setEditSiteUlr] = useState(false);
  const [isUrlAvailable, setIsUrlAvailable] = useState<"yes" | "no" | null>(
    null
  );
  const [showSignup, setShowSignup] = useState(false);
  const { token } = useUser();
  const { restaurant } = useRestaurant();

  useEffect(() => {
    const slug = window.localStorage.getItem("website_slug");
    if (slug) {
      setSlugName(slug);
    }
  }, []);

  useEffect(() => {
    if (restaurant) {
      const url =
        restaurant.brand.websiteSlug || generatedSlug(restaurant.brand.name);
      setSiteUrl(url);
    }
  }, [restaurant]);

  const generatedSlug = (name: string) => {
    const trash = /[^0-9a-z]/gi;
    return name.replace(trash, " ").trim().replace(/\s+/g, "-").toLowerCase();
  };

  const handlePublish = () => {
    if (!token) {
      setShowSignup(true);
      return;
    }

    setShowPublishModal(true);
  };

  const doCheckAvailability = async () => {
    if (!siteUrl || siteUrl.length < 5) {
      toast.error("Url must contain at lest 5 characters");
      return;
    }

    if (siteUrl.length != generatedSlug(siteUrl).length) {
      toast.error("Url must contain only alphabets and hyphens");
      return;
    }

    const { data } = await axios.post(
      "https://api.fuvii.com/website/slug/check",
      {
        slug: siteUrl,
        id: restaurant?.brand.id,
      }
    );

    setIsUrlAvailable(data?.status == 200 ? "yes" : "no");
  };

  const doPublishWebsite = async () => {
    if (!siteUrl || siteUrl.length < 5) {
      toast.error("Url must contain at lest 5 characters");
      return;
    }

    if (siteUrl.length != generatedSlug(siteUrl).length) {
      toast.error("Url must contain only alphabets and hyphens");
      return;
    }

    const resp = confirm("Do you want to publish this website?");
    if (!resp) {
      return;
    }

    const { data } = await axios.post(
      "https://api.fuvii.com/website/slug/check",
      {
        slug: siteUrl,
        id: restaurant?.brand.id,
      }
    );

    if (data?.status == 200) {
      const slug = window.localStorage.getItem("website_slug");

      const resp = await axios.post(
        "https://api.fuvii.com/website/content/publish",
        {
          brandId: restaurant?.brand.id,
          slug: siteUrl,
          exSlug: slug ?? siteUrl,
        }
      );

      if (resp?.data?.status == 200) {
        toast.success("Website successfully published");
        window.localStorage.setItem("website_slug", siteUrl);
        setSlugName(siteUrl);
        setEditSiteUlr(false);
        setIsUrlAvailable(null);
        setShowPublishModal(false);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } else {
      toast.error("Website url is not available!");
    }
  };

  return (
    <>
      <header className="p-2 sticky top-0 bg-white z-40">
        <div className="flex md:hidden items-end justify-end gap-4 p-2 text-blue-500">
          <select
            className="border p-[2px] px-1 rounded"
            onChange={(e) => setPreviewMode(e.target.value as "normal" | "desktop" | "tablet" | "mobile")}
            value={previewMode}
          >
            <option value="normal">Normal Mode</option>
            <option value="desktop">Desktop</option>
            <option value="tablet">Tablet</option>
            <option value="mobile">Mobile</option>
          </select>
          <button onClick={undo} className="flex items-center justify-center cursor-pointer gap-1">
            <Undo2 size={21} />
            <span className="text-xs mt-1">Undo</span>
          </button>
          <button onClick={redo} className="flex items-center justify-center cursor-pointer gap-1">
            <Redo2 size={21} />
            <span className="text-xs mt-1">Redo</span>
          </button>
        </div>
        <div className="container mx-auto flex items-center justify-end gap-3 sm:gap-5">
          <div className="hidden md:flex items-end justify-end gap-4 p-2 text-blue-500">
            <select
              className="border p-[2px] px-1 rounded"
              onChange={(e) => setPreviewMode(e.target.value as "normal" | "desktop" | "tablet" | "mobile")}
              value={previewMode}
            >
              <option value="normal">Normal Mode</option>
              <option value="desktop">Desktop</option>
              <option value="tablet">Tablet</option>
              <option value="mobile">Mobile</option>
            </select>
            <button onClick={undo} className="flex items-center justify-center cursor-pointer gap-1">
              <Undo2 size={21} />
              <span className="text-xs mt-1">Undo</span>
            </button>
            <button onClick={redo} className="flex items-center justify-center cursor-pointer gap-1">
              <Redo2 size={21} />
              <span className="text-xs mt-1">Redo</span>
            </button>
          </div>
          <div
            className="flex items-center justify-center cursor-pointer gap-1 text-blue-500"
            onClick={() => setIsModalFromOutside(true)}
          >
            <PlusCircle />
            <button className="cursor-pointer">Pages</button>
          </div>

          <div
            className="flex items-center justify-center cursor-pointer gap-1 text-blue-500"
            onClick={() => setIsOpen(true)}
          >
            <Palette />
            <button className="cursor-pointer">Change theme</button>
          </div>

          <a
            href={`/demo-${slugName}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex items-center justify-center border border-gray-300 text-gray-500 px-3 py-[7px] rounded gap-2">
              <Triangle className="rotate-90" size={16} />
              <p>Preview</p>
            </div>
          </a>

          <div
            className="bg-blue-500 text-white px-3 py-2 rounded cursor-pointer"
            onClick={handlePublish}
          >
            <p>Publish</p>
          </div>
        </div>
      </header>

      {/* Theme Sidebar overlay */}
      <div
        className={`fixed inset-0 transition-opacity z-50 bg-black/40 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Theme Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full overflow-y-auto bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 w-64 sm:w-96 rounded-l-xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="sticky top-0 bg-white z-20">
          <div className="flex items-center justify-between p-4 bg-blue-100 rounded-tl-xl sticky">
            <h2 className="font-semibold">Theme Settings</h2>
            <button onClick={() => setIsOpen(false)} className="cursor-pointer">
              <X />
            </button>
          </div>
          <div className="flex items-center justify-between gap-3">
            <div
              onClick={() => setActiveTab("colorTheme")}
              className={`flex-1 cursor-pointer flex items-center justify-center p-2 ${
                activeTab === "colorTheme"
                  ? "border-b-2 border-blue-500 font-medium bg-gray-100"
                  : "text-gray-500"
              }`}
            >
              Theme
            </div>
            <div
              onClick={() => setActiveTab("brand")}
              className={`flex-1 cursor-pointer flex items-center justify-center p-2 ${
                activeTab === "brand"
                  ? "border-b-2 border-blue-500 font-medium bg-gray-100"
                  : "text-gray-500"
              }`}
            >
              Brand
            </div>
          </div>
        </div>

        <div className="flex-1 p-5">
          {activeTab === "colorTheme" ? <ColorTheme /> : <Brand />}
        </div>
      </div>

      {/* Publish Modal */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] sm:max-w-[50%]">
            {/* <p className="text-lg font-semibold mb-4">
              Are you sure you want to publish?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                onClick={() => setShowPublishModal(false)}
              >
                No
              </button>
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                onClick={confirmPublish}
              >
                Yes
              </button>
            </div> */}
            <>
              <div className="flex flex-row items-center mb-4">
                <p className="text-lg font-semibold flex-1">
                  Ready to publish your website?
                </p>
                <IoClose
                  size={25}
                  className="text-black"
                  onClick={() => setShowPublishModal(false)}
                />
              </div>
              <p className="text-sm">Below is your website url</p>
              <p className="text-base">
                https://fuvii.com/
                <strong>{siteUrl}</strong>
                <button
                  onClick={() => setEditSiteUlr(true)}
                  className="inline-block ml-3 text-xs text-fuviiblue underline"
                >
                  Edit / Change Website Url
                </button>
              </p>

              {editSiteUrl && (
                <div className="border-solid border-[1px] border-[#aaa] p-3 mt-3 rounded-md">
                  <div className="flex flex-row items-center">
                    <h3 className="text-sm font-medium flex-1">
                      Edit / Change Website Url
                      <br />
                      <span className="text-xs font-normal">
                        Url must be lowercase and may contain only hyphens
                      </span>
                    </h3>
                    <IoClose
                      onClick={() => setEditSiteUlr(false)}
                      size={18}
                      className="text-black"
                    />
                  </div>
                  <div className="flex flex-row items-end">
                    <p className="text-base">https://fuvii.com/</p>
                    <input
                      type="text"
                      placeholder="Enter Your Url"
                      className="border-solid border-b-[1px] border-b-[#999] px-2 text-base"
                      value={siteUrl || ""}
                      onChange={(e) => {
                        setSiteUrl(e.target.value);
                        setIsUrlAvailable(null);
                      }}
                    />
                    <button
                      onClick={() => doCheckAvailability()}
                      className="text-white text-sm font-medium bg-fuviiblue py-2 px-3 rounded-md ml-3"
                    >
                      Check Availability
                    </button>
                  </div>
                  {isUrlAvailable == "yes" && (
                    <p className="text-base font-medium text-fuviigreen">
                      Available
                    </p>
                  )}
                  {isUrlAvailable == "no" && (
                    <p className="text-base font-medium text-red-600">
                      Not Available
                    </p>
                  )}
                </div>
              )}

              <button
                onClick={() => doPublishWebsite()}
                className="bg-fuviigreen text-white text-base font-medium mt-3 px-5 py-2 rounded-md"
              >
                Publish My Website
              </button>

              <p className="text-lg font-semibold mt-5">
                Have a custom domain?
              </p>
              <p className="text-sm">
                Point this website to your custom domain in minutes.
              </p>
              <div className="flex flex-col gap-2 text-base mt-3">
                <p>
                  <strong>Step 1:</strong> Open your domain registrar / DNS
                  provider and add DNS records
                </p>
                <p>
                  <strong>Step 2:</strong> Create a <strong>CNAME</strong>{" "}
                  record with the value of "https://fuvii.com/
                  {siteUrl}"
                </p>
                <p>
                  <strong>Step 3:</strong> Set the TTL value as low as possible
                </p>
                <p>
                  <strong>Step 4:</strong> Thats it. Wait for the DNS update
                  (Usually 2-4 hours)
                </p>
              </div>
            </>
          </div>
        </div>
      )}

      {showSignup && (
        <Signup onClose={() => setShowSignup(false)} onShowLogin={() => {}} />
      )}
    </>
  );
}
