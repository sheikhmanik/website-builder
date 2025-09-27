"use client";

import { useEffect, useState } from "react";
import QuillEditor from "./QuillEditor";
import { useUser } from "@/context/user_context";
import Auth from "@/components/auth";

interface EditAIModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newValue: string) => void;
}

export default function EditWithAIModal({
  isOpen,
  onClose,
  onSave,
}: EditAIModalProps) {
  const [editorValue, setEditorValue] = useState("");
  const [showSignup, setShowSignup] = useState(false);
  const { userId } = useUser();

  //   useEffect(() => {
  //     setEditorValue(value);
  //   }, [value]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-3">
      <div className="bg-white rounded-lg shadow-lg w-[600px] max-w-full p-4">
        <h2 className="text-lg font-semibold mb-4 text-gray-600">
          Add your notes for the text you want (optional)
        </h2>

        {/* <QuillEditor value={editorValue} onChange={setEditorValue} /> */}
        <textarea
          className="w-full border-solid border-[1px] border-[#999] rounded-md p-3"
          value={editorValue}
          onChange={(e) => setEditorValue(e.target.value)}
        ></textarea>

        <div className="mt-4 flex justify-end gap-2">
          <button
            className="px-4 py-1 bg-gray-300 rounded text-gray-500 cursor-pointer"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-1 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600 transition"
            onClick={() => {
              if (!userId) {
                setShowSignup(true);
                return;
              }
              onSave(editorValue);
              onClose();
            }}
          >
            Regenerate
          </button>
        </div>
      </div>

      {showSignup && <Auth onClose={() => setShowSignup(false)} />}
    </div>
  );
}
