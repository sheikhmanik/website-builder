"use client";

import { useTheme } from "./ThemeContext";
import { useState } from "react";
import { ChromePicker, ColorResult } from "react-color";
import { createPortal } from "react-dom";

export default function Brand() {
  const { theme, updateCustomTheme } = useTheme();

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
      <h2 className="text-xl font-semibold mb-4">Brand Colors</h2>
      <p className="text-gray-500 mb-6 text-sm">
        Click the color square to edit the variable for the selected theme.
      </p>

      <div className="grid grid-cols-1 gap-3 p-2 sm:px-4 relative">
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
  );
}
