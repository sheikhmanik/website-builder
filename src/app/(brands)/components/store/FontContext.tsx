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