import { useEffect, useRef, useState } from "react";
import { useTheme, ThemeName } from "../store/ThemeContext";
import ColorThief from "color-thief-browser";
import { usePageContent } from "../store/PageContent";
import ImageBoard from "../ui/ImageBoard";
import { isEqual } from "lodash";
import { createPortal } from "react-dom";

const themes: { name: ThemeName; colors: [string, string, string] }[] = [
  { name: "theme1", colors: ["#FFF9EF", "#2A514E", "#FFFFFF"] },
  { name: "theme2", colors: ["#FAF5F0", "#7D5A50", "#D9A066"] },
  { name: "theme3", colors: ["#E6F6F9", "#0288A8", "#FFD166"] },
  { name: "theme4", colors: ["#1B1B1B", "#6B2020", "#FFD966"] },
  { name: "theme5", colors: ["#FFF7F1", "#E07A5F", "#F1C40F"] },
  { name: "theme6", colors: ["#F6FBF5", "#2E8B57", "#FAD02E"] },
  { name: "theme7", colors: ["#FEF6F0", "#C62828", "#FF9800"] },
  { name: "theme8", colors: ["#FEF2E9", "#C77C5B", "#FDD786"] },
  { name: "theme9", colors: ["#FFF3F0", "#F48FB1", "#5A3E36"] },
  { name: "theme10", colors: ["#161616", "#4B1E1E", "#FFD54F"] },
  { name: "theme11", colors: ["#FAF3E0", "#8B3A3A", "#E4B169"] },
  { name: "theme12", colors: ["#FDFCF7", "#6D4C41", "#FF7043"] },
  { name: "theme13", colors: ["#F8F7F4", "#2C2C54", "#BFA14A"] },
  { name: "theme14", colors: ["#E8F6F9", "#0277BD", "#FFD166"] },
  { name: "theme15", colors: ["#F5FBF3", "#4CAF50", "#FDD835"] },
  { name: "theme16", colors: ["#FFF9F7", "#D2691E", "#F06292"] },
  { name: "theme17", colors: ["#FFF8F2", "#FF5722", "#009688"] },
  { name: "theme18", colors: ["#FAF9F6", "#9C6644", "#E76F51"] },
  { name: "theme19", colors: ["#F3F0E7", "#37474F", "#FFA000"] },
  { name: "theme20", colors: ["#FFFDF6", "#8D6E63", "#A5D6A7"] },
];

export default function ColorTheme() {
  
  const { theme, setTheme, setThemeName, themeName, setThemeByName } = useTheme();
  const { current, updateSection, homepageDataFetched } = usePageContent();
  const navbarData = current?.find((section: any) => section.sectionName === "navbar")?.data?.navbarData;
  
  const [showModalForTheme, setShowModalForTheme] = useState(false);
  const [applyImageTheme, setApplyImageTheme] = useState(false);
  const [extractedColors, setExtractedColors] = useState<{}>({});
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [logo, setLogo] = useState<string | null>(null);
  const isUpdatingRef = useRef(false);
  
  // ======================= CONVERTING IMAGE TO THEME =========================
  
  async function handleImageColorTheme(imageUrl: string) {
    try {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = imageUrl;

      img.onload = () => {
        const colorThief = new ColorThief();
        const palette = colorThief.getPalette(img, 5);
        if (!palette || palette.length === 0) return;

        const rgbToHex = (r: number, g: number, b: number) =>
          "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
        const colors = palette.map((c) => rgbToHex(c[0], c[1], c[2]));

        const newThemeVars = {
          "--background": colors[3] || "#FFFFFF",
          "--text": "#1a1a1a",
          "--navbar-bg": colors[0],
          "--navbar-text": "#ffffff",
          "--navbar-active-text": colors[1],
          "--footer-bg": colors[0],
          "--footer-text": "#ffffff",
          "--card": colors[3] || "#ffffff",
          "--card-text": "#000000",
          "--border": colors[4] || "#b2b2b2",
          "--button-bg": colors[2],
          "--button-text": "#ffffff",
        };

        setExtractedColors(newThemeVars);
        setShowModalForTheme(true);
      };
    } catch (error) {
      console.error("Error generating theme from image:", error);
    }
  }
  useEffect(() => {
    if (!applyImageTheme || !extractedColors) return;
    setThemeName("custom");

    (async () => {
      const mergedTheme = { ...theme, ...extractedColors };
      setTheme(mergedTheme);
      setThemeName("custom");
      try {
        updateSection("theme", "customTheme", { customTheme: mergedTheme });
        updateSection("theme", "activeTheme", { activeTheme: "custom" });
      } catch (err) {
        console.error("❌ Failed to update theme:", err);
      }

      // close modal and reset trigger
      setShowModalForTheme(false);
      setApplyImageTheme(false);
    })();
  }, [applyImageTheme]);
  
  // ✅ Sync from DB → local state
  useEffect(() => {
    if (!homepageDataFetched || !navbarData) return;

    if (!isEqual(navbarData.logo, logo)) {
      isUpdatingRef.current = true;
      setLogo(navbarData.logo);
    }
  }, [navbarData, homepageDataFetched]);

  // ✅ Sync from local → DB
  useEffect(() => {
    if (!homepageDataFetched || isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    if (!isEqual(navbarData?.logo, logo)) {
      updateSection("navbar", "navbarData", { ...navbarData, logo });
    }
  }, [logo, homepageDataFetched]);

  return (
    <>

      <div className="max-w-4xl mx-auto">

        <div className="my-3 w-full">
          <div className="flex flex-col gap-3 p-3 rounded-xl shadow-sm w-full max-w-md border border-gray-400">
            <div className="flex items-center justify-between w-full gap-1 mt-3">
              <span className="font-semibold">Upload your logo to set your website theme</span>
            </div>
            <div
              className="p-2 border border-gray-400 rounded-xl cursor-pointer text-sm"
              onClick={() => setIsImageModalOpen(true)}
            >
              Upload logo..
            </div>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-2">Choose a Theme</h2>
        <p className="text-gray-500 mb-6 text-sm">
          Pick a color palette that matches your restaurant style.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {themes.map((t) => (
            <button
              key={t.name}
              onClick={() => setThemeByName(t.name)}
              className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all transform hover:scale-105 hover:shadow-lg ${
                themeName === t.name
                  ? "border-gray-500"
                  : "border-gray-200"
              }`}
            >
              <div className="flex gap-1">
                {t.colors.map((c, i) => (
                  <div
                    key={i}
                    className="w-5 h-5 sm:w-7 sm:h-7 rounded-full border border-gray-300"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {showModalForTheme && createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white p-10 rounded-xl shadow-2xl w-80 sm:w-96 max-h-[80vh] overflow-hidden transition-transform transform">
            <h2 className="text-lg font-semibold mb-4 text-center">
              Generated a theme from this image
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:px-4 relative max-h-[50vh] pr-2 sm:pr-3 md:pr-5 overflow-y-auto">
              {Object.entries(extractedColors).map(([key, value]) => {
                // Convert "--navbar-bg" → "Navbar BG"
                const label = key
                  .replace(/^--/, "") // remove leading --
                  .split("-") // split words
                  .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize
                  .join(" ");

                return (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-3"
                  >
                    <label className="text-sm sm:text-md font-semibold">
                      {label}:
                    </label>

                    <div
                      className="w-7 h-7 sm:w-10 sm:h-10 rounded-full border shadow-sm hover:scale-105 transition-transform"
                      style={{ backgroundColor: value as string }}
                      title={`${label}: ${value}`}
                      onClick={() =>
                        navigator.clipboard.writeText(value as string)
                      } // copy hex
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => {
                  setShowModalForTheme(false);
                  setApplyImageTheme(false);
                }}
                className="px-3 py-2 rounded-md text-sm font-semibold bg-gray-300 hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setApplyImageTheme(true);
                  setShowModalForTheme(false);
                }}
                className="px-3 py-2 rounded-md text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Apply This Theme
              </button>
            </div>
          </div>
        </div>,document.body
      )}

      {isImageModalOpen && createPortal(
        <ImageBoard
          isOpen={isImageModalOpen}
          onClose={() => setIsImageModalOpen(false)}
          onSelectImage={(logo) => {
            setLogo(logo);
            handleImageColorTheme(logo);
          }}
        />,document.body
      )}

    </>
  );
}
