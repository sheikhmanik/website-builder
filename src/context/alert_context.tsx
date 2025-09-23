"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type AlertButton = {
  label: string;
  onClick: () => void;
  style?: string;
};

type AlertOptions = {
  title: string;
  message: string;
  buttons: AlertButton[];
};

type AlertContextType = {
  showAlert: (options: AlertOptions | null) => void;
};

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export function useAlert() {
  const context = useContext(AlertContext);
  if (!context) throw new Error("useAlert must be used within AlertProvider");
  return context;
}

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [alertOptions, setAlertOptions] = useState<AlertOptions | null>(null);

  const showAlert = (options: AlertOptions | null) => {
    setAlertOptions(options);
  };

  const handleClose = () => {
    setAlertOptions(null);
  };

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}
      {alertOptions && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-[85%] max-w-sm relative">
            <h2 className="text-xl font-semibold mb-3">{alertOptions.title}</h2>
            <p className="text-gray-600  text-base mb-6">
              {alertOptions.message}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {alertOptions.buttons.map((btn, i) => (
                <button
                  key={i}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
                    btn.style || "bg-[#7061f0] text-white"
                  }`}
                  onClick={() => {
                    btn.onClick();
                    handleClose();
                  }}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* <button
              className="absolute top-2 right-3 text-gray-400 hover:text-black"
              onClick={handleClose}
            >
              &times;
            </button> */}
          </div>
        </div>
      )}
    </AlertContext.Provider>
  );
};
