"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { useWebsiteData } from "./store/WebsiteDataContext";
import { useUser } from "../[brandslug]/[city]/[slug]/order-online/context/user_context";

export default function Navbar(payload: { slug: string }) {
  const fallbackNavbarData = {
    layout: 4,
    logo: "/images/demo_logo.png",
    logoSize: 0,
    businessName: {
      title: "Business Name",
      visibility: false,
    },
    navbarItems: [
      { href: "/", label: "Home", title: "", description: "", keywords: "" },
      {
        href: "/order-online",
        label: "Order Online",
        title: "",
        description: "",
        keywords: "",
      },
      {
        href: "/reserve-table",
        label: "Book a Table",
        title: "",
        description: "",
        keywords: "",
      },
      {
        href: "/menu",
        label: "Menu",
        title: "",
        description: "",
        keywords: "",
      },
      { href: "/map", label: "Map", title: "", description: "", keywords: "" },
      // { href: "/", label: "Home", title: "", description: "", keywords: "" },
      // { href: "/menu", label: "Menu", title: "", description: "", keywords: "" },
      // { href: "/gallery", label: "Gallery", title: "", description: "", keywords: "" },
      // { href: "/map", label: "Map", title: "", description: "", keywords: "" },
      // { href: "/blogs", label: "Blogs", title: "", description: "", keywords: "" },
      // { href: "/about", label: "About", title: "", description: "", keywords: "" },
      // { href: "/contact", label: "Contact", title: "", description: "", keywords: "" },
      // { href: "/testimonials", label: "Testimonials", title: "", description: "", keywords: "" },
      // { href: "/order-online", label: "Order Online", title: "", description: "", keywords: "" },
      // { href: "/reserve-table", label: "Book a Table", title: "", description: "", keywords: "" },
    ],
    deletedItems: [],
    callUs: {
      title: "Call Us",
      number: "+1234567890",
      visibility: true,
    },
  };

  const baseUrlPath = `/${payload.slug}`;
  const pathname = usePathname();
  const normalize = (path: string) => path.replace(/\/+$/, "");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { userId, setPopupLogin } = useUser();

  const headerNotRequired = pathname.indexOf("/chatbot") >= 0;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10); // change 10 to when you want it to trigger
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { data, loading } = useWebsiteData();

  if (loading) return null;
  if (!data) return <p>No data available</p>;

  const navbarSection = data.find((s: any) => s.sectionName === "navbar")?.data
    ?.navbarData;

  const {
    layout,
    logo,
    logoSize,
    businessName,
    callUs,
    navbarItems = [],
  } = { ...fallbackNavbarData, ...navbarSection };

  if (headerNotRequired) {
    return null;
  }

  return (
    <>
      {layout === 1 && (
        <header
          className={`px-4 py-3 shadow-md sticky top-0 z-40 bg-[var(--navbar-bg)] text-[var(--navbar-text)]`}
        >
          <nav className="container mx-auto mt-2 w-full">
            {/* ================= Mobile Navbar ================= */}
            <div className="relative flex lg:hidden items-center justify-between">
              <Link href={`/${payload.slug}`} className="focus:outline-none">
                <Image
                  src={logo}
                  alt="Logo"
                  width={120}
                  height={50}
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
              <div className="flex items-center gap-3">
                
                {/* Call Button */}
                {callUs.visibility && (
                  <a
                    href={`tel:${callUs.number}`}
                    className="flex items-center justify-center px-3 py-2 gap-1 rounded-lg border shadow-md transition bg-[var(--button-bg)] text-[var(--button-text)] "
                  >
                    <Phone size={18} />
                    <span className="font-semibold">{callUs.title}</span>
                  </a>
                )}

                {/* Mobile Menu Toggle */}
                <button
                  className="cursor-pointer"
                  onClick={() => setMobileOpen((prev) => !prev)}
                >
                  {mobileOpen ? <X /> : <Menu />}
                </button>
              </div>
              <div
                className={`fixed inset-0 z-40 flex justify-end bg-black/30 backdrop-blur-sm lg:hidden transition-all duration-500 ease-in-out ${
                  mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <div
                  className={`w-3/4 max-w-xs h-full shadow-2xl p-6 flex flex-col items-start space-y-4 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[var(--card)] text-[var(--card-text)] border-l border-[var(--border)] ${
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                  }`}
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
                      className="self-center text-2xl font-bold hover:scale-110 transition-transform text-[var(--card-text)]"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Navbar Items */}
                  {navbarItems.map((item: any) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                  {userId ? (
                    <Link
                      href={baseUrlPath + "/profile"}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      Profile
                    </Link>
                  ) : (
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        setPopupLogin({
                          popLogin: true,
                        });
                      }}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      Login
                    </button>
                  )}
                </div>
              </div>
              {/* {mobileOpen && (
                <div className="absolute top-10 w-full py-5 bg-[var(--card)] text-[var(--card-text)] flex flex-col items-center justify-center mt-3 space-y-2 lg:hidden">
                  {navbarItems.map((item: any) => (
                    <Link
                      key={item.href}
                      href={`/${payload.slug}${item.href}`}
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
              <div className="flex items-center justify-center gap-4">
                <Link href={`/${payload.slug}`}>
                  <Image
                    src={logo}
                    alt="Logo"
                    width={120}
                    height={50}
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
                {businessName.visibility && (
                  <h1
                    className="text-xl lg:text-2xl font-bold uppercase text-[var(--navbar-text)]"
                    dangerouslySetInnerHTML={{ __html: businessName.title }}
                  />
                )}
              </div>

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
                {userId ? (
                  <li>
                    <Link
                      href={baseUrlPath + "/profile"}
                      onClick={() => setMobileOpen(false)}
                      className={`hover:underline ${
                        pathname === `/${payload.slug}/profil`
                          ? "font-bold text-[var(--navbar-active-text)] "
                          : "font-semibold"
                      }`}
                    >
                      Profile
                    </Link>
                  </li>
                ) : (
                  <li>
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        setPopupLogin({
                          popLogin: true,
                        });
                      }}
                      className={`hover:underline font-semibold`}
                    >
                      Login
                    </button>
                  </li>
                )}
              </ul>

              {/* Call Button */}
              {callUs.visibility && (
                <div className="flex items-center justify-center gap-2 border">
                  <a
                    href={`tel:${callUs.number}`}
                    className="flex items-center px-4 py-2 gap-2 rounded-lg shadow-md transition bg-[var(--button-bg)] text-[var(--button-text)] "
                  >
                    <Phone size={18} />
                    <span className="font-semibold">{callUs.title}</span>
                  </a>
                </div>
              )}
            </div>
          </nav>
        </header>
      )}

      {layout === 2 && (
        <header className="pt-4 sticky top-0 z-40 border-[var(--border)] ">
          <nav className="w-[95%] mx-auto">
            {/* ================= Mobile Navbar ================= */}
            <div className="relative flex lg:hidden items-center justify-between py-3 bg-[var(--navbar-bg)] text-[var(--navbar-text)]">
              <div className="flex items-center justify-between w-full px-5">
                {/* Floating menu toggle (left) */}
                <button
                  className="cursor-pointer bg-white/20 text-white backdrop-blur-md p-2 shadow-lg"
                  onClick={() => setMobileOpen((prev) => !prev)}
                >
                  {mobileOpen ? <X /> : <Menu />}
                </button>

                {/* Logo in center */}
                <Link href={`/${payload.slug}`}>
                  <Image
                    src={logo}
                    alt="Logo"
                    width={140}
                    height={55}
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

                {/* Call button on right */}
                {callUs.visibility && (
                  <a
                    href={`tel:${callUs.number}`}
                    className="hover:bg-green-600 p-2 shadow-lg transition bg-[var(--button-bg)] text-[var(--button-text)] border"
                  >
                    <Phone size={18} />
                  </a>
                )}
              </div>
              <div
                className={`fixed inset-0 z-40 flex justify-end bg-black/30 backdrop-blur-sm lg:hidden transition-all duration-500 ease-in-out ${
                  mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <div
                  className={`w-3/4 max-w-xs h-full shadow-2xl p-6 flex flex-col items-start space-y-4 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[var(--card)] text-[var(--card-text)] border-l border-[var(--border)] ${
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                  }`}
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
                      className="self-center text-2xl font-bold hover:scale-110 transition-transform text-[var(--card-text)]"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Navbar Items */}
                  {navbarItems.map((item: any) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                  {userId ? (
                    <Link
                      href={baseUrlPath + "/profile"}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      Profile
                    </Link>
                  ) : (
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        setPopupLogin({
                          popLogin: true,
                        });
                      }}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      Login
                    </button>
                  )}
                </div>
              </div>
              {/* {mobileOpen && (
                <div className="absolute top-12 w-full bg-[var(--card)]/50 text-[var(--card-text)] flex flex-col items-center justify-center mt-4 space-y-3 lg:hidden backdrop-blur-md shadow-lg p-4">
                  {navbarItems.map((item: any) => (
                    <Link
                      key={item.href}
                      href={`/${payload.slug}${item.href}`}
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
            <div className="hidden lg:flex items-center justify-between backdrop-blur-md shadow-lg px-6 py-3 bg-[var(--navbar-bg)] text-[var(--navbar-text)]">
              {/* Logo left */}
              <div className="flex items-center justify-center gap-4">
                <Link href={`/${payload.slug}`}>
                  <Image
                    src={logo}
                    alt="Logo"
                    width={120}
                    height={50}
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
                {businessName.visibility && (
                  <h1
                    className="text-xl lg:text-2xl font-bold uppercase text-[var(--navbar-text)]"
                    dangerouslySetInnerHTML={{ __html: businessName.title }}
                  />
                )}
              </div>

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
                {userId ? (
                  <li>
                    <Link
                      href={baseUrlPath + "/profile"}
                      onClick={() => setMobileOpen(false)}
                      className={`px-2 py-1 rounded-md transition ${
                        pathname === `/${payload.slug}/profil`
                          ? "bg-orange-500 shadow-md font-bold text-[var(--navbar-active-text)]"
                          : "hover:text-orange-600 font-semibold text-[var(--navbar-text)] "
                      }`}
                    >
                      Profile
                    </Link>
                  </li>
                ) : (
                  <li>
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        setPopupLogin({
                          popLogin: true,
                        });
                      }}
                      className={`px-2 py-1 rounded-md transition "hover:text-orange-600 font-semibold text-[var(--navbar-text)]`}
                    >
                      Login
                    </button>
                  </li>
                )}
              </ul>

              {/* Call button */}
              {callUs.visibility && (
                <div className="flex items-center gap-3 border">
                  <a
                    href={`tel:${callUs.number}`}
                    className="flex items-center gap-2 px-4 py-2 shadow-md transition font-semibold bg-[var(--button-bg)] text-[var(--button-text)]"
                  >
                    <Phone size={18} />
                    <span>{callUs.title}</span>
                  </a>
                </div>
              )}
            </div>
          </nav>
        </header>
      )}

      {layout === 3 && (
        <header className="pt-4 sticky top-0 z-40 border-[var(--border)] ">
          <nav className="w-[95%] mx-auto">
            {/* ================= Mobile Navbar ================= */}
            <div className="relative flex lg:hidden items-center justify-between py-3 rounded-full bg-[var(--navbar-bg)] text-[var(--navbar-text)]">
              <div className="flex items-center justify-between w-full px-5">
                {/* Floating menu toggle (left) */}
                <button
                  className="cursor-pointer bg-white/20 text-white backdrop-blur-md p-2 rounded-full shadow-lg"
                  onClick={() => setMobileOpen((prev) => !prev)}
                >
                  {mobileOpen ? <X /> : <Menu />}
                </button>

                {/* Logo in center */}
                <Link href={`/${payload.slug}`}>
                  <Image
                    src={logo}
                    alt="Logo"
                    width={140}
                    height={55}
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

                {/* Call button on right */}
                {callUs.visibility && (
                  <a
                    href={`tel:${callUs.number}`}
                    className="hover:bg-green-600 p-2 rounded-full shadow-lg transition bg-[var(--button-bg)] text-[var(--button-text)] border"
                  >
                    <Phone size={18} />
                  </a>
                )}
              </div>
              <div
                className={`fixed inset-0 z-40 flex justify-end bg-black/30 backdrop-blur-sm lg:hidden transition-all duration-500 ease-in-out ${
                  mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <div
                  className={`w-3/4 max-w-xs h-full shadow-2xl p-6 flex flex-col items-start space-y-4 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[var(--card)] text-[var(--card-text)] border-l border-[var(--border)] ${
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                  }`}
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
                      className="self-center text-2xl font-bold hover:scale-110 transition-transform text-[var(--card-text)]"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Navbar Items */}
                  {navbarItems.map((item: any) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                  {userId ? (
                    <Link
                      href={baseUrlPath + "/profile"}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      Profile
                    </Link>
                  ) : (
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        setPopupLogin({
                          popLogin: true,
                        });
                      }}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      Login
                    </button>
                  )}
                </div>
              </div>
              {/* {mobileOpen && (
                <div className="absolute top-12 w-full bg-[var(--card)]/50 text-[var(--card-text)] flex flex-col items-center justify-center mt-4 space-y-3 lg:hidden backdrop-blur-md rounded-4xl shadow-lg p-4">
                  {navbarItems.map((item: any) => (
                    <Link
                      key={item.href}
                      href={`/${payload.slug}${item.href}`}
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
            <div className="hidden lg:flex items-center justify-between backdrop-blur-md rounded-full shadow-lg px-6 py-3 bg-[var(--navbar-bg)] text-[var(--navbar-text)]">
              {/* Logo left */}
              <div className="flex items-center justify-center gap-4">
                <Link href={`/${payload.slug}`}>
                  <Image
                    src={logo}
                    alt="Logo"
                    width={120}
                    height={50}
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
                {businessName.visibility && (
                  <h1
                    className="text-xl lg:text-2xl font-bold uppercase text-[var(--navbar-text)]"
                    dangerouslySetInnerHTML={{ __html: businessName.title }}
                  />
                )}
              </div>

              {/* Centered nav links */}
              <ul className="flex gap-3 xl:gap-5 text-lg font-medium">
                {navbarItems.map((item: any) => (
                  <li key={item.href}>
                    <Link
                      href={`/${payload.slug}${item.href}`}
                      className={`py-1 rounded-md transition ${
                        pathname === `/${payload.slug}${item.href}`
                          ? "bg-orange-500 shadow-md font-bold text-[var(--navbar-active-text)]"
                          : "hover:text-orange-600 font-semibold text-[var(--navbar-text)] "
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {userId ? (
                  <li>
                    <Link
                      href={baseUrlPath + "/profile"}
                      onClick={() => setMobileOpen(false)}
                      className={`py-1 rounded-md transition ${
                        pathname === `/${payload.slug}/profil`
                          ? "bg-orange-500 shadow-md font-bold text-[var(--navbar-active-text)]"
                          : "hover:text-orange-600 font-semibold text-[var(--navbar-text)] "
                      }`}
                    >
                      Profile
                    </Link>
                  </li>
                ) : (
                  <li>
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        setPopupLogin({
                          popLogin: true,
                        });
                      }}
                      className={`py-1 rounded-md transition hover:text-orange-600 font-semibold text-[var(--navbar-text)] `}
                    >
                      Login
                    </button>
                  </li>
                )}
              </ul>

              {/* Call button */}
              {callUs.visibility && (
                <div className="flex items-center gap-3">
                  <a
                    href={`tel:${callUs.number}`}
                    className="flex items-center gap-2 px-3 py-2 rounded-full border shadow-md transition font-semibold bg-[var(--button-bg)] text-[var(--button-text)]"
                  >
                    <Phone size={18} />
                    <span>{callUs.title}</span>
                  </a>
                </div>
              )}
            </div>
          </nav>
        </header>
      )}

      {layout === 4 && (
        <header
          className={`${
            isScrolled ? "bg-[var(--navbar-bg)]" : ""
          } fixed top-0 w-full z-40 transition-all duration-500`}
        >
          <nav className="w-full mx-auto">
            {/* ================= Mobile Navbar ================= */}
            <div className="relative flex lg:hidden items-center justify-between p-5 text-[var(--navbar-text)]">
              <div className="flex items-center justify-between w-full px-5">
                {/* Floating menu toggle (left) */}
                <button
                  className="cursor-pointer bg-[var(--button-bg)] text-[var(--button-text)] rounded-full border border-white/20 backdrop-blur-md p-2 shadow-lg"
                  onClick={() => setMobileOpen((prev) => !prev)}
                >
                  {mobileOpen ? <X /> : <Menu />}
                </button>

                {/* Logo in center */}
                <Link href={`/${payload.slug}`}>
                  <Image
                    src={logo}
                    alt="Logo"
                    width={140}
                    height={55}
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

                {/* Call button on right */}
                {callUs.visibility && (
                  <a
                    href={`tel:${callUs.number}`}
                    className="hover:bg-green-600 p-2 rounded-full shadow-lg transition bg-[var(--button-bg)] text-[var(--button-text)] border"
                  >
                    <Phone size={18} />
                  </a>
                )}
              </div>
              <div
                className={`fixed inset-0 z-40 flex justify-end bg-black/30 backdrop-blur-sm lg:hidden transition-all duration-500 ease-in-out ${
                  mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <div
                  className={`w-3/4 max-w-xs h-full shadow-2xl p-6 flex flex-col items-start space-y-4 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[var(--card)] text-[var(--card-text)] border-l border-[var(--border)] ${
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                  }`}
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
                      className="self-center text-2xl font-bold hover:scale-110 transition-transform text-[var(--card-text)]"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Navbar Items */}
                  {navbarItems.map((item: any) => (
                    <Link
                      key={item.href}
                      href={baseUrlPath + item.href}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                  {userId ? (
                    <Link
                      href={baseUrlPath + "/profile"}
                      onClick={() => setMobileOpen(false)}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      Profile
                    </Link>
                  ) : (
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        setPopupLogin({
                          popLogin: true,
                        });
                      }}
                      className="hover:underline text-lg font-semibold transition-all hover:translate-x-1 text-[var(--card-text)]"
                    >
                      Login
                    </button>
                  )}
                </div>
              </div>
              {/* {mobileOpen && (
                <div className="absolute top-14 left-1/2 -translate-x-1/2 w-[95%] mx-auto bg-[var(--card)]/50 text-[var(--card-text)] flex flex-col items-center justify-center mt-4 space-y-3 lg:hidden backdrop-blur-md rounded-4xl shadow-lg p-4">
                  {navbarItems.map((item: any) => (
                    <Link
                      key={item.href}
                      href={`/${payload.slug}${item.href}`}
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
            <div className="hidden lg:flex items-center justify-between p-5">
              {/* Logo left */}
              <div className="flex items-center justify-center gap-4">
                <Link href={`/${payload.slug}`}>
                  <Image
                    src={logo}
                    alt="Logo"
                    width={120}
                    height={50}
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
                {businessName.visibility && (
                  <h1
                    className="text-xl lg:text-2xl font-bold uppercase text-[var(--navbar-text)]"
                    dangerouslySetInnerHTML={{ __html: businessName.title }}
                  />
                )}
              </div>

              {/* Centered nav links */}
              <ul
                className={`${
                  isScrolled ? "text-[var(--navbar-text)]" : "text-[#4FA59E]"
                } flex text-lg font-medium gap-4`}
              >
                {navbarItems.map((item: any) => {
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
                {userId ? (
                  <li>
                    <Link
                      href={baseUrlPath + "/profile"}
                      onClick={() => setMobileOpen(false)}
                      className={`py-2 rounded-full transition flex items-center justify-center hover:text-white/50`}
                    >
                      Profile
                    </Link>
                  </li>
                ) : (
                  <li>
                    <button
                      onClick={() => {
                        setMobileOpen(false);
                        setPopupLogin({
                          popLogin: true,
                        });
                      }}
                      className={`py-2 rounded-full transition flex items-center justify-center hover:text-white/50`}
                    >
                      Login
                    </button>
                  </li>
                )}
              </ul>

              {/* Call button */}
              {callUs.visibility && (
                <div className="flex items-center gap-3">
                  <a
                    href={`tel:${callUs.number}`}
                    className="flex items-center gap-2 px-4 py-2 rounded-full border shadow-md transition font-semibold bg-[var(--button-bg)] text-[var(--button-text)]"
                  >
                    <Phone size={18} />
                    <span>{callUs.title}</span>
                  </a>
                </div>
              )}
            </div>
          </nav>
        </header>
      )}
    </>
  );
}
