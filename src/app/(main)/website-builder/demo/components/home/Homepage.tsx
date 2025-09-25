"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import { debounce } from "lodash";

import { useTheme } from "../theme/ThemeContext";
import Highlights from "./mini-comps/Highlights";
import FAQ from "./mini-comps/FAQ";
import HomepageGallery from "./mini-comps/HomeGallery";
import Hero from "./mini-comps/Hero";
import Homemenu from "./mini-comps/Homemenu";
import MiniContactDetails from "./mini-comps/MiniContact";
import HomeAbout from "./mini-comps/HomeAbout";
import AddButtonModal from "../ui/AddButtonModal";
import Commitment from "./mini-comps/Commitment";
import Maps from "./mini-comps/Maps";
import Services from "./mini-comps/Services";
import Reviews from "./mini-comps/Reviews";
import Testimonials from "./mini-comps/Testimonials";
import Blogs from "./mini-comps/Blogs";
import { useModalContext } from "../store/Modal";

type Comp =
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
  | "blogs";

export type SectionProps = {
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
};

type SectionItem = { id: string; type: Comp };

export default function Homepage() {
  const { theme } = useTheme();
  const { isModalFromOutside, setIsModalFromOutside } = useModalContext();

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalFromOutside) {
      setIsModalOpen(true);
      setIsModalFromOutside(false);
    }
  }, [isModalFromOutside, setIsModalFromOutside]);

  const [sections, setSections] = useState<SectionItem[]>([
    { id: crypto.randomUUID(), type: "aboutus" },
    { id: crypto.randomUUID(), type: "highlights" },
    { id: crypto.randomUUID(), type: "homemenu" },
    { id: crypto.randomUUID(), type: "homegallery" },
    { id: crypto.randomUUID(), type: "miniContact" },
    { id: crypto.randomUUID(), type: "services" },
    { id: crypto.randomUUID(), type: "homepagemap" },
    { id: crypto.randomUUID(), type: "commitment" },
    { id: crypto.randomUUID(), type: "faq" },
    { id: crypto.randomUUID(), type: "reviews" },
    { id: crypto.randomUUID(), type: "testimonials" },
    { id: crypto.randomUUID(), type: "blogs" },
  ]);
  const [hiddenSections, setHiddenSections] = useState<Comp[]>([]);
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
      const newSection = { id: crypto.randomUUID(), type: selectedComponent };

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

  const sendHomepageDataDebounced = useCallback(
    debounce(() => {
      sendHomepageData();
    }, 500),
    [sections, hiddenSections]
  );

  useEffect(() => {
    sendHomepageDataDebounced();
  }, [sections, hiddenSections]);

  async function sendHomepageData() {
    const payload = {
      content: {
        sectionName: "homepage",
        homepageData: {
          sections: sections.map((s) => s.type),
        },
      },
    };

    try {
      await axios.post("https://api.fuvii.com/website/content/update", payload, {
        headers: { "Content-Type": "application/json" },
      });
    } catch (error: any) {
      if (error.response) {
        console.error(
          "Error sending data:",
          `Status: ${error.response.status}, Response:`,
          error.response.data
        );
      } else {
        console.error("Error sending data:", error.message);
      }
    }
  }

  return (
    <div style={{ backgroundColor: theme["--background"], color: theme["--text"] }}>
      <Hero openModalButton={() => handleButtonModalClick("aboutus")} />

      <div className="pb-15">
        {sections.map((section) => {
          const Component = componentMap[section.type];
          return (
            <div
              key={section.id}
              ref={(el) => { sectionRefs.current[section.id] = el; }}
              tabIndex={-1}
              className="scroll-mt-20"
            >
              <Component
                openModalButton={() => handleButtonModalClick(section.type)}
                movePosition={(id, dir) => handleMovePosition(section.id, dir)}
                deleteComponent={() => handleDeleteComponent(section.id)}
              />
            </div>
          );
        })}
      </div>

      <AddButtonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectItem={handleSelectItem}
        onGenerate={handleAddComponent}
      />
    </div>
  )
}
