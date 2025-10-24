"use client";

import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "../theme/ThemeContext";
import Highlights from "./mini-comps/Highlights";
import FAQ from "./mini-comps/FAQ";
import HomepageGallery from "./mini-comps/Gallery";
import Hero from "./mini-comps/Hero";
import Homemenu from "./mini-comps/Menu";
import MiniContactDetails from "./mini-comps/Contact";
import HomeAbout from "./mini-comps/About";
import AddButtonModal from "../ui/AddButtonModal";
import Commitment from "./mini-comps/Commitment";
import Maps from "./mini-comps/Maps";
import Services from "./mini-comps/Services";
import Reviews from "./mini-comps/Reviews";
import Testimonials from "./mini-comps/Testimonials";
import Blogs from "./mini-comps/Blogs";
import TableReservation from "./mini-comps/TableReservation";
import Referral from "./mini-comps/Referral";
import { useModalContext } from "../store/Modal";
import { usePageContent } from "../store/PageContent";
import LayoutOne from "./mini-comps/layouts/1";
import LayoutTwo from "./mini-comps/layouts/2";
import LayoutThree from "./mini-comps/layouts/3";
import LayoutFour from "./mini-comps/layouts/4";
import LayoutFive from "./mini-comps/layouts/5";
import LayoutSix from "./mini-comps/layouts/6";
import LayoutSeven from "./mini-comps/layouts/7";
import LayoutEight from "./mini-comps/layouts/8";
import LayoutNine from "./mini-comps/layouts/9";
import CardOne from "./mini-comps/layouts/Card1";
import CardTwo from "./mini-comps/layouts/Card2";
import CardThree from "./mini-comps/layouts/Card3";
import CardFour from "./mini-comps/layouts/Card4";

export type Comp =
  | "aboutus"
  | "highlights"
  | "homemenu"
  | "homegallery"
  | "miniContact"
  | "services"
  | "homepagemap"
  | "reviews"
  | "testimonials"
  | "commitment"
  | "faq"
  | "blogs"
  | "tableReservation"
  | "referral"
  | "layout1"
  | "layout2"
  | "layout3"
  | "layout4"
  | "layout5"
  | "layout6"
  | "layout7"
  | "layout8"
  | "layout9"
  | "card1"
  | "card2"
  | "card3"
  | "card4";

export type SectionProps = {
  // sectionId?: string;
  openModalButton: (afterComp: Comp) => void;
  movePosition: (id: string, dir: "up" | "down") => void;
  deleteComponent: (id: string) => void;
  sectionRef?: React.RefObject<HTMLDivElement>;
};

const componentMap: Record<Comp, React.ComponentType<SectionProps>> = {
  faq: FAQ,
  homepagemap: Maps,
  homemenu: Homemenu,
  highlights: Highlights,
  commitment: Commitment,
  services: Services,
  aboutus: HomeAbout,
  homegallery: HomepageGallery,
  miniContact: MiniContactDetails,
  reviews: Reviews,
  testimonials: Testimonials,
  blogs: Blogs,
  tableReservation: TableReservation,
  referral: Referral,
  layout1: LayoutOne,
  layout2: LayoutTwo,
  layout3: LayoutThree,
  layout4: LayoutFour,
  layout5: LayoutFive,
  layout6: LayoutSix,
  layout7: LayoutSeven,
  layout8: LayoutEight,
  layout9: LayoutNine,
  card1: CardOne,
  card2: CardTwo,
  card3: CardThree,
  card4: CardFour,
};

type SectionItem = { id: string; type: Comp };

export default function Homepage() {
  const { theme, setThemeByName } = useTheme();
  const { isModalFromOutside, setIsModalFromOutside } = useModalContext();

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalFromOutside) {
      setIsModalOpen(true);
      setIsModalFromOutside(false);
    }
  }, [isModalFromOutside, setIsModalFromOutside]);

  function randomString(length: number) {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  const [sections, setSections] = useState<SectionItem[]>([
    { id: randomString(10), type: "aboutus" },
    { id: randomString(10), type: "commitment" },
    { id: randomString(10), type: "homemenu" },
    { id: randomString(10), type: "tableReservation" },
    { id: randomString(10), type: "homegallery" },
    { id: randomString(10), type: "reviews" },
    { id: randomString(10), type: "faq" },
    // { id: randomString(10), type: "highlights" },
    // { id: randomString(10), type: "miniContact" },
    // { id: randomString(10), type: "services" },
    // { id: randomString(10), type: "homepagemap" },
    // { id: randomString(10), type: "testimonials" },
    // { id: randomString(10), type: "blogs" },
    // { id: randomString(10), type: "layout1" },
    // { id: randomString(10), type: "layout2" },
    // { id: randomString(10), type: "layout3" },
    // { id: randomString(10), type: "layout4" },
    // { id: randomString(10), type: "layout5" },
    // { id: randomString(10), type: "layout6" },
    // { id: randomString(10), type: "layout7" },
    // { id: randomString(10), type: "layout8" },
    // { id: randomString(10), type: "layout9" },
    // { id: randomString(10), type: "card1" },
    // { id: randomString(10), type: "card2" },
    // { id: randomString(10), type: "card3" },
    // { id: randomString(10), type: "card4" },
  ]);

  useEffect(() => {
    console.log(sections);
  }, [sections]);

  const [selectedComponent, setSelectedComponent] = useState<Comp | null>(null);
  const [insertAfter, setInsertAfter] = useState<Comp | null>(null);

  const [focusedCompId, setFocusedCompId] = useState<string | null>(null);

  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  function handleButtonModalClick(afterComp: Comp) {
    setInsertAfter(afterComp);
    setIsModalOpen(true);
  }

  function handleSelectItem(field: Comp) {
    setSelectedComponent(field);
  }

  function handleAddComponent() {
    if (selectedComponent) {
      const newSection = {
        id: [...Array(24)].map(() => Math.random().toString(36)[2]).join(""),
        type: selectedComponent,
      };

      setSections((prev) => {
        const copy = [...prev];
        const idx = insertAfter
          ? [...prev].reverse().findIndex((s) => s.type === insertAfter)
          : -1;

        if (idx !== -1) {
          const actualIdx = prev.length - idx - 1;
          copy.splice(actualIdx + 1, 0, newSection);
        } else {
          copy.push(newSection);
        }

        return copy;
      });

      setFocusedCompId(newSection.id);
    }

    setSelectedComponent(null);
    setIsModalOpen(false);
  }

  useEffect(() => {
    if (focusedCompId && sectionRefs.current[focusedCompId]) {
      const el = sectionRefs.current[focusedCompId];
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      el?.focus({ preventScroll: true });
    }
  }, [sections, focusedCompId]);

  function handleMovePosition(id: string, dir: "up" | "down") {
    setSections((prev) => {
      const idx = prev.findIndex((s) => s.id === id);
      if (idx === -1) return prev;

      const copy = [...prev];
      if (dir === "up" && idx > 0) {
        [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
      } else if (dir === "down" && idx < prev.length - 1) {
        [copy[idx + 1], copy[idx]] = [copy[idx], copy[idx + 1]];
      }

      return copy;
    });
    setFocusedCompId(id);
  }

  function handleDeleteComponent(id: string) {
    setSections((prev) => prev.filter((s) => s.id !== id));
  }

  const [dataFetched, setDataFetched] = useState(false);

  async function fetchHomepageSections() {
    try {
      const slug = window.localStorage.getItem("website_slug");
      const res = await axios.post(
        "https://api.fuvii.com/website/draft/get",
        {
          slug,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const homepageSections = res.data.find(
        (section: any) => section.sectionName === "homepageSectionsOrder"
      );
      console.log(homepageSections);
      const sectionOrder = homepageSections.data.sections;

      if (sectionOrder) {
        setSections(sectionOrder.sections);
      }
    } catch (error: any) {
      if (error.response) {
        console.error(
          "Error fetching blogs data:",
          `Status: ${error.response.status}, Response:`,
          error.response.data
        );
      } else {
        console.error("Error fetching blogs data:", error.message);
      }
    }
    setDataFetched(true);
  }

  useEffect(() => {
    fetchHomepageSections();
  }, []);

  const { content, updateSection } = usePageContent();

  useEffect(() => {
    if (!dataFetched) return;
    updateSection("homepageSectionsOrder", "sections", {
      sections,
    });
  }, [sections]);

  async function sendThemeToDB() {
    try {
      const slug = window.localStorage.getItem("website_slug");
      const res = await axios.post(
        "https://api.fuvii.com/website/draft/get",
        {
          slug,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      const activeThemeData = res.data.find(
        (s: any) => s.sectionName === "activeTheme"
      );

      const customThemeData = res.data.find(
        (s: any) => s.sectionName === "activeTheme"
      );

      if (!activeThemeData && !customThemeData) {
        setThemeByName("theme1");
      }
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    sendThemeToDB();
  }, []);

  return (
    <div
      style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
    >
      <Hero openModalButton={() => handleButtonModalClick("aboutus")} />

      <div className="flex flex-col items-center justify-center">
        <div className="pb-15 w-full xl:w-[75%]">
          {sections.map((section) => {
            const Component = componentMap[section.type];
            return (
              <div
                key={section.id}
                ref={(el) => {
                  sectionRefs.current[section.id] = el;
                }}
                tabIndex={-1}
                className="scroll-mt-20"
              >
                <Component
                  // sectionId={section.id}
                  openModalButton={() => handleButtonModalClick(section.type)}
                  movePosition={(id, dir) => handleMovePosition(section.id, dir)}
                  deleteComponent={() => handleDeleteComponent(section.id)}
                />
              </div>
            );
          })}
        </div>
      </div>

      <AddButtonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectItem={handleSelectItem}
        onGenerate={handleAddComponent}
      />
    </div>
  );
}
