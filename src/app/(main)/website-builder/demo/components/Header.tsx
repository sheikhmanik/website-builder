"use client";

import { useState } from "react";
import { Palette, PlusCircle, Triangle, X } from "lucide-react";
import ColorTheme from "./theme/ColorTheme";
import Brand from "./theme/Brand";
import { useModalContext } from "./store/Modal";

export default function Header() {

    const { setIsModalFromOutside } = useModalContext();

    const [isOpen, setIsOpen] = useState(false);
    const [showPublishModal, setShowPublishModal] = useState(false);
    const [activeTab, setActiveTab] = useState<"colorTheme" | "brand">("colorTheme");

    const handlePublish = () => {
        setShowPublishModal(true);
    };

    const confirmPublish = () => {
        setShowPublishModal(false);
        // Open new tab
        window.open("https://demo.fuvii.com/", "_blank", "noopener,noreferrer");
        // Close current tab
        window.close();
    };

    return (
        <>
        <header className="p-2 sticky top-0 bg-white z-40">
            <div className="container mx-auto flex items-center justify-end gap-3 sm:gap-5">

                <div
                    className="flex items-center justify-center cursor-pointer gap-1 text-blue-500"
                    onClick={() => setIsModalFromOutside(true)}
                >
                    <PlusCircle />
                    <button className="cursor-pointer">Pages</button>
                </div>

                <div
                    className="flex items-center justify-center cursor-pointer gap-1 text-blue-500"
                    onClick={() => setIsOpen(true)}
                >
                    <Palette />
                    <button className="cursor-pointer">Change theme</button>
                </div>

                <a href="https://demo.fuvii.com/" target="_blank" rel="noopener noreferrer">
                    <div className="flex items-center justify-center border border-gray-300 text-gray-500 px-3 py-[7px] rounded gap-2">
                    <Triangle className="rotate-90" size={16} />
                    <p>Preview</p>
                    </div>
                </a>

                <div className="bg-blue-500 text-white px-3 py-2 rounded cursor-pointer" onClick={handlePublish}>
                    <p>Publish</p>
                </div>
                
            </div>
        </header>

        {/* Theme Sidebar overlay */}
        <div
            className={`fixed inset-0 transition-opacity z-50 bg-black/40 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
            onClick={() => setIsOpen(false)}
        />

        {/* Theme Sidebar */}
        <div
            className={`fixed top-0 right-0 h-full overflow-y-auto bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 w-64 sm:w-96 rounded-l-xl ${
            isOpen ? "translate-x-0" : "translate-x-full"
            }`}
        >
            <div className="sticky top-0 bg-white z-20">
            <div className="flex items-center justify-between p-4 bg-blue-100 rounded-tl-xl sticky">
                <h2 className="font-semibold">Theme Settings</h2>
                <button onClick={() => setIsOpen(false)} className="cursor-pointer">
                <X />
                </button>
            </div>
            <div className="flex items-center justify-between gap-3">
                <div
                onClick={() => setActiveTab("colorTheme")}
                className={`flex-1 cursor-pointer flex items-center justify-center p-2 ${
                    activeTab === "colorTheme" ? "border-b-2 border-blue-500 font-medium bg-gray-100" : "text-gray-500"
                }`}
                >
                Theme
                </div>
                <div
                onClick={() => setActiveTab("brand")}
                className={`flex-1 cursor-pointer flex items-center justify-center p-2 ${
                    activeTab === "brand" ? "border-b-2 border-blue-500 font-medium bg-gray-100" : "text-gray-500"
                }`}
                >
                Brand
                </div>
            </div>
            </div>

            <div className="flex-1 p-5">{activeTab === "colorTheme" ? <ColorTheme /> : <Brand />}</div>
        </div>

        {/* Publish Modal */}
        {showPublishModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl shadow-lg p-6 w-80 text-center">
                <p className="text-lg font-semibold mb-4">Are you sure you want to publish?</p>
                <div className="flex justify-center gap-4">
                <button
                    className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                    onClick={() => setShowPublishModal(false)}
                >
                    No
                </button>
                <button
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    onClick={confirmPublish}
                >
                    Yes
                </button>
                </div>
            </div>
            </div>
        )}
        </>
    )
}
