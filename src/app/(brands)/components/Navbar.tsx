"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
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
import axios from "axios";
import Link from "next/link";

export default function Navbar(payload: { slug: string }) {
  // ===== Hooks & Theme =====
  const pathname = usePathname();

  // ===== States =====
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logo, setLogo] = useState("");
  const [layout, setLayout] = useState<number>();
  const [callUs, setCallUs] = useState<{
    number: string;
    title: string;
  }>({
    number: "",
    title: "",
  });
  const [navbarItems, setNavbarItems] = useState<
    {
      label: string;
      href: string;
    }[]
  >([]);
  const handleChange = (
    index: number,
    field: "label" | "href",
    value: string
  ) => {
    const updatedItems = [...navbarItems];
    updatedItems[index][field] = value;
    setNavbarItems(updatedItems);
  };

  const [deletedItems, setDeletedItems] = useState<
    { href: string; label: string }[]
  >([]);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function fetchHighlightsData() {
    try {
      const res = await axios.post(
        "https://api.fuvii.com/website/content/get",
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const navbardata = res.data.find(
        (section: any) => section.sectionName === "navbardata"
      );

      if (navbardata) {
        setLayout(navbardata.layout);
        setLogo(navbardata.logo);
        setCallUs(navbardata.callUs);
        setNavbarItems(navbardata.navbarItems);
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
    fetchHighlightsData();
  }, []);

  // =========================================================
  // ======================== RETURN =========================
  // =========================================================

  return (
    <>
      {layout === 1 && (
        <header
          className={`px-4 py-3 shadow-md sticky top-0 z-40 bg-[var(--navbar-bg)] text-[var(--navbar-text)]`}
        >
          <nav className="container mx-auto mt-2 w-full">
            {/* ================= Mobile Navbar ================= */}
            <div className="flex lg:hidden items-center justify-between">
              <button className="focus:outline-none">
                <Image
                  src={logo}
                  alt="Logo"
                  width={120}
                  height={50}
                  className="h-10 sm:h-12 lg:h-14 object-cover"
                />
              </button>
              <div className="flex items-center gap-3">
                {/* Call Button */}
                <a
                  href={`tel:${callUs.number}`}
                  className="flex items-center justify-center px-3 py-2 gap-1 rounded-lg shadow-md transition bg-[var(--button-bg)] text-[var(--button-text)] "
                >
                  <Phone size={18} />
                  <span className="font-semibold">{callUs.title}</span>
                </a>

                {/* Mobile Menu Toggle */}
                <button
                  className="cursor-pointer"
                  onClick={() => setMobileOpen((prev) => !prev)}
                >
                  {mobileOpen ? <X /> : <Menu />}
                </button>
              </div>
            </div>

            {mobileOpen && (
              <div className="flex flex-col items-center justify-center mt-3 space-y-2 lg:hidden">
                {navbarItems.map((item) => (
                  <Link
                    key={item.href}
                    href={`/${payload.slug}${item.href}`}
                    className="hover:underline px-2 py-1"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}

            {/* ================= Desktop Navbar ================= */}
            <div className="lg:flex hidden items-center justify-between">
              <button className="focus:outline-none">
                <Image
                  src={logo}
                  alt="Logo"
                  width={120}
                  height={50}
                  className="h-10 sm:h-12 lg:h-14 object-cover"
                />
              </button>

              <ul className="flex gap-5">
                {navbarItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={`/${payload.slug}${item.href}`}
                      className={`hover:underline ${
                        pathname === `/${payload.slug}${item.href}`
                          ? "font-semibold text-[var(--navbar-active-text)] "
                          : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-center gap-2">
                {/* Call Button */}
                <a
                  href={`tel:${callUs.number}`}
                  className="flex items-center px-4 py-2 gap-2 rounded-lg shadow-md transition bg-[var(--button-bg)] text-[var(--button-text)] "
                >
                  <Phone size={18} />
                  <span className="font-semibold">{callUs.title}</span>
                </a>
              </div>
            </div>
          </nav>
        </header>
      )}

      {layout === 2 && (
        <header className="px-4 py-4 sticky top-0 z-40 border-[var(--border)] ">
          <nav className="container mx-auto">
            {/* ================= Mobile Navbar ================= */}
            <div className="flex lg:hidden items-center justify-between px-5 py-3 rounded-xl bg-[var(--navbar-bg)] text-[var(--navbar-text)]">
              {/* Floating menu toggle (left) */}
              <button
                className="cursor-pointer bg-white/20 text-white backdrop-blur-md p-2 rounded-lg shadow-lg"
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                {mobileOpen ? <X /> : <Menu />}
              </button>

              {/* Logo in center */}
              <button className="focus:outline-none">
                <Image
                  src={logo}
                  alt="Logo"
                  width={140}
                  height={55}
                  className="h-10 object-contain"
                />
              </button>

              {/* Call button on right */}
              <a
                href={`tel:${callUs.number}`}
                className="hover:bg-green-600 p-2 rounded-full shadow-lg transition bg-[var(--button-bg)] text-[var(--button-text)]"
              >
                <Phone size={18} />
              </a>
            </div>

            {mobileOpen && (
              <div className="flex flex-col items-center justify-center mt-4 space-y-3 lg:hidden bg-white/80 backdrop-blur-md rounded-xl shadow-lg p-4">
                {navbarItems.map((item) => (
                  <Link
                    key={item.href}
                    href={`/${payload.slug}${item.href}`}
                    className="px-3 py-2 rounded-md hover:bg-gray-100 w-full text-center transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}

            {/* ================= Desktop Navbar ================= */}
            <div className="hidden lg:flex items-center justify-between backdrop-blur-md rounded-2xl shadow-lg px-6 py-3 bg-[var(--navbar-bg)] text-[var(--navbar-text)]">
              {/* Logo left */}
              <button className="focus:outline-none">
                <Image
                  src={logo}
                  alt="Logo"
                  width={150}
                  height={60}
                  className="h-12 object-contain"
                />
              </button>

              {/* Centered nav links */}
              <ul className="flex gap-3 xl:gap-5 text-lg font-medium">
                {navbarItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={`/${payload.slug}${item.href}`}
                      className={`px-2 py-1 rounded-md transition ${
                        pathname === `/${payload.slug}${item.href}`
                          ? "bg-orange-500 shadow-md text-[var(--navbar-active-text)]"
                          : "hover:text-orange-600 text-[var(--navbar-text)] "
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Call button */}
              <div className="flex items-center gap-3">
                <a
                  href={`tel:${callUs.number}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl shadow-md transition font-semibold bg-[var(--button-bg)] text-[var(--button-text)]"
                >
                  <Phone size={18} />
                  <span>{callUs.title}</span>
                </a>
              </div>
            </div>
          </nav>
        </header>
      )}
    </>
  );
}
