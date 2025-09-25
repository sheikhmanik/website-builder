"use client";

import { useState } from "react";
import { X, Book, Utensils, Images, Mail, HelpCircle, Handshake, Sparkle, LocateFixed, Settings, Star, Quote, PenTool, Edit3 } from "lucide-react";

type comp = "aboutus" | "highlights" | "homemenu" | "homegallery" | "miniContact" | "faq" | "commitment" | "homepagemap" | "services" | "reviews" | "testimonials" | "blogs";

interface ButtonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectItem: (arg: comp) => void;
  onGenerate: () => void;
};

const items: { label: string; value: comp; icon: React.ElementType }[] = [
  { label: "About Us", value: "aboutus", icon: Book },
  { label: "Highlights", value: "highlights", icon: Sparkle },
  { label: "Menu", value: "homemenu", icon: Utensils },
  { label: "Gallery", value: "homegallery", icon: Images },
  { label: "Contact", value: "miniContact", icon: Mail },
  { label: "FAQ", value: "faq", icon: HelpCircle },
  { label: "Vision/Mision", value: "commitment", icon: Handshake },
  { label: "Maps", value: "homepagemap", icon: LocateFixed },
  { label: "Services", value: "services", icon: Settings },
  { label: "Reviews", value: "reviews", icon: Star },
  { label: "Testimonials", value: "testimonials", icon: Quote },
  { label: "Blogs", value: "blogs", icon: Edit3 },
];

export default function AddButtonModal({
  isOpen,
  onClose,
  onSelectItem,
  onGenerate,
}: ButtonModalProps) {
  const [selected, setSelected] = useState<comp | null>(null);

  if (!isOpen) return null;

  function handleSave() {
    onGenerate();
    setSelected(null);
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-3">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl w-[520px] max-w-full p-6 relative animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition"
        >
          <X size={20} />
        </button>

        {/* Title */}
        <h2 className="text-xl font-semibold mb-6 text-gray-800 text-center tracking-wide">
          Select a Section
        </h2>

        {/* Grid of Items */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[60vh] p-5 border border-gray-300 rounded-lg overflow-y-auto">
        {items.map(({ label, value, icon: Icon }) => (
          <button
            key={value}
            onClick={() => {
              if (selected === value) {
                // if already selected, deselect
                setSelected(null);
                onSelectItem(null as any); // <-- if onSelectItem must handle deselect
              } else {
                setSelected(value);
                onSelectItem(value);
              }
            }}
            className={`flex flex-col items-center justify-center gap-2 p-2 rounded-xl border transition-all shadow-sm text-sm
              ${
                selected === value
                  ? "bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-transparent shadow-md scale-105"
                  : "bg-white hover:bg-gray-50 border-gray-200 text-gray-600"
              }`}
          >
            <Icon
              size={22}
              className={`transition ${
                selected === value ? "text-white" : "text-blue-500"
              }`}
            />
            <span className="font-medium">{label}</span>
          </button>
        ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-end gap-3">
          <button
            className="px-4 py-1.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition text-sm"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            disabled={!selected}
            className={`px-4 py-1.5 rounded-lg text-white font-medium text-sm transition
              ${
                selected
                  ? "bg-blue-600 hover:bg-blue-700 shadow-sm"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
