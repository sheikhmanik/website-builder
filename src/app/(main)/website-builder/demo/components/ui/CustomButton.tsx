import { useState } from "react";

interface ClickableButtonProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (text: string, url: string) => void;
}

export default function CustomButton({ isOpen, onClose, onSave }: ClickableButtonProps) {
    const [buttonText, setButtonText] = useState("");
    const [buttonUrl, setButtonUrl] = useState("");

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-8 relative">
                <button
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                    onClick={onClose}
                >
                    ✕
                </button>

                <h2 className="text-2xl font-bold text-center text-orange-500 mb-6">
                    Configure Custom Button
                </h2>

                <div className="flex flex-col gap-6">
                    <div className="flex flex-col">
                        <label className="text-gray-700 font-medium mb-2">Button Text</label>
                        <input
                            type="text"
                            className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                            placeholder="Enter button text"
                            value={buttonText}
                            onChange={(e) => setButtonText(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-gray-700 font-medium mb-2">Button URL</label>
                        <input
                            type="url"
                            className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                            placeholder="Enter URL"
                            value={buttonUrl}
                            onChange={(e) => setButtonUrl(e.target.value)}
                        />
                    </div>

                    <button
                        className="bg-orange-500 text-white py-3 rounded-md font-semibold hover:bg-orange-600 transition"
                        onClick={() => {
                            onSave(buttonText, buttonUrl);
                            onClose();
                        }}
                    >
                        Save Button
                    </button>
                </div>
            </div>
        </div>
    );
}
