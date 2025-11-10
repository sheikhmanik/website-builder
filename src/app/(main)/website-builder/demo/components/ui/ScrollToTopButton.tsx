"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTheme } from "../store/ThemeContext";

export default function ScrollToTopButton() {

  const { theme } = useTheme();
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
      style={{
        backgroundColor: theme["--button-bg"],
        color: theme["--button-text"],
        borderColor: theme["--button-text"]
      }}
      className={`${!visible ? "scale-0" : "scale-100"} z-50 fixed bottom-5 right-5 p-2 rounded-full text-white shadow-lg hover:bg-blue-700 transition-all duration-500 border-2 hover:brightness-90 cursor-pointer`}
    >
      <ArrowUp size={20} />
    </button>
  );
}
