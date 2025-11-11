"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "./store/ThemeContext";
import {
  Menu,
  SquarePen,
  X,
  ArrowUp,
  ArrowDown,
  Trash2,
  Plus,
  RotateCw,
  Phone,
  Settings,
} from "lucide-react";
import Image from "next/image";
import EditModal from "./ui/EditModal";
import ImageBoard from "./ui/ImageBoard";
import Link from "next/link";
import { usePageContent } from "./store/PageContent";
import ColorThief from "color-thief-browser";
import axios from "axios";
import { useWebsiteHistory } from "./store/websiteHistory";
import { isEqual } from "lodash";

export default function Navbar() {
  const baseUrlPath = "/website-builder/demo";
  const pathname = usePathname();
  const { theme, setTheme, setThemeName } = useTheme();
  const {
    homepageDataFetched,
    updateSection,
    logoSize,
    setLogoSize,
    current
  } = usePageContent();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [navbarEdit, setNavbarEdit] = useState(false);
  const [isCallUsModalOpen, setIsCallUsModalOpen] = useState(false);


  const navbarData = current?.find((section: any) => section.sectionName === "navbar")?.data?.navbarData;

  const [logo, setLogo] = useState("/images/demo_logo.png");
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [phone, setPhone] = useState("+1234567890");
  const [businessName, setBusinessName] = useState({
    title: "Business Name",
    visibility: false,
  });
  const [layout, setLayout] = useState<number>(4);
  const [callUs, setCallUs] = useState({
    title: "Call Us",
    number: "+1234567890",
    visibility: true,
  });
  
  const [tempTitle, setTempTitle] = useState(callUs.title);
  const [tempNumber, setTempNumber] = useState(callUs.number);
  const handleCallUsToggle = () => {
    setCallUs((prev) => ({
      ...prev,
      visibility: !prev.visibility,
    }));
  };
  const handleCallUsSave = () => {
    setCallUs((prev) => ({
      ...prev,
      title: tempTitle,
      number: tempNumber,
    }));
    setNavbarEdit(false)
  };
  
  const [tempBusinessName, setTempBusinessName] = useState(businessName.title);
  const handleBusinessNameToggle = () => {
    setBusinessName((prev) => ({
      ...prev,
      visibility: !prev.visibility,
    }));
  }
  const handleBusinessNameSave = () => {
    setBusinessName((prev) => ({
      ...prev,
      title: tempBusinessName,
    }));
    setNavbarEdit(false)
  }

  type NavbarItem = {
    href: string;
    label: string;
    title: string;
    description: string;
    keywords: string;
  };
  const [navbarItems, setNavbarItems] = useState<NavbarItem[]>([
    { href: "/", label: "Home", title: "", description: "", keywords: "" },
    { href: "/order-online", label: "Order Online", title: "", description: "", keywords: "" },
    { href: "/reserve-table", label: "Book a Table", title: "", description: "", keywords: "" },
    { href: "/menu", label: "Menu", title: "", description: "", keywords: "" },
    { href: "/map", label: "Map", title: "", description: "", keywords: "" },
  ]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const handleChange = (
    index: number,
    field: "label" | "title" | "description" | "keywords",
    value: string
  ) => {
    const updatedItems = [...navbarItems];
    updatedItems[index][field] = value;
    setNavbarItems(updatedItems);
  };

  const normalize = (path: string) => path.replace(/\/+$/, "");

  const [deletedItems, setDeletedItems] = useState<NavbarItem[]>([
    {
      href: "/gallery",
      label: "Gallery",
      title: "",
      description: "",
      keywords: "",
    },
    {
      href: "/blogs",
      label: "Blogs",
      title: "",
      description: "",
      keywords: "",
    },
    {
      href: "/about",
      label: "About",
      title: "",
      description: "",
      keywords: "",
    },
    {
      href: "/contact",
      label: "Contact",
      title: "",
      description: "",
      keywords: "",
    },
    {
      href: "/testimonials",
      label: "Testimonials",
      title: "",
      description: "",
      keywords: "",
    },
    {
      href: "/interactive-dining",
      label: "Interactive Dining",
      title: "",
      description: "",
      keywords: "",
    },
  ]);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10); // change 10 to when you want it to trigger
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 4) + 1);
  }

  const moveItem = (index: number, direction: "up" | "down") => {
    setNavbarItems((prev) => {
      const copy = [...prev];
      if (direction === "up" && index > 0) {
        [copy[index - 1], copy[index]] = [copy[index], copy[index - 1]];
      } else if (direction === "down" && index < copy.length - 1) {
        [copy[index + 1], copy[index]] = [copy[index], copy[index + 1]];
      }
      return copy;
    });
  };

  const deleteItem = (index: number) => {
    const itemToDelete = navbarItems[index];
    setNavbarItems((prev) => prev.filter((_, i) => i !== index));
    setDeletedItems((prevDeleted = []) => [...prevDeleted, itemToDelete]);
  };

  const restoreItem = (index: number) => {
    const itemToRestore = deletedItems[index];
    setDeletedItems((prev) => prev.filter((_, i) => i !== index));
    setNavbarItems((prev) => [...prev, itemToRestore]);
  };

  function handleEditClick(field: string) {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "phone") {
      const rawText = newValue.replace(/<[^>]+>/g, ""); // strip HTML
      setPhone(rawText);
    } else if (editingField === "businessName") {
      setBusinessName({ ...businessName, title: newValue });
    }
    setIsModalOpen(false);
  }

  // useEffect(() => {
  //   if (!homepageDataFetched || !navbarData) return;
  //   setLayout(navbarData.layout);
  //   setLogo(navbarData.logo);
  //   setLogoSize(navbarData.logoSize);
  //   setBusinessName(navbarData.businessName ?? {});
  //   setNavbarItems(navbarData.navbarItems ?? []);
  //   let delItems = navbarData.deletedItems ?? [];
  //   deletedItems.forEach((nav, idx) => {
  //     const indx = delItems.findIndex((n: any) => n.href == nav.href);
  //     if (indx < 0) {
  //       delItems.push(nav);
  //     }
  //   });
  //   setDeletedItems([
  //     ...new Map(delItems.map((item: any) => [item.href, item])).values(),
  //   ] as any);
  //   setCallUs(navbarData.callUs);
  // }, [navbarData]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("navbar", "navbarData", {
  //     layout,
  //     logo,
  //     logoSize,
  //     businessName,
  //     navbarItems,
  //     deletedItems,
  //     callUs,
  //   });
  // }, [
  //   layout,
  //   logo,
  //   logoSize,
  //   businessName,
  //   navbarItems,
  //   deletedItems,
  //   callUs,
  //   homepageDataFetched,
  // ]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync from DB → local state
  useEffect(() => {
    if (!homepageDataFetched || !navbarData) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const delItems = [...(navbarData.deletedItems ?? [])];
    deletedItems.forEach((nav) => {
      const indx = delItems.findIndex((n: any) => n.href === nav.href);
      if (indx < 0) delItems.push(nav);
    });

    const mergedDeletedItems = [
      ...new Map(delItems.map((item: any) => [item.href, item])).values(),
    ];

    setLayout(navbarData.layout);
    setLogo(navbarData.logo);
    setLogoSize(navbarData.logoSize);
    setBusinessName(navbarData.businessName ?? {});
    setNavbarItems(navbarData.navbarItems ?? []);
    setDeletedItems(mergedDeletedItems as any);
    setCallUs(navbarData.callUs);
  }, [navbarData, homepageDataFetched]);

  // ✅ Sync from local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      logo,
      logoSize,
      businessName,
      navbarItems,
      deletedItems,
      callUs,
    };

    // Compare to navbarData to prevent unnecessary re-push
    if (!isEqual(navbarData, newData)) {
      isUpdatingRef.current = true;
      updateSection("navbar", "navbarData", newData);
    }
  }, [
    layout,
    logo,
    logoSize,
    businessName,
    navbarItems,
    deletedItems,
    callUs,
    homepageDataFetched,
  ]);


  // ======================= CONVERTING IMAGE TO THEME =========================

  const [showModalForTheme, setShowModalForTheme] = useState(false);
  const [applyImageTheme, setApplyImageTheme] = useState(false);
  const [extractedColors, setExtractedColors] = useState<{}>({});

  async function handleImageColorTheme(imageUrl: string) {
    try {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = imageUrl;

      img.onload = () => {
        const colorThief = new ColorThief();
        const palette = colorThief.getPalette(img, 5);
        if (!palette || palette.length === 0) return;

        const rgbToHex = (r: number, g: number, b: number) =>
          "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
        const colors = palette.map((c) => rgbToHex(c[0], c[1], c[2]));

        const newThemeVars = {
          "--background": colors[3] || "#FFFFFF",
          "--text": "#1a1a1a",
          "--navbar-bg": colors[0],
          "--navbar-text": "#ffffff",
          "--navbar-active-text": colors[1],
          "--footer-bg": colors[0],
          "--footer-text": "#ffffff",
          "--card": colors[3] || "#ffffff",
          "--card-text": "#000000",
          "--border": colors[4] || "#b2b2b2",
          "--button-bg": colors[2],
          "--button-text": "#ffffff",
        };

        setExtractedColors(newThemeVars);
        setShowModalForTheme(true);
      };
    } catch (error) {
      console.error("Error generating theme from image:", error);
    }
  }
  useEffect(() => {
    if (!applyImageTheme || !extractedColors) return;
    setThemeName("custom");

    (async () => {
      const mergedTheme = { ...theme, ...extractedColors };
      setTheme(mergedTheme);
      setThemeName("custom");
      try {
        updateSection("theme", "customTheme", { customTheme: mergedTheme });
        updateSection("theme", "activeTheme", { activeTheme: "custom" });
      } catch (err) {
        console.error("❌ Failed to update theme:", err);
      }

      // close modal and reset trigger
      setShowModalForTheme(false);
      setApplyImageTheme(false);
    })();
  }, [applyImageTheme]);

  // =========================================================
  // ======================== RETURN =========================
  // =========================================================

  return (
    <>

      {layout === 1 && (
        <header
          style={{
            backgroundColor: theme["--navbar-bg"],
            color: theme["--navbar-text"],
            borderColor: theme["--border"],
          }}
          className={`px-4 py-3 shadow-md sticky top-23 sm:top-14 z-40`}
        >
          <nav className="container mx-auto mt-2 w-full">
            {/* ================= Mobile Navbar ================= */}
            <div className="relative flex lg:hidden items-center justify-between">
              <div className="relative group cursor-pointer">
                <Image
                  src={logo}
                  alt="Logo"
                  width={150}
                  height={60}
                  className={`
                    ${
                      logoSize === 2
                        ? "w-24"
                        : logoSize === 4
                        ? "w-28"
                        : logoSize === 6
                        ? "w-32"
                        : "w-20"
                    } 
                  object-contain`}
                  onClick={() => setIsImageModalOpen(true)}
                />
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"
                  onClick={() => setIsImageModalOpen(true)}
                >
                  <img
                    src="/images/upload-icon.png"
                    alt="Upload"
                    className="w-10"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                {/* Call Button */}
                {callUs.visibility && (
                  <button
                    className="flex items-center justify-center px-3 py-2 gap-1 rounded-lg shadow-md transition border"
                    style={{
                      backgroundColor: theme["--button-bg"],
                      color: theme["--button-text"],
                    }}
                    onClick={() => setIsCallUsModalOpen(true)}
                  >
                    <Phone size={18} />
                    <span className="font-semibold">{callUs.title}</span>
                  </button>
                )}

                {/* Mobile Menu Toggle */}
                <button
                  className="cursor-pointer"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  style={{ color: theme["--navbar-text"] }}
                >
                  {mobileOpen ? <X /> : <Menu />}
                </button>

                {/* Controls */}
                <div className="flex items-center justify-center">
                  {[
                    {
                      icon: <RotateCw size={15} />,
                      tooltip: "Regenerate new design",
                      onClick: regenerate,
                    },
                    {
                      icon: <SquarePen size={15} />,
                      tooltip: "Edit",
                      onClick: () => setNavbarEdit(true),
                    },
                  ].map(({ icon, tooltip, onClick }, idx) => (
                    <button
                      key={idx}
                      onClick={onClick}
                      className="relative text-white text-[.8rem] sm:text-[.9rem] px-2 py-2 shadow-lg bg-fuviiblue hover:bg-blue-700 transition cursor-pointer group flex items-center justify-center"
                    >
                      {icon}
                      <span className="absolute -top-9 right-0 px-3 py-2 text-xs text-white bg-gray-700 rounded shadow-md opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition duration-200 whitespace-nowrap">
                        {tooltip}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div
                className={`fixed inset-0 z-40 flex justify-end bg-black/30 backdrop-blur-sm lg:hidden transition-all duration-500 ease-in-out ${
                  mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <div
                  className={`w-3/4 max-w-xs h-full shadow-2xl p-6 flex flex-col items-start space-y-4 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                  }`}
                  style={{
                    backgroundColor: theme["--card"],
                    color: theme["--card-text"],
                    borderLeft: `1px solid ${theme["--border"]}`,
                  }}
                  onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
                >
                  <div className="flex items-center justify-between p-3 w-full border-b">
                    <Link href="/">
                      <Image
                        src={logo}
                        alt="Logo"
                        width={150}
                        height={60}
                        className={`
                          ${
                            logoSize === 2
                              ? "w-24"
                              : logoSize === 4
                              ? "w-28"
                              : logoSize === 6
                              ? "w-32"
                              : "w-20"
                          } 
                        object-contain`}
                      />
                    </Link>
                    <button
                      onClick={() => setMobileOpen(false)}
                      className="self-center text-2xl font-bold hover:scale-110 transition-transform"
                      style={{ color: theme["--card-text"] }}
                    >
                      ✕
                    </button>
                  </div>

                  {/* Navbar Items */}
                  {navbarItems.map((item) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1"
                      style={{ color: theme["--card-text"] }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              {/* {mobileOpen && (
                <div
                  className="absolute top-10 py-5 w-full flex flex-col items-center justify-center mt-3 space-y-2 lg:hidden backdrop-blur-md"
                  style={{
                    backgroundColor: `${theme["--card"]}50`,
                    color: theme["--card-text"],
                  }}
                >
                  {navbarItems.map((item) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline px-2 py-1 font-semibold"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )} */}
            </div>

            {/* ================= Desktop Navbar ================= */}
            <div className="lg:flex hidden items-center justify-between">
              <div className="flex items-center justify-center gap-3">
                <div className="relative group cursor-pointer">
                  <Image
                    src={logo}
                    alt="Logo"
                    width={150}
                    height={60}
                    className={`
                      ${
                        logoSize === 2
                          ? "w-24"
                          : logoSize === 4
                          ? "w-28"
                          : logoSize === 6
                          ? "w-32"
                          : "w-20"
                      } 
                    object-contain`}
                    onClick={() => setIsImageModalOpen(true)}
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"
                    onClick={() => setIsImageModalOpen(true)}
                  >
                    <img
                      src="/images/upload-icon.png"
                      alt="Upload"
                      className="w-10"
                    />
                  </div>
                </div>
                {businessName.visibility && (
                  <div className="relative group">
                    <p
                      className="text-xl lg:text-2xl font-bold uppercase border border-transparent hover:border-dashed group-hover:border-white"
                      onClick={() => handleEditClick("businessName")}
                      dangerouslySetInnerHTML={{ __html: businessName.title }}
                    />
                    <SquarePen
                      size={24}
                      className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("businessName")}
                    />
                  </div>
                )}
              </div>

              <ul className="flex gap-5">
                {navbarItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={baseUrlPath + item.href}
                      className={`hover:underline ${
                        pathname === baseUrlPath + item.href
                          ? "font-bold"
                          : "font-semibold"
                      }`}
                      style={{
                        color:
                          pathname === baseUrlPath + item.href
                            ? theme["--navbar-active-text"]
                            : "",
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-center gap-2">
                
                {/* Call Button */}
                {callUs.visibility && (
                  <button
                    className="flex items-center text-white px-4 py-2 gap-2 rounded-lg shadow-md transition"
                    style={{
                      backgroundColor: theme["--button-bg"],
                      color: theme["--button-text"],
                    }}
                    onClick={() => setIsCallUsModalOpen(true)}
                  >
                    <Phone size={18} />
                    <span className="font-semibold">{callUs.title}</span>
                  </button>
                )}

                {/* Controls */}
                <div className="flex items-center justify-center">
                  {[
                    {
                      icon: <RotateCw size={15} />,
                      tooltip: "Regenerate new design",
                      onClick: regenerate,
                    },
                    {
                      icon: <SquarePen size={15} />,
                      tooltip: "Edit",
                      onClick: () => setNavbarEdit(true),
                    },
                  ].map(({ icon, tooltip, onClick }, idx) => (
                    <button
                      key={idx}
                      onClick={onClick}
                      className="relative text-white text-[.8rem] sm:text-[.9rem] px-2 py-2 shadow-lg bg-fuviiblue hover:bg-blue-700 transition cursor-pointer group flex items-center justify-center"
                    >
                      {icon}
                      <span className="absolute -top-9 right-0 px-3 py-2 text-xs text-white bg-gray-700 rounded shadow-md opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition duration-200 whitespace-nowrap">
                        {tooltip}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        </header>
      )}

      {layout === 2 && (
        <header
          style={{
            backgroundColor: "transparent",
            borderColor: theme["--border"],
          }}
          className="sticky top-23 sm:top-14 z-40"
        >
          <nav className="w-[95%] mx-auto">
            {/* ================= Mobile Navbar ================= */}
            <div
              className="relative flex lg:hidden items-center justify-between py-3"
              style={{
                backgroundColor: theme["--navbar-bg"],
                color: theme["--navbar-text"],
              }}
            >
              {/* Floating menu toggle (left) */}
              <div className="flex items-center justify-between w-full px-5">
                <div className="flex items-center justify-center gap-1">
                  <button
                    className="cursor-pointer bg-white/20 text-white backdrop-blur-md p-2 shadow-lg"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    style={{ color: theme["--navbar-text"] }}
                  >
                    {mobileOpen ? <X /> : <Menu />}
                  </button>
                  <div className="bg-fuviiblue">
                    {[
                      {
                        icon: <RotateCw size={16} />,
                        tooltip: "Regenerate new design",
                        onClick: regenerate,
                      },
                      {
                        icon: <SquarePen size={16} />,
                        tooltip: "Edit",
                        onClick: () => setNavbarEdit(true),
                      },
                    ].map(({ icon, tooltip, onClick }, idx) => (
                      <button
                        key={idx}
                        onClick={onClick}
                        className="relative hover:bg-blue-700 text-white p-2 transition group"
                      >
                        {icon}
                        <span className="absolute -top-7 left-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                          {tooltip}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Logo in center */}
                <div className="relative group cursor-pointer">
                  <Image
                    src={logo}
                    alt="Logo"
                    width={150}
                    height={60}
                    className={`
                      ${
                        logoSize === 2
                          ? "w-24"
                          : logoSize === 4
                          ? "w-28"
                          : logoSize === 6
                          ? "w-32"
                          : "w-20"
                      } 
                    object-contain`}
                    onClick={() => setIsImageModalOpen(true)}
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"
                    onClick={() => setIsImageModalOpen(true)}
                  >
                    <img
                      src="/images/upload-icon.png"
                      alt="Upload"
                      className="w-10"
                    />
                  </div>
                </div>

                {/* Call button on right */}
                {callUs.visibility && (
                  <button
                    className="p-2 shadow-lg transition border"
                    style={{
                      backgroundColor: theme["--button-bg"],
                      color: theme["--button-text"],
                    }}
                    onClick={() => setIsCallUsModalOpen(true)}
                  >
                    <Phone size={18} />
                  </button>
                )}
              </div>
              <div
                className={`fixed inset-0 z-40 flex justify-end bg-black/30 backdrop-blur-sm lg:hidden transition-all duration-500 ease-in-out ${
                  mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <div
                  className={`w-3/4 max-w-xs h-full shadow-2xl p-6 flex flex-col items-start space-y-4 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                  }`}
                  style={{
                    backgroundColor: theme["--card"],
                    color: theme["--card-text"],
                    borderLeft: `1px solid ${theme["--border"]}`,
                  }}
                  onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
                >
                  <div className="flex items-center justify-between p-3 w-full border-b">
                    <Link href="/">
                      <Image
                        src={logo}
                        alt="Logo"
                        width={150}
                        height={60}
                        className={`
                          ${
                            logoSize === 2
                              ? "w-24"
                              : logoSize === 4
                              ? "w-28"
                              : logoSize === 6
                              ? "w-32"
                              : "w-20"
                          } 
                        object-contain`}
                      />
                    </Link>
                    <button
                      onClick={() => setMobileOpen(false)}
                      className="self-center text-2xl font-bold hover:scale-110 transition-transform"
                      style={{ color: theme["--card-text"] }}
                    >
                      ✕
                    </button>
                  </div>

                  {/* Navbar Items */}
                  {navbarItems.map((item) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1"
                      style={{ color: theme["--card-text"] }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              {/* {mobileOpen && (
                <div
                  className="absolute top-12 w-full flex flex-col items-center justify-center mt-4 space-y-3 lg:hidden backdrop-blur-md shadow-lg py-3"
                  style={{
                    backgroundColor: `${theme["--card"]}50`,
                    color: theme["--card-text"],
                  }}
                >
                  {navbarItems.map((item) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-2 rounded-md hover:bg-gray-100 w-full text-center transition font-semibold"
                    >
                      {item.label}
                    </Link>
                  ))}

                </div>
              )} */}
            </div>

            {/* ================= Desktop Navbar ================= */}
            <div
              className="hidden lg:flex items-center justify-between backdrop-blur-md shadow-lg px-6 py-3"
              style={{
                backgroundColor: theme["--navbar-bg"],
                color: theme["--navbar-text"],
              }}
            >
              {/* Logo left */}
              <div className="flex items-center justify-center gap-4">
                <div className="relative group cursor-pointer">
                  <Image
                    src={logo}
                    alt="Logo"
                    width={150}
                    height={60}
                    className={`
                      ${
                        logoSize === 2
                          ? "w-24"
                          : logoSize === 4
                          ? "w-28"
                          : logoSize === 6
                          ? "w-32"
                          : "w-20"
                      } 
                    object-contain`}
                    onClick={() => setIsImageModalOpen(true)}
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"
                    onClick={() => setIsImageModalOpen(true)}
                  >
                    <img
                      src="/images/upload-icon.png"
                      alt="Upload"
                      className="w-10"
                    />
                  </div>
                </div>
                {businessName.visibility && (
                  <div className="relative group">
                    <p
                      className="text-xl lg:text-2xl font-bold uppercase border border-transparent hover:border-dashed group-hover:border-white"
                      onClick={() => handleEditClick("businessName")}
                      dangerouslySetInnerHTML={{ __html: businessName.title }}
                    />
                    <SquarePen
                      size={24}
                      className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("businessName")}
                    />
                  </div>
                )}
              </div>

              {/* Centered nav links */}
              <ul className="flex gap-3 xl:gap-5 text-lg font-medium">
                {navbarItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={baseUrlPath + item.href}
                      className={`px-2 py-1 rounded-md transition ${
                        pathname === baseUrlPath + item.href
                          ? "bg-orange-500 text-white shadow-md font-bold"
                          : "hover:text-orange-600 font-semibold"
                      }`}
                      style={{
                        color:
                          pathname === baseUrlPath + item.href
                            ? theme["--navbar-active-text"]
                            : theme["--navbar-text"],
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Right controls */}
              <div className="flex items-center gap-3">
                {/* Call button */}
                {callUs.visibility && (
                  <button
                    className="flex items-center gap-2 px-4 py-2 shadow-md transition font-semibold border"
                    style={{
                      backgroundColor: theme["--button-bg"],
                      color: theme["--button-text"],
                    }}
                    onClick={() => setIsCallUsModalOpen(true)}
                  >
                    <Phone size={18} />
                    <span>{callUs.title}</span>
                  </button>
                )}

                {/* Controls */}
                <div className="bg-fuviiblue flex">
                  {[
                    {
                      icon: <RotateCw size={16} />,
                      tooltip: "Regenerate new design",
                      onClick: regenerate,
                    },
                    {
                      icon: <SquarePen size={16} />,
                      tooltip: "Edit",
                      onClick: () => setNavbarEdit(true),
                    },
                  ].map(({ icon, tooltip, onClick }, idx) => (
                    <button
                      key={idx}
                      onClick={onClick}
                      className="relative hover:bg-blue-700 text-white p-2 transition group"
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
          </nav>
        </header>
      )}

      {layout === 3 && (
        <header
          style={{ backgroundColor: "transparent" }}
          className="sticky top-23 sm:top-14 z-40"
        >
          <nav className="w-[95%] mx-auto">
            {/* ================= Mobile Navbar ================= */}
            <div
              className="relative flex lg:hidden items-center justify-between py-3 rounded-full"
              style={{
                backgroundColor: theme["--navbar-bg"],
                color: theme["--navbar-text"],
              }}
            >
              {/* Floating menu toggle (left) */}
              <div className="flex items-center justify-between w-full px-5">
                <div className="flex items-center justify-center gap-1">
                  <button
                    className="cursor-pointer bg-white/20 text-white backdrop-blur-md p-2 rounded-full shadow-lg"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    style={{ color: theme["--navbar-text"] }}
                  >
                    {mobileOpen ? <X /> : <Menu />}
                  </button>
                  <div className="bg-fuviiblue">
                    {[
                      {
                        icon: <RotateCw size={16} />,
                        tooltip: "Regenerate new design",
                        onClick: regenerate,
                      },
                      {
                        icon: <SquarePen size={16} />,
                        tooltip: "Edit",
                        onClick: () => setNavbarEdit(true),
                      },
                    ].map(({ icon, tooltip, onClick }, idx) => (
                      <button
                        key={idx}
                        onClick={onClick}
                        className="relative hover:bg-blue-700 text-white p-2 transition group"
                      >
                        {icon}
                        <span className="absolute -top-7 left-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                          {tooltip}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Logo in center */}
                <div className="relative group cursor-pointer">
                  <Image
                    src={logo}
                    alt="Logo"
                    width={150}
                    height={60}
                    className={`
                      ${
                        logoSize === 2
                          ? "w-24"
                          : logoSize === 4
                          ? "w-28"
                          : logoSize === 6
                          ? "w-32"
                          : "w-20"
                      } 
                    object-contain`}
                    onClick={() => setIsImageModalOpen(true)}
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"
                    onClick={() => setIsImageModalOpen(true)}
                  >
                    <img
                      src="/images/upload-icon.png"
                      alt="Upload"
                      className="w-10"
                    />
                  </div>
                </div>

                {/* Call button on right */}
                {callUs.visibility && (
                  <button
                    className="p-2 rounded-full shadow-lg transition border"
                    style={{
                      backgroundColor: theme["--button-bg"],
                      color: theme["--button-text"],
                    }}
                    onClick={() => setIsCallUsModalOpen(true)}
                  >
                    <Phone size={18} />
                  </button>
                )}
              </div>
              <div
                className={`fixed inset-0 z-40 flex justify-end bg-black/30 backdrop-blur-sm lg:hidden transition-all duration-500 ease-in-out ${
                  mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <div
                  className={`w-3/4 max-w-xs h-full shadow-2xl p-6 flex flex-col items-start space-y-4 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                  }`}
                  style={{
                    backgroundColor: theme["--card"],
                    color: theme["--card-text"],
                    borderLeft: `1px solid ${theme["--border"]}`,
                  }}
                  onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
                >
                  <div className="flex items-center justify-between p-3 w-full border-b">
                    <Link href="/">
                      <Image
                        src={logo}
                        alt="Logo"
                        width={150}
                        height={60}
                        className={`
                          ${
                            logoSize === 2
                              ? "w-24"
                              : logoSize === 4
                              ? "w-28"
                              : logoSize === 6
                              ? "w-32"
                              : "w-20"
                          } 
                        object-contain`}
                      />
                    </Link>
                    <button
                      onClick={() => setMobileOpen(false)}
                      className="self-center text-2xl font-bold hover:scale-110 transition-transform"
                      style={{ color: theme["--card-text"] }}
                    >
                      ✕
                    </button>
                  </div>

                  {/* Navbar Items */}
                  {navbarItems.map((item) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1"
                      style={{ color: theme["--card-text"] }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              {/* {mobileOpen && (
                <div
                  className="absolute top-12 w-full flex flex-col items-center justify-center mt-4 space-y-3 lg:hidden backdrop-blur-md rounded-4xl shadow-lg py-3"
                  style={{
                    backgroundColor: `${theme["--card"]}50`,
                    color: theme["--card-text"],
                  }}
                >
                  <div className="pt-5 flex items-center justify-center gap-3">
                    <div className="relative group">
                      <p
                        className={`${!isbusinessName && "line-through text-gray-400"} text-2xl lg:text-3xl font-bold uppercase border border-transparent hover:border-dashed group-hover:border-white`}
                        onClick={() => isbusinessName && handleEditClick("businessName")}
                        dangerouslySetInnerHTML={{ __html: businessName }}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() => handleEditClick("businessName")}
                      />
                    </div>
                    <div
                      className="flex items-center justify-center cursor-pointer bg-red-500 p-1 rounded-md text-white"
                      onClick={() => setIsbusinessName(!isbusinessName)}
                    >
                      <Trash2 size={16} />
                    </div>
                  </div>
                  {navbarItems.map((item) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-2 rounded-md hover:bg-gray-100 w-full text-center transition font-semibold"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )} */}
            </div>

            {/* ================= Desktop Navbar ================= */}
            <div
              className="hidden lg:flex items-center justify-between backdrop-blur-md rounded-full shadow-lg px-6 py-3"
              style={{
                backgroundColor: theme["--navbar-bg"],
                color: theme["--navbar-text"],
              }}
            >
              {/* Logo left */}
              <div className="flex items-center justify-center gap-3">
                <div className="relative group cursor-pointer">
                  <Image
                    src={logo}
                    alt="Logo"
                    width={150}
                    height={60}
                    className={`
                      ${
                        logoSize === 2
                          ? "w-24"
                          : logoSize === 4
                          ? "w-28"
                          : logoSize === 6
                          ? "w-32"
                          : "w-20"
                      } 
                    object-contain`}
                    onClick={() => setIsImageModalOpen(true)}
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"
                    onClick={() => setIsImageModalOpen(true)}
                  >
                    <img
                      src="/images/upload-icon.png"
                      alt="Upload"
                      className="w-10"
                    />
                  </div>
                </div>
                {businessName.visibility && (
                  <div className="relative group">
                    <p
                      className="text-xl lg:text-2xl font-bold uppercase border border-transparent hover:border-dashed group-hover:border-white"
                      onClick={() => handleEditClick("businessName")}
                      dangerouslySetInnerHTML={{ __html: businessName.title }}
                    />
                    <SquarePen
                      size={24}
                      className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("businessName")}
                    />
                  </div>
                )}
              </div>

              {/* Centered nav links */}
              <ul className="flex gap-3 xl:gap-5 text-lg font-medium">
                {navbarItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={baseUrlPath + item.href}
                      className={`py-1 rounded-md transition ${
                        pathname === baseUrlPath + item.href
                          ? "bg-orange-500 text-white shadow-md font-bold"
                          : "hover:text-orange-600 font-semibold"
                      }`}
                      style={{
                        color:
                          pathname === baseUrlPath + item.href
                            ? theme["--navbar-active-text"]
                            : theme["--navbar-text"],
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Right controls */}
              <div className="flex items-center gap-3">
                
                {/* Call button */}
                {callUs.visibility && (
                  <button
                    className="flex items-center gap-2 px-3 py-2 rounded-full shadow-md transition font-semibold border"
                    style={{
                      backgroundColor: theme["--button-bg"],
                      color: theme["--button-text"],
                    }}
                    onClick={() => setIsCallUsModalOpen(true)}
                  >
                    <Phone size={18} />
                    <span>{callUs.title}</span>
                  </button>
                )}

                {/* Controls */}
                <div className="bg-fuviiblue flex">
                  {[
                    {
                      icon: <RotateCw size={16} />,
                      tooltip: "Regenerate new design",
                      onClick: regenerate,
                    },
                    {
                      icon: <SquarePen size={16} />,
                      tooltip: "Edit",
                      onClick: () => setNavbarEdit(true),
                    },
                  ].map(({ icon, tooltip, onClick }, idx) => (
                    <button
                      key={idx}
                      onClick={onClick}
                      className="relative hover:bg-blue-700 text-white p-2 transition group"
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
          </nav>
        </header>
      )}

      {layout === 4 && (
        <header
          style={{
            backgroundColor: isScrolled ? theme["--navbar-bg"] : "transparent",
          }}
          className="fixed top-23 sm:top-14 w-full mx-auto z-40 transition-all duration-500"
        >
          <nav className="w-full mx-auto sticky top-0">
            {/* ================= Mobile Navbar ================= */}
            <div
              className="relative flex lg:hidden items-center justify-between py-5"
              style={{ color: theme["--navbar-text"] }}
            >
              {/* Floating menu toggle (left) */}
              <div className="flex items-center justify-between w-full px-5">
                <div className="flex items-center justify-center gap-1">
                  <button
                    className="cursor-pointer backdrop-blur-md p-2 rounded-full border border-white/20 shadow-lg"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    style={{
                      backgroundColor: theme["--button-bg"],
                      color: theme["--button-text"],
                    }}
                  >
                    {mobileOpen ? <X /> : <Menu />}
                  </button>
                  <div className="bg-fuviiblue">
                    {[
                      {
                        icon: <RotateCw size={16} />,
                        tooltip: "Regenerate new design",
                        onClick: regenerate,
                      },
                      {
                        icon: <SquarePen size={16} />,
                        tooltip: "Edit",
                        onClick: () => setNavbarEdit(true),
                      },
                    ].map(({ icon, tooltip, onClick }, idx) => (
                      <button
                        key={idx}
                        onClick={onClick}
                        className="relative hover:bg-blue-700 text-white p-2 transition group"
                      >
                        {icon}
                        <span className="absolute -top-7 left-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                          {tooltip}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Logo in center */}
                <div className="relative group cursor-pointer">
                  <Image
                    src={logo}
                    alt="Logo"
                    width={150}
                    height={60}
                    className={`
                      ${
                        logoSize === 2
                          ? "w-24"
                          : logoSize === 4
                          ? "w-28"
                          : logoSize === 6
                          ? "w-32"
                          : "w-20"
                      } 
                    object-contain`}
                    onClick={() => setIsImageModalOpen(true)}
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"
                    onClick={() => setIsImageModalOpen(true)}
                  >
                    <img
                      src="/images/upload-icon.png"
                      alt="Upload"
                      className="w-10"
                    />
                  </div>
                </div>

                {/* Call button on right */}
                {callUs.visibility && (
                  <button
                    className="p-2 rounded-full shadow-lg transition border"
                    style={{
                      backgroundColor: theme["--button-bg"],
                      color: theme["--button-text"],
                    }}
                    onClick={() => setIsCallUsModalOpen(true)}
                  >
                    <Phone size={18} />
                  </button>
                )}
              </div>
              <div
                className={`fixed inset-0 z-40 flex justify-end bg-black/30 backdrop-blur-sm lg:hidden transition-all duration-500 ease-in-out ${
                  mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <div
                  className={`w-3/4 max-w-xs h-full shadow-2xl p-6 flex flex-col items-start space-y-4 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                  }`}
                  style={{
                    backgroundColor: theme["--card"],
                    color: theme["--card-text"],
                    borderLeft: `1px solid ${theme["--border"]}`,
                  }}
                  onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
                >
                  <div className="flex items-center justify-between p-3 w-full border-b">
                    <Link href="/">
                      <Image
                        src={logo}
                        alt="Logo"
                        width={150}
                        height={60}
                        className={`
                          ${
                            logoSize === 2
                              ? "w-24"
                              : logoSize === 4
                              ? "w-28"
                              : logoSize === 6
                              ? "w-32"
                              : "w-20"
                          } 
                        object-contain`}
                      />
                    </Link>
                    <button
                      onClick={() => setMobileOpen(false)}
                      className="self-center text-2xl font-bold hover:scale-110 transition-transform"
                      style={{ color: theme["--card-text"] }}
                    >
                      ✕
                    </button>
                  </div>

                  {/* Navbar Items */}
                  {navbarItems.map((item) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1"
                      style={{ color: theme["--card-text"] }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              {/* {mobileOpen && (
                <div
                  className="absolute top-14 left-1/2 -translate-x-1/2 w-[95%] mx-auto flex flex-col items-center justify-center mt-4 space-y-3 lg:hidden backdrop-blur-md rounded-4xl shadow-lg px-5 py-3"
                  style={{
                    backgroundColor: `${theme["--card"]}50`,
                    color: theme["--card-text"],
                  }}
                >
                  {navbarItems.map((item) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-2 rounded-md hover:bg-gray-100 w-full text-center transition font-semibold"
                    >
                      {item.label}
                    </Link>
                  ))}

                </div>
              )} */}
            </div>

            {/* ================= Desktop Navbar ================= */}
            <div
              className="hidden lg:flex items-center justify-between p-5 w-full"
              style={{
                // color: isScrolled ? theme["--navbar-text"] : theme["--text"],
                color: isScrolled ? theme["--navbar-text"] : "#4FA59E",
              }}
            >
              {/* Logo left */}
              <div className="flex items-center justify-center gap-3">
                <div className="relative group cursor-pointer ">
                  <Image
                    src={logo}
                    alt="Logo"
                    width={150}
                    height={60}
                    className={`
                      ${
                        logoSize === 2
                          ? "w-24"
                          : logoSize === 4
                          ? "w-28"
                          : logoSize === 6
                          ? "w-32"
                          : "w-20"
                      } 
                    object-contain`}
                    onClick={() => setIsImageModalOpen(true)}
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"
                    onClick={() => setIsImageModalOpen(true)}
                  >
                    <img
                      src="/images/upload-icon.png"
                      alt="Upload"
                      className="w-10"
                    />
                  </div>
                </div>
                {businessName.visibility && (
                  <div className="relative group">
                    <p
                      className="text-xl lg:text-2xl font-bold uppercase border border-transparent hover:border-dashed group-hover:border-white"
                      onClick={() => handleEditClick("businessName")}
                      dangerouslySetInnerHTML={{ __html: businessName.title }}
                    />
                    <SquarePen
                      size={24}
                      className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                      onClick={() => handleEditClick("businessName")}
                    />
                  </div>
                )}
              </div>

              {/* Centered nav links */}
              <ul className="flex text-lg font-medium gap-4">
                {navbarItems.map((item) => {
                  const fullPath = normalize(baseUrlPath + item.href);
                  const currentPath = normalize(pathname);
                  const isActive =
                    currentPath === fullPath ||
                    (item.href === "/" && currentPath === "");
                  return (
                    <li key={item.href}>
                      <Link
                        href={fullPath || "/"}
                        className={`py-2 rounded-full transition flex items-center justify-center ${
                          isActive
                            ? "px-6 bg-white text-black rounded-full"
                            : "hover:text-white/50"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Right controls */}
              <div className="flex items-center gap-3">
                
                {/* Call button */}
                {callUs.visibility && (
                  <button
                    className="flex items-center gap-2 px-4 py-2 rounded-full shadow-md transition font-semibold border"
                    style={{
                      backgroundColor: theme["--button-bg"],
                      color: theme["--button-text"],
                    }}
                    onClick={() => setIsCallUsModalOpen(true)}
                  >
                    <Phone size={18} />
                    <span>{callUs.title}</span>
                  </button>
                )}

                {/* Controls */}
                <div className="bg-fuviiblue flex">
                  {[
                    {
                      icon: <RotateCw size={16} />,
                      tooltip: "Regenerate new design",
                      onClick: regenerate,
                    },
                    {
                      icon: <SquarePen size={16} />,
                      tooltip: "Edit",
                      onClick: () => setNavbarEdit(true),
                    },
                  ].map(({ icon, tooltip, onClick }, idx) => (
                    <button
                      key={idx}
                      onClick={onClick}
                      className="relative hover:bg-blue-700 text-white p-2 transition group"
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
          </nav>
        </header>
      )}

      {/* === Sidebar edit === */}
      <>
        <div
          className={`fixed inset-0 transition-opacity z-50 bg-black/40 ${
            navbarEdit ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
          onClick={() => setNavbarEdit(false)}
        />
        <div
          className={`fixed top-0 right-0 h-full overflow-y-auto bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 w-64 sm:w-96 rounded-l-xl pb-10 ${
            navbarEdit ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="w-full py-5 pt-7 pl-5 bg-gray-200 text-black flex items-start justify-between px-5">
            <p className="text-xl font-semibold">Edit navbar</p>
            <button onClick={() => setNavbarEdit(false)}>
              <X />
            </button>
          </div>

          <div className="px-5 mt-6">
            <div className="flex flex-col gap-3 p-3 rounded-xl shadow-sm w-full max-w-md border border-gray-400">
              <div className="flex items-center justify-between w-full gap-1 mt-3">
                <span className="font-semibold">Change Business Logo</span>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-600">Logo</label>
                <div
                  className="p-2 border border-gray-400 rounded-2xl cursor-pointer text-sm"
                  onClick={() => setIsImageModalOpen(true)}
                >Upload logo..</div>
              </div>
              <div className="w-full flex justify-end mt-2">
                <button
                  onClick={handleBusinessNameSave}
                  className="bg-fuviiblue hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-colors"
                >
                  Save
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 p-5">
            {navbarItems.map((item, index) => (
              <div
                key={item.href}
                className="flex flex-col items-center bg-gray-100 text-black p-2 rounded"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-semibold">{item.label}</span>
                  <div className="flex gap-3">
                    <button onClick={() => moveItem(index, "up")}>
                      <ArrowUp size={16} />
                    </button>
                    <button onClick={() => moveItem(index, "down")}>
                      <ArrowDown size={16} />
                    </button>
                    <button onClick={() => deleteItem(index)}>
                      <Trash2 size={16} />
                    </button>
                    <button
                      onClick={() =>
                        setEditingIndex(editingIndex === index ? null : index)
                      }
                    >
                      <Settings size={16} />
                    </button>
                  </div>
                </div>

                {/* Dropdown editor */}
                {editingIndex === index && (
                  <div className="mt-2 flex flex-col gap-2 bg-white border p-2 rounded shadow-sm w-full">
                    <div className="flex flex-col gap-1">
                      <p className="text-sm">Menu display name</p>
                      <input
                        type="text"
                        value={item.label}
                        onChange={(e) =>
                          handleChange(index, "label", e.target.value)
                        }
                        className="border px-2 py-1 rounded"
                        placeholder="Enter page title"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <p className="text-sm">Page Title</p>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) =>
                          handleChange(index, "title", e.target.value)
                        }
                        className="border px-2 py-1 rounded"
                        placeholder="Enter page title"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <p className="text-sm">
                        Meta / Page Description (optional)
                      </p>
                      <textarea
                        value={item.description}
                        onChange={(e) =>
                          handleChange(index, "description", e.target.value)
                        }
                        className="border px-2 py-1 rounded min-h-[80px] resize-y"
                        placeholder="Enter page description"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <p className="text-sm">Meta / Page Keywords (optional)</p>
                      <textarea
                        value={item.keywords}
                        onChange={(e) =>
                          handleChange(index, "keywords", e.target.value)
                        }
                        className="border px-2 py-1 rounded min-h-[60px] resize-y"
                        placeholder="Enter keywords (comma separated)"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {deletedItems?.length > 0 && (
            <div className="px-2 pb-3">
              {deletedItems
                .filter(
                  (item) =>
                    navbarItems.findIndex((n) => n.href == item.href) < 0
                )
                .map((item, index) => (
                  <div
                    key={item.href}
                    className="flex justify-between items-center bg-red-100 text-black p-2 rounded m-3"
                  >
                    <span className="font-semibold">{item.label}</span>
                    <div className="flex gap-3">
                      <button
                        onClick={() => restoreItem(index)}
                        className="text-green-500 font-semibold flex items-center justify-center"
                      >
                        <p>Add</p>
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}

          <div className="px-5">
            <div className="flex flex-col gap-3 p-3 rounded-xl shadow-sm w-full max-w-md border border-gray-400">
              <div className="flex items-center justify-between w-full">
                <span className="font-semibold text-gray-800">Enable Call Us</span>
                <button
                  onClick={handleCallUsToggle}
                  className={`w-12 h-7 rounded-full transition-colors duration-300 ${
                    callUs.visibility ? "bg-fuviiblue" : "bg-gray-400"
                  }`}
                >
                  <div
                    className={`h-5 w-5 bg-white rounded-full transition-transform duration-300 transform ${
                      callUs.visibility ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-600">Title</label>
                <input
                  type="text"
                  value={tempTitle}
                  onChange={(e) => setTempTitle(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-fuviiblue"
                  placeholder="Enter title (e.g., Call Us)"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-600">Phone Number</label>
                <input
                  type="text"
                  value={tempNumber}
                  onChange={(e) => setTempNumber(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-fuviiblue"
                  placeholder="Enter phone number"
                />
              </div>
              <div className="w-full flex justify-end mt-2">
                <button
                  onClick={handleCallUsSave}
                  className="bg-fuviiblue hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-colors"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
          
          <div className="px-5 mt-6">
            <div className="flex flex-col gap-3 p-3 rounded-xl shadow-sm w-full max-w-md border border-gray-400">
              <div className="flex items-center justify-between w-full gap-1 mt-3">
                <span className="font-semibold">Show Business Name</span>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={handleBusinessNameToggle}
                    className={`w-12 h-7 rounded-full transition-colors duration-300 ${
                      businessName.visibility ? "bg-fuviiblue" : "bg-gray-400"
                    }`}
                  >
                    <div
                      className={`h-5 w-5 bg-white rounded-full transition-transform duration-300 transform ${
                        businessName.visibility ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-600">Title</label>
                <input
                  type="text"
                  value={tempBusinessName}
                  onChange={(e) => setTempBusinessName(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-fuviiblue"
                  placeholder="Enter title (e.g., Call Us)"
                />
              </div>
              <div className="w-full flex justify-end mt-2">
                <button
                  onClick={handleBusinessNameSave}
                  className="bg-fuviiblue hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-colors"
                >
                  Save
                </button>
              </div>
            </div>
          </div>

        </div>
      </>

      {showModalForTheme && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white p-10 rounded-xl shadow-2xl w-80 sm:w-96 max-h-[80vh] overflow-hidden transition-transform transform">
            <h2 className="text-lg font-semibold mb-4 text-center">
              Generated a theme from this image
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:px-4 relative max-h-[50vh] pr-2 sm:pr-3 md:pr-5 overflow-y-auto">
              {Object.entries(extractedColors).map(([key, value]) => {
                // Convert "--navbar-bg" → "Navbar BG"
                const label = key
                  .replace(/^--/, "") // remove leading --
                  .split("-") // split words
                  .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize
                  .join(" ");

                return (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-3"
                  >
                    <label className="text-sm sm:text-md font-semibold">
                      {label}:
                    </label>

                    <div
                      className="w-7 h-7 sm:w-10 sm:h-10 rounded-full border shadow-sm hover:scale-105 transition-transform"
                      style={{ backgroundColor: value as string }}
                      title={`${label}: ${value}`}
                      onClick={() =>
                        navigator.clipboard.writeText(value as string)
                      } // copy hex
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => {
                  setShowModalForTheme(false);
                  setApplyImageTheme(false);
                }}
                className="px-3 py-2 rounded-md text-sm font-semibold bg-gray-300 hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setApplyImageTheme(true);
                  setShowModalForTheme(false);
                }}
                className="px-3 py-2 rounded-md text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Apply This Theme
              </button>
            </div>
          </div>
        </div>
      )}

      {isCallUsModalOpen && (
        <div className="flex flex-col gap-7">
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white p-10 rounded-xl shadow-2xl w-80 sm:w-96 max-h-[80vh] overflow-hidden transition-transform transform">
              <h2 className="text-lg font-semibold mb-4 text-center">
                Edit Call Us Button
              </h2>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="font-semibold">Button Title:</label>
                  <input
                    type="text"
                    value={callUs.title}
                    onChange={(e) =>
                      setCallUs({ ...callUs, title: e.target.value })
                    }
                    className="w-full border px-3 py-2 rounded"
                    placeholder="Enter button title"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-semibold">Phone Number:</label>
                  <input
                    type="text"
                    value={callUs.number}
                    onChange={(e) =>
                      setCallUs({ ...callUs, number: e.target.value })
                    }
                    className="w-full border px-3 py-2 rounded"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setIsCallUsModalOpen(false)}
                  className="px-3 py-2 rounded-md text-sm font-semibold bg-gray-300 hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setIsCallUsModalOpen(false)}
                  className="px-3 py-2 rounded-md text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={
          editingField === "phone"
            ? phone
            : editingField === "businessName"
            ? businessName.title
            : ""
        }
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(logo) => {
          setLogo(logo);
          handleImageColorTheme(logo);
        }}
      />
    </>
  );
}
