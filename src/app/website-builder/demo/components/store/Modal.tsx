// ModalContext.tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface ModalContextType {
    isModalFromOutside: boolean;
    setIsModalFromOutside: (value: boolean) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
    const [isModalFromOutside, setIsModalFromOutside] = useState(false);

    return (
        <ModalContext.Provider value={{ isModalFromOutside, setIsModalFromOutside }}>
            {children}
        </ModalContext.Provider>
    );
}

// Custom hook for easier usage
export function useModalContext() {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error("useModalContext must be used within a ModalProvider");
    }
    return context;
}
