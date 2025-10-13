"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import axios from "axios";

export type ThemeName =
  | "theme1"
  | "theme2"
  | "theme3"
  | "theme4"
  | "theme5"
  | "theme6"
  | "theme7"
  | "theme8"
  | "theme9"
  | "theme10"
  | "theme11"
  | "theme12"
  | "theme13"
  | "theme14"
  | "theme15"
  | "theme16"
  | "theme17"
  | "theme18"
  | "theme19"
  | "theme20"
  | "custom"
;

const themes: Record<string, Theme> = {
  theme1: {
    "--background": "#FFF7EE",
    "--text": "#4A4A3F",
    "--navbar-bg": "#D1495B",
    "--navbar-text": "#FFF7EE",
    "--footer-bg": "#A8323C",
    "--footer-text": "#FFF7EE",
    "--card": "#FFEFE0",
    "--card-text": "#4A4A3F",
    "--border": "#D1495B",
    "--button-bg": "#D1495B",
    "--button-text": "#FFF7EE",
    "--navbar-active-text": "#F2A65A",
  },
  theme2: {
    "--background": "#F0F4F8",
    "--text": "#2E3A59",
    "--navbar-bg": "#005F73",
    "--navbar-text": "#E9D8A6",
    "--footer-bg": "#0A9396",
    "--footer-text": "#FFF",
    "--card": "#94D2BD",
    "--card-text": "#001219",
    "--border": "#005F73",
    "--button-bg": "#0A9396",
    "--button-text": "#FFF",
    "--navbar-active-text": "#EE9B00",
  },
  theme3: {
    "--background": "#E6F6F9",
    "--text": "#105D7A",
    "--navbar-bg": "#0288A8",
    "--navbar-text": "#FFFFFF",
    "--footer-bg": "#01637B",
    "--footer-text": "#FFFFFF",
    "--card": "#DFF3F6",
    "--card-text": "#105D7A",
    "--border": "#0288A8",
    "--button-bg": "#0288A8",
    "--button-text": "#FFFFFF",
    "--navbar-active-text": "#FFD166",
  },
  theme4: {
    "--background": "#1B1B1B",
    "--text": "#CBB77B",
    "--navbar-bg": "#6B2020",
    "--navbar-text": "#F5F5F5",
    "--footer-bg": "#4A1414",
    "--footer-text": "#F5F5F5",
    "--card": "#2A2A2A",
    "--card-text": "#CBB77B",
    "--border": "#CBB77B",
    "--button-bg": "#CBB77B",
    "--button-text": "#1B1B1B",
    "--navbar-active-text": "#FFD966",
  },
  theme5: {
    "--background": "#FFF7F1",
    "--text": "#322E2B",
    "--navbar-bg": "#E07A5F",
    "--navbar-text": "#FFF7F1",
    "--footer-bg": "#B25D3B",
    "--footer-text": "#FFF7F1",
    "--card": "#FFE7D9",
    "--card-text": "#322E2B",
    "--border": "#E07A5F",
    "--button-bg": "#E74C3C",
    "--button-text": "#FFF7F1",
    "--navbar-active-text": "#F1C40F",
  },
  theme6: {
    "--background": "#F6FBF5",
    "--text": "#4B4A3F",
    "--navbar-bg": "#2E8B57",
    "--navbar-text": "#F6FBF5",
    "--footer-bg": "#246948",
    "--footer-text": "#F6FBF5",
    "--card": "#E4F7E3",
    "--card-text": "#4B4A3F",
    "--border": "#2E8B57",
    "--button-bg": "#2E8B57",
    "--button-text": "#F6FBF5",
    "--navbar-active-text": "#FAD02E",
  },
  theme7: {
    "--background": "#FEF6F0",
    "--text": "#2C2C2C",
    "--navbar-bg": "#C62828",
    "--navbar-text": "#FEF6F0",
    "--footer-bg": "#8E1B1B",
    "--footer-text": "#FEF6F0",
    "--card": "#FFF0E6",
    "--card-text": "#2C2C2C",
    "--border": "#C62828",
    "--button-bg": "#FF9800",
    "--button-text": "#FEF6F0",
    "--navbar-active-text": "#FFD54F",
  },
  theme8: {
    "--background": "#FEF2E9",
    "--text": "#2C3A67",
    "--navbar-bg": "#C77C5B",
    "--navbar-text": "#FFFFFF",
    "--footer-bg": "#A75C45",
    "--footer-text": "#FFFFFF",
    "--card": "#F7EDE3",
    "--card-text": "#2C3A67",
    "--border": "#C77C5B",
    "--button-bg": "#2C3A67",
    "--button-text": "#FFFFFF",
    "--navbar-active-text": "#FDD786",
  },
  theme9: {
    "--background": "#FFF3F0",
    "--text": "#5A3E36",
    "--navbar-bg": "#F48FB1",
    "--navbar-text": "#FFF3F0",
    "--footer-bg": "#D46A8C",
    "--footer-text": "#FFF3F0",
    "--card": "#FFE4EB",
    "--card-text": "#5A3E36",
    "--border": "#F48FB1",
    "--button-bg": "#5A3E36",
    "--button-text": "#FFF3F0",
    "--navbar-active-text": "#FFE082",
  },
  theme10: {
    "--background": "#161616",
    "--text": "#B9A676",
    "--navbar-bg": "#4B1E1E",
    "--navbar-text": "#B9A676",
    "--footer-bg": "#2F1414",
    "--footer-text": "#B9A676",
    "--card": "#1F1F1F",
    "--card-text": "#B9A676",
    "--border": "#B9A676",
    "--button-bg": "#B9A676",
    "--button-text": "#161616",
    "--navbar-active-text": "#FFD54F",
  },
  theme11: {
    "--background": "#FAF3E0",
    "--text": "#3B2F2F",
    "--navbar-bg": "#8B3A3A",
    "--navbar-text": "#FAF3E0",
    "--footer-bg": "#5C2C2C",
    "--footer-text": "#FAF3E0",
    "--card": "#F2E5D5",
    "--card-text": "#3B2F2F",
    "--border": "#8B3A3A",
    "--button-bg": "#A0522D",
    "--button-text": "#FAF3E0",
    "--navbar-active-text": "#E4B169",
  },
  theme12: {
    "--background": "#FDFCF7",
    "--text": "#333333",
    "--navbar-bg": "#6D4C41",
    "--navbar-text": "#FDFCF7",
    "--footer-bg": "#4E342E",
    "--footer-text": "#FDFCF7",
    "--card": "#EFEAE3",
    "--card-text": "#333333",
    "--border": "#6D4C41",
    "--button-bg": "#FF7043",
    "--button-text": "#FDFCF7",
    "--navbar-active-text": "#FFD54F",
  },
  theme13: {
    "--background": "#F8F7F4",
    "--text": "#2A2A2A",
    "--navbar-bg": "#2C2C54",
    "--navbar-text": "#EDEDED",
    "--footer-bg": "#1E1E3F",
    "--footer-text": "#EDEDED",
    "--card": "#ECEBE6",
    "--card-text": "#2A2A2A",
    "--border": "#BFA14A",
    "--button-bg": "#BFA14A",
    "--button-text": "#F8F7F4",
    "--navbar-active-text": "#F7C873",
  },
  theme14: {
    "--background": "#E8F6F9",
    "--text": "#084C61",
    "--navbar-bg": "#0277BD",
    "--navbar-text": "#E8F6F9",
    "--footer-bg": "#015C8B",
    "--footer-text": "#E8F6F9",
    "--card": "#DFF2F6",
    "--card-text": "#084C61",
    "--border": "#0277BD",
    "--button-bg": "#0288D1",
    "--button-text": "#FFFFFF",
    "--navbar-active-text": "#FFD166",
  },
  theme15: {
    "--background": "#F5FBF3",
    "--text": "#2D3A2E",
    "--navbar-bg": "#4CAF50",
    "--navbar-text": "#F5FBF3",
    "--footer-bg": "#2E7D32",
    "--footer-text": "#F5FBF3",
    "--card": "#E2F5E1",
    "--card-text": "#2D3A2E",
    "--border": "#4CAF50",
    "--button-bg": "#81C784",
    "--button-text": "#2D3A2E",
    "--navbar-active-text": "#FDD835",
  },
  theme16: {
    "--background": "#FFF9F7",
    "--text": "#3E2723",
    "--navbar-bg": "#D2691E",
    "--navbar-text": "#FFF9F7",
    "--footer-bg": "#8B4513",
    "--footer-text": "#FFF9F7",
    "--card": "#FFEFEA",
    "--card-text": "#3E2723",
    "--border": "#D2691E",
    "--button-bg": "#F06292",
    "--button-text": "#FFF9F7",
    "--navbar-active-text": "#FFD54F",
  },
  theme17: {
    "--background": "#FFF8F2",
    "--text": "#2E2E2E",
    "--navbar-bg": "#FF5722",
    "--navbar-text": "#FFF8F2",
    "--footer-bg": "#BF360C",
    "--footer-text": "#FFF8F2",
    "--card": "#FFE8E0",
    "--card-text": "#2E2E2E",
    "--border": "#FF5722",
    "--button-bg": "#009688",
    "--button-text": "#FFF8F2",
    "--navbar-active-text": "#FFC107",
  },
  theme18: {
    "--background": "#FFFDF6",
    "--text": "#2D1B2E",
    "--navbar-bg": "#6A0572",
    "--navbar-text": "#FFFDF6",
    "--footer-bg": "#47024E",
    "--footer-text": "#FFFDF6",
    "--card": "#F6EFF9",
    "--card-text": "#2D1B2E",
    "--border": "#6A0572",
    "--button-bg": "#E63946",
    "--button-text": "#FFFDF6",
    "--navbar-active-text": "#FFB347",
  },
  theme19: {
    "--background": "#FAFAFA",
    "--text": "#1A1A40",
    "--navbar-bg": "#1A1A40",
    "--navbar-text": "#FAFAFA",
    "--footer-bg": "#0E0E24",
    "--footer-text": "#FAFAFA",
    "--card": "#EDEDED",
    "--card-text": "#1A1A40",
    "--border": "#FFB400",
    "--button-bg": "#FFB400",
    "--button-text": "#1A1A40",
    "--navbar-active-text": "#FFDD57",
  },
  theme20: {
    "--background": "#F9FAF7",
    "--text": "#2F5233",
    "--navbar-bg": "#2F5233",
    "--navbar-text": "#F9FAF7",
    "--footer-bg": "#1E3920",
    "--footer-text": "#F9FAF7",
    "--card": "#EAF4E3",
    "--card-text": "#2F5233",
    "--border": "#A7C957",
    "--button-bg": "#A7C957",
    "--button-text": "#2F5233",
    "--navbar-active-text": "#FFD54F",
  },
};

type Theme = Record<string, string>;

interface ThemeContextType {
  theme: Theme;
  themeName: ThemeName;
  setThemeByName: (name: ThemeName) => void;
  updateCustomTheme: (variable: string, value: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(themes.theme1);
  const [themeName, setThemeName] = useState<ThemeName>("theme1");

  // Fetch active theme (predefined or custom)
  const fetchActiveTheme = async () => {
    try {
      // Check localStorage first
      const storedTheme = localStorage.getItem(
        "activeTheme"
      ) as ThemeName | null;
      if (storedTheme === "custom") {
        // Load custom theme from DB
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

        const data = res.data.find(
          (section: any) => section.sectionName === "customTheme"
        );
        if (data?.customTheme) {
          setThemeName("custom");
          setTheme(data.customTheme);
          return;
        }
      }

      if (storedTheme && themes[storedTheme]) {
        setThemeName(storedTheme);
        setTheme(themes[storedTheme]);
        return;
      }

      // Fallback → fetch from DB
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
      if (activeThemeData?.activeTheme) {
        const dbTheme = activeThemeData.activeTheme as ThemeName;

        if (dbTheme === "custom") {
          const customData = res.data.find(
            (s: any) => s.sectionName === "customTheme"
          );
          if (customData?.customTheme) {
            setThemeName("custom");
            setTheme(customData.customTheme);
            localStorage.setItem("activeTheme", "custom");
            return;
          }
        }

        if (themes[dbTheme]) {
          setThemeName(dbTheme);
          setTheme(themes[dbTheme]);
          localStorage.setItem("activeTheme", dbTheme);
          return;
        }
      }
    } catch (err) {
      console.error("Error fetching active theme:", err);
    }
  };

  // Switch between predefined themes
  const setThemeByName = async (name: ThemeName) => {
    if (name === "custom") {
      // custom theme handled by Brand updates
      setThemeName("custom");
      localStorage.setItem("activeTheme", "custom");
      return;
    }

    if (!themes[name]) return;
    setThemeName(name);
    setTheme(themes[name]);
    localStorage.setItem("activeTheme", name);

    try {
      await axios.post("https://api.fuvii.com/website/content/update", {
        content: [{ sectionName: "activeTheme", activeTheme: name }],
      });
      console.log("✅ Theme saved to DB:", name);
    } catch (err) {
      console.error("Error saving theme:", err);
    }
  };

  // Update custom theme variables
  const updateCustomTheme = async (variable: string, value: string) => {
    const updated = { ...theme, [variable]: value };
    setTheme(updated);
    setThemeName("custom");
    localStorage.setItem("activeTheme", "custom");

    try {
      await axios.post("https://api.fuvii.com/website/content/update", {
        content: [{ sectionName: "customTheme", customTheme: updated }],
      });

      await axios.post("https://api.fuvii.com/website/content/update", {
        content: [{ sectionName: "activeTheme", activeTheme: "custom" }],
      });

      console.log("✅ Custom theme updated:", updated);
    } catch (err) {
      console.error("Error updating custom theme:", err);
    }
  };

  useEffect(() => {
    fetchActiveTheme();
  }, []);

  return (
    <ThemeContext.Provider
      value={{ theme, themeName, setThemeByName, updateCustomTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
