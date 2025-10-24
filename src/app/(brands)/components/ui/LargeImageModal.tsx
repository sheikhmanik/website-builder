"use client";

import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LargeImageModalProps {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  onClose: () => void;
  setCurrentIndex: (index: number) => void;
}

export default function LargeImageModal({
  isOpen,
  images,
  currentIndex,
  onClose,
  setCurrentIndex,
}: LargeImageModalProps) {
  if (!isOpen) return null;

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/90 flex items-center justify-center p-4"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="z-50 absolute top-5 right-5 text-white bg-black/40 hover:bg-black/70 p-2 rounded-full transition"
          >
            <X size={28} />
          </button>

          {/* Prev Button */}
          {images.length > 1 && (
            <button
              onClick={prevImage}
              className="z-50 absolute left-4 sm:left-8 text-white bg-black/40 hover:bg-black/70 p-3 rounded-full transition"
            >
              <ChevronLeft size={32} />
            </button>
          )}

          {/* Image */}
          <motion.div
            key={images[currentIndex]}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="z-40 relative max-w-[90vw] max-h-[85vh] flex items-center justify-center"
          >
            <Image
              src={images[currentIndex]}
              alt="Preview"
              width={1200}
              height={800}
              className="object-contain rounded-lg shadow-2xl w-auto h-auto max-h-[85vh]"
            />
          </motion.div>

          {/* Next Button */}
          {images.length > 1 && (
            <button
              onClick={nextImage}
              className="z-50 absolute right-4 sm:right-8 text-white bg-black/40 hover:bg-black/70 p-3 rounded-full transition"
            >
              <ChevronRight size={32} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}