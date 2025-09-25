"use client";
import { FC, ReactNode } from "react";

type Props = {
  isOpen: boolean;
  onClose: (A?: any) => void;
  children: ReactNode;
  className?: string;
};

const Modal: FC<Props> = ({ children, isOpen, onClose, className }) => {
  return (
    <div
      className={`z-50 transition-all duration-200 fixed grid place-content-center h-full w-full top-0 left-0 bg-slate-900/30 backdrop-blur-[2px] ${
        isOpen ? "" : "invisible opacity-0"
      } `}
      onClick={() => onClose(false)}
    >
      <div
        className={`relative transition-all duration-200 bg-white w-[90vw] sm:w-[60vw] min-w-[300px] h-[80vh] rounded-lg shadow-xl p-4 overflow-auto ${
          isOpen ? "translate-x-0" : "translate-x-40"
        } ${className} `}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => onClose(false)}
          className="flex absolute right-5 top-3 text-xl font-bold border-solid border-[1px] border-[#aaa] cursor-pointer rounded-full w-[40px] h-[40px] items-center z-10 justify-center"
        >
          x
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
