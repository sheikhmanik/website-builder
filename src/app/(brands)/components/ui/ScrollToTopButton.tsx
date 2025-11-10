"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTopButton() {

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) setVisible(true);
      else setVisible(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={visible === true ? scrollToTop : () => {}}
      className={`${!visible ? "scale-0" : "scale-100"} z-50 fixed bottom-5 left-5 p-2 rounded-full shadow-lg transition-all duration-500 bg-[var(--button-bg)] text-[var(--button-text)] border-[var(--button-text)] border-2 hover:brightness-90 cursor-pointer`}
    >
      <ArrowUp size={20} />
    </button>
  );
}
