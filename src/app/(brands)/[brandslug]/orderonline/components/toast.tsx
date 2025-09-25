// components/Toast.tsx
import { useEffect } from "react";

export default function Toast({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // auto close in 3s

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-16 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-2 rounded-full shadow z-50 animate-toast text-xs whitespace-nowrap">
      {message}
    </div>
  );
}
