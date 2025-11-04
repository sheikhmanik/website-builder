import { useTheme, ThemeName } from "../store/ThemeContext";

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
  const { themeName, setThemeByName } = useTheme();

  return (
    <div className="max-w-4xl mx-auto">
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
  );
}
