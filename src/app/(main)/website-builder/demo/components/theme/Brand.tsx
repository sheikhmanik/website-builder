"use client";

import { ALargeSmall } from "lucide-react";
import { useTheme } from "./ThemeContext";
import { useState } from "react";
import { ChromePicker, ColorResult } from "react-color";
import { createPortal } from "react-dom";
import { useFont, availableFonts } from "../store/FontContext";

export default function Brand() {
  const { theme, updateCustomTheme } = useTheme();
  const { primary, secondary, setPrimary, setSecondary } = useFont();

  const variables = [
    { name: "--background", label: "Background" },
    { name: "--text", label: "Text" },
    { name: "--navbar-bg", label: "Navbar Background" },
    { name: "--navbar-text", label: "Navbar Text" },
    { name: "--footer-bg", label: "Footer Background" },
    { name: "--footer-text", label: "Footer Text" },
    { name: "--card", label: "Card Background" },
    { name: "--card-text", label: "Card Text" },
    { name: "--border", label: "Border" },
    { name: "--button-bg", label: "Button Background" },
    { name: "--button-text", label: "Button Text" },
    { name: "--navbar-active-text", label: "Navbar Active Text" },
  ];

  const [activePicker, setActivePicker] = useState<string | null>(null);

  return (
    <div className="max-w-3xl mx-auto overflow-y-auto">
      <div className="flex flex-col shadow-md p-4 rounded-lg bg-white border border-gray-200 max-w-sm">

        <div className="flex items-center gap-2 mb-4">
          <ALargeSmall size={20} className="text-orange-500" />
          <span className="font-semibold text-gray-700 text-lg">Fonts</span>
        </div>

        <div className="flex flex-col mb-3">
          <label className="text-sm font-medium text-gray-600 mb-1">Primary Font</label>
          <select
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={primary}
            onChange={(e) => setPrimary(e.target.value as keyof typeof availableFonts)}
          >
            {Object.keys(availableFonts).map((fontKey) => (
              <option
                key={fontKey}
                value={fontKey}
                style={{ fontFamily: `var(${availableFonts[fontKey as keyof typeof availableFonts].variable})` }}
              >
                {fontKey}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-600 mb-1">Secondary Font</label>
          <select
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={secondary}
            onChange={(e) => setSecondary(e.target.value as keyof typeof availableFonts)}
          >
            {Object.keys(availableFonts).map((fontKey) => (
              <option
                key={fontKey}
                value={fontKey}
                style={{ fontFamily: `var(${availableFonts[fontKey as keyof typeof availableFonts].variable})` }}
              >
                {fontKey}
              </option>
            ))}
          </select>
        </div>
        
      </div>
      <div className="pt-10">
        <h2 className="text-xl font-semibold mb-4">Brand Colors</h2>
        <p className="text-gray-500 mb-6 text-sm">
          Click the color square to edit the variable for the selected theme.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:px-4 relative">
          {variables.map((v) => (
            <div key={v.name} className="flex items-center justify-between gap-3">
              <label className="text-sm sm:text-md font-semibold">{v.label}:</label>
              <div
                className="w-7 h-7 sm:w-10 sm:h-10 rounded-full border cursor-pointer"
                style={{ backgroundColor: theme[v.name] || "#000000" }}
                onClick={() => setActivePicker(activePicker === v.name ? null : v.name)}
              />

              {activePicker === v.name &&
                createPortal(
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10">
                    <div className="bg-white p-6 rounded-xl shadow-2xl space-y-3 w-full max-w-sm mx-2">
                      <h3 className="text-lg font-semibold mb-3">{v.label}</h3>
                      <ChromePicker
                        color={theme[v.name] || "#000000"}
                        onChange={(color: ColorResult) => updateCustomTheme(v.name, color.hex)}
                        disableAlpha
                        className="!w-full"
                      />
                      <div className="flex justify-end mt-4">
                        <button
                          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                          onClick={() => setActivePicker(null)}
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>,
                  document.body
                )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
