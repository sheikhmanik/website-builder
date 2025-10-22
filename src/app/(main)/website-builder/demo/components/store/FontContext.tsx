"use client";

import { createContext, useContext, ReactNode, useState, useEffect } from "react";
import {
  Noto_Sans,
  Lobster,
  Roboto,
  Pacifico,
  Open_Sans,
  Lato,
  Montserrat,
  Poppins,
  Oswald,
  Raleway,
  Playfair_Display,
} from "next/font/google";
import { usePageContent } from "./PageContent";
import axios from "axios";

const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-playfair-display" });
const lato = Lato({ subsets: ["latin"], weight: ["400","700"], variable: "--font-lato" });
const notoSans = Noto_Sans({ subsets: ["latin"], weight: ["400","500","700"], variable: "--font-noto-sans" });
const lobster = Lobster({ subsets: ["latin"], weight: ["400"], variable: "--font-lobster" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400","500","700"], variable: "--font-roboto" });
const pacifico = Pacifico({ subsets: ["latin"], weight: ["400"], variable: "--font-pacifico" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400","600"], variable: "--font-open-sans" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400","700"], variable: "--font-montserrat" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400","700"], variable: "--font-poppins" });
const oswald = Oswald({ subsets: ["latin"], weight: ["400","700"], variable: "--font-oswald" });
const raleway = Raleway({ subsets: ["latin"], weight: ["400","700"], variable: "--font-raleway" });

export const availableFonts = {
  PlayfairDisplay: { className: playfairDisplay.className, variable: "--font-playfair-display" },
  Lato: { className: lato.className, variable: "--font-lato" },
  NotoSans: { className: notoSans.className, variable: "--font-noto-sans" },
  Lobster: { className: lobster.className, variable: "--font-lobster" },
  Roboto: { className: roboto.className, variable: "--font-roboto" },
  Pacifico: { className: pacifico.className, variable: "--font-pacifico" },
  OpenSans: { className: openSans.className, variable: "--font-open-sans" },
  Montserrat: { className: montserrat.className, variable: "--font-montserrat" },
  Poppins: { className: poppins.className, variable: "--font-poppins" },
  Oswald: { className: oswald.className, variable: "--font-oswald" },
  Raleway: { className: raleway.className, variable: "--font-raleway" },
};

type FontContextType = {
  primary: keyof typeof availableFonts;
  secondary: keyof typeof availableFonts;
  setPrimary: (font: keyof typeof availableFonts) => void;
  setSecondary: (font: keyof typeof availableFonts) => void;
};

const FontContext = createContext<FontContextType>({
  primary: "PlayfairDisplay",
  secondary: "Lato",
  setPrimary: () => {},
  setSecondary: () => {},
});

export function FontProvider({ children }: { children: ReactNode }) {
  
  const [primary, setPrimary] = useState<keyof typeof availableFonts>("PlayfairDisplay");
  const [secondary, setSecondary] = useState<keyof typeof availableFonts>("Lato");
  const [dataFetched, setDataFetched] = useState(false);
  const { updateSection } = usePageContent();

  useEffect(() => {
    async function fetchFontsData() {
      try {
        const slug = window.localStorage.getItem("website_slug");
        const res = await axios.post("https://api.fuvii.com/website/draft/get", { slug });
        const fonts = res.data.find((section: any) => section.sectionName === "fonts");
        const fontsData = fonts?.data?.fontsData;
        if (fontsData) {
          setPrimary(fontsData.primary);
          setSecondary(fontsData.secondary);
        }
        setDataFetched(true);
      } catch (err) {
        console.error("Error fetching fonts:", err);
      }
    }
    fetchFontsData();
  }, []);

  useEffect(() => {
    if (!dataFetched) return;
    updateSection("fonts", "fontsData", { primary, secondary });
  }, [primary, secondary, dataFetched]);

  return (
    <FontContext.Provider value={{ primary, secondary, setPrimary, setSecondary }}>
      <div className={availableFonts[primary].className}>{children}</div>
    </FontContext.Provider>
  );
}

export const useFont = () => useContext(FontContext);