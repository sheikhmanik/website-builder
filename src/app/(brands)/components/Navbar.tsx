"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { useWebsiteData } from "./store/WebsiteDataContext";

export default function Navbar(payload: { slug: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const navbarSection = data.find((s: any) => s.sectionName === "navbar")?.data
    ?.navbarData;

  if (!navbarSection) return null;

  const { layout, logo, callUs, navbarItems = [] } = navbarSection;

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
                {navbarItems.map((item: any) => (
                  <Link
                    key={item.href}
                    href={`/${payload.slug}${item.href}`}
                    className="hover:underline px-2 py-1 font-semibold"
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
                {navbarItems.map((item: any) => (
                  <li key={item.href}>
                    <Link
                      href={`/${payload.slug}${item.href}`}
                      className={`hover:underline ${
                        pathname === `/${payload.slug}${item.href}`
                          ? "font-bold text-[var(--navbar-active-text)] "
                          : "font-semibold"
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
                {navbarItems.map((item: any) => (
                  <Link
                    key={item.href}
                    href={`/${payload.slug}${item.href}`}
                    className="px-3 py-2 rounded-md hover:bg-gray-100 w-full text-center transition font-semibold"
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
                {navbarItems.map((item: any) => (
                  <li key={item.href}>
                    <Link
                      href={`/${payload.slug}${item.href}`}
                      className={`px-2 py-1 rounded-md transition ${
                        pathname === `/${payload.slug}${item.href}`
                          ? "bg-orange-500 shadow-md font-bold text-[var(--navbar-active-text)]"
                          : "hover:text-orange-600 font-semibold text-[var(--navbar-text)] "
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
