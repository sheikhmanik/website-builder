"use client";

import { useEffect, useRef, useState } from "react";
import Highlights from "./mini-comps/Highlights";
import FAQ from "./mini-comps/FAQ";
import HomepageGallery from "./mini-comps/Gallery";
import Hero from "./mini-comps/Hero";
import Homemenu from "./mini-comps/Menu";
import MiniContactDetails from "./mini-comps/Contact";
import HomeAbout from "./mini-comps/About";
import Commitment from "./mini-comps/Commitment";
import Maps from "./mini-comps/Maps";
import Services from "./mini-comps/Services";
import Reviews from "./mini-comps/Reviews";
import Testimonials from "./mini-comps/Testimonials";
import Blogs from "./mini-comps/Blogs";
import TableReservation from "./mini-comps/TableReservation";
import Referral from "./mini-comps/Referral";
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
import { useTheme } from "../components/store/ThemeContext";
import { useModalContext } from "../components/store/Modal";
import { usePageContent } from "../components/store/PageContent";
import { useWebsiteHistory } from "../components/store/websiteHistory";
import AddButtonModal from "../components/ui/AddButtonModal";
import { useParams } from "next/navigation";
import axios from "axios";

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
  | "card4"
;

export type SectionProps = {
  // sectionId?: string;
  openModalButton: (afterComp: Comp) => void;
  movePosition: (id: string, dir: "up" | "down") => void;
  deleteComponent: (id: string) => void;
  sectionRef?: React.RefObject<HTMLDivElement>;
  pageSlug: string;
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

  const { theme } = useTheme();
  const { isModalFromOutside, setIsModalFromOutside } = useModalContext();
  const { homepageDataFetched, updateSection, content } = usePageContent();

  const { slug } = useParams();
  const pageSlug = Array.isArray(slug) ? slug[0] : slug ?? "";
  const [pageData, setPageData] = useState<any>();
  const [sectionOrder, setSectionOrder] = useState<SectionItem[] | null>(null);
  const [dataFetched, setDataFetched] = useState(false);

  const { history, current, future } = useWebsiteHistory();
  // const Homepage = current?.find((section: any) => section.sectionName.toLowerCase() === pageSlug.toLowerCase());
  // const sectionOrder = Homepage?.data?.sections?.sections;
  useEffect(() => {

    async function fetchPageData() {
      try {
        const slug = window.localStorage.getItem("website_slug");
        const res = await axios.post(
          "https://api.fuvii.com/website/draft/get", { slug }, {
            headers: { "Content-Type": "application/json" },
          }
        );
  
        const Page = res.data?.find((section: any) => section.sectionName.toLowerCase() === pageSlug.toLowerCase());
        console.log("✅ Fetched page data:", Page);
        const sectionOrder = Page?.data?.sections?.sections;
        setSectionOrder(sectionOrder ?? []);
        setDataFetched(true);
      } catch {
        console.error("Failed to fetch page data");
      } finally {
        setDataFetched(true);
      }
    }
    fetchPageData();
  }, [pageSlug]);

  useEffect(() => {
    console.log("Current:", current);
  }, [current, content]);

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
    // { id: randomString(10), type: "homemenu" },
    // { id: randomString(10), type: "tableReservation" },
    // { id: randomString(10), type: "homegallery" },
    // { id: randomString(10), type: "reviews" },
    // { id: randomString(10), type: "faq" },
  ]);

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

  useEffect(() => {
    if (sectionOrder && dataFetched) setSections(sectionOrder ?? []);
  }, [sectionOrder]);

  useEffect(() => {
    if (!homepageDataFetched) return;
    updateSection(pageSlug, "sections", {
      sections,
    });
  }, [sections]);

  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (homepageDataFetched) {
      const timer = setTimeout(() => setReady(true), 50);
      return () => clearTimeout(timer);
    }
  }, [homepageDataFetched]);

  if (!homepageDataFetched || !ready) {
    return null;
  }

  return (
    <div
      style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
    >
      <Hero pageSlug={pageSlug} openModalButton={() => handleButtonModalClick("aboutus")} />

      <div className="flex flex-col items-center justify-center">
        <div className="pb-15 w-full xl:w-[75%]">
          {Array.isArray(sections) && sections?.map((section) => {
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
                  movePosition={(id, dir) =>
                    handleMovePosition(section.id, dir)
                  }
                  deleteComponent={() => handleDeleteComponent(section.id)}
                  pageSlug={pageSlug}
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
