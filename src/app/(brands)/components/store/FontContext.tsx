"use client";

import { createContext, useContext, ReactNode } from "react";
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

const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-playfair-display" });
const notoSans = Noto_Sans({ subsets: ["latin"], weight: ["400","500","700"], variable: "--font-noto-sans" });
const lobster = Lobster({ subsets: ["latin"], weight: ["400"], variable: "--font-lobster" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400","500","700"], variable: "--font-roboto" });
const pacifico = Pacifico({ subsets: ["latin"], weight: ["400"], variable: "--font-pacifico" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400","600"], variable: "--font-open-sans" });
const lato = Lato({ subsets: ["latin"], weight: ["400","700"], variable: "--font-lato" });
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
  PlayfairDisplay: playfairDisplay,
  NotoSans: notoSans,
  Lobster: lobster,
  Roboto: roboto,
  Pacifico: pacifico,
  OpenSans: openSans,
  Lato: lato,
  Montserrat: montserrat,
  Poppins: poppins,
  Oswald: oswald,
  Raleway: raleway,
  Merriweather: merriweather,
  Inter: inter,
  SourceSans3: sourceSans3,
  Ubuntu: ubuntu,
  Quicksand: quicksand,
  Righteous: righteous,
  PTSerif: ptSerif,
  Karla: karla,
  Cabin: cabin,
  JosefinSans: josefinSans,
  Nunito: nunito,
  Exo2: exo2,
  Rubik: rubik,
  Arvo: arvo,
  Manrope: manrope,
};

export type FontKey = keyof typeof availableFonts;

type FontContextType = {
  primaryFont: (typeof availableFonts)[FontKey];
  secondaryFont: (typeof availableFonts)[FontKey];
};

const FontContext = createContext<FontContextType>({
  primaryFont: playfairDisplay,
  secondaryFont: lato,
});

export function FontProvider({
  children,
  primary,
  secondary,
}: {
  children: ReactNode;
  primary: keyof typeof availableFonts;
  secondary: keyof typeof availableFonts;
}) {
  const primaryFont = availableFonts[primary] || playfairDisplay;
  const secondaryFont = availableFonts[secondary] || lato;

  return (
    <FontContext.Provider value={{ primaryFont, secondaryFont }}>
      <div className={primaryFont.className}>{children}</div>
    </FontContext.Provider>
  );
}

export const useFont = () => useContext(FontContext);