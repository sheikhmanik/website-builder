// components/Toast.js
import { useEffect } from "react";

export default function SimpleToast({
  message,
  show,
  onClose,
}: {
  message: string;
  show: boolean;
  onClose?: () => void;
}) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => onClose?.(), 2000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-black text-white text-sm px-4 py-2 rounded-lg shadow-lg animate-fadeIn z-50">
      {message}
    </div>
  );
}
