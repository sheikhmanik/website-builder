"use client";

import { createContext, useContext, ReactNode, useState, useEffect, useRef } from "react";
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
  Merriweather,
  Inter,
  Source_Sans_3,
  Ubuntu,
  Quicksand,
  Righteous,
  PT_Serif,
  Karla,
  Cabin,
  Josefin_Sans,
  Nunito,
  Exo_2,
  Rubik,
  Arvo,
  Manrope,
} from "next/font/google";
import { usePageContent } from "./PageContent";
import axios from "axios";
import { useWebsiteHistory } from "./websiteHistory";
import { isEqual } from "lodash";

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
const merriweather = Merriweather({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-merriweather" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-inter" });
const sourceSans3 = Source_Sans_3({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-source-sans-3" });
const ubuntu = Ubuntu({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-ubuntu" });
const quicksand = Quicksand({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-quicksand" });
const righteous = Righteous({ subsets: ["latin"], weight: ["400"], variable: "--font-righteous" });
const ptSerif = PT_Serif({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-pt-serif" });
const karla = Karla({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-karla" });
const cabin = Cabin({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-cabin" });
const josefinSans = Josefin_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-josefin-sans" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-nunito" });
const exo2 = Exo_2({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-exo-2" });
const rubik = Rubik({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-rubik" });
const arvo = Arvo({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-arvo" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-manrope" });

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
  Merriweather: { className: merriweather.className, variable: "--font-merriweather" },
  Inter: { className: inter.className, variable: "--font-inter" },
  SourceSans3: { className: sourceSans3.className, variable: "--font-source-sans-3" },
  Ubuntu: { className: ubuntu.className, variable: "--font-ubuntu" },
  Quicksand: { className: quicksand.className, variable: "--font-quicksand" },
  Righteous: { className: righteous.className, variable: "--font-righteous" },
  PTSerif: { className: ptSerif.className, variable: "--font-pt-serif" },
  Karla: { className: karla.className, variable: "--font-karla" },
  Cabin: { className: cabin.className, variable: "--font-cabin" },
  JosefinSans: { className: josefinSans.className, variable: "--font-josefin-sans" },
  Nunito: { className: nunito.className, variable: "--font-nunito" },
  Exo2: { className: exo2.className, variable: "--font-exo-2" },
  Rubik: { className: rubik.className, variable: "--font-rubik" },
  Arvo: { className: arvo.className, variable: "--font-arvo" },
  Manrope: { className: manrope.className, variable: "--font-manrope" },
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
  const { homepageDataFetched, updateSection, current } = usePageContent();
  const Fonts = current?.find((section: any) => section.sectionName === "fonts")?.data?.fontsData;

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

  const isUpdatingRef = useRef(false);

  // ✅ DB → Local
  useEffect(() => {
    if (!homepageDataFetched || !Fonts) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    setPrimary(Fonts.primary);
    setSecondary(Fonts.secondary);
  }, [homepageDataFetched, Fonts]);

  // ✅ Local → DB
  useEffect(() => {
    if (!dataFetched) return;

    const newData = { primary, secondary };
    if (!isEqual(Fonts, newData)) {
      isUpdatingRef.current = true;
      updateSection("fonts", "fontsData", newData);
    }
  }, [primary, secondary, dataFetched]);

  return (
    <FontContext.Provider value={{ primary, secondary, setPrimary, setSecondary }}>
      <div className={availableFonts[primary].className}>{children}</div>
    </FontContext.Provider>
  );
}

export const useFont = () => useContext(FontContext);