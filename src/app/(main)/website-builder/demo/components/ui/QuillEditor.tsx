"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

type QuillEditorProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function QuillEditor({ value, onChange }: QuillEditorProps) {
  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline"],
      [{ color: [] }],
      [{ align: [] }],
      ["link", "image"],
      ["clean"],
    ],
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "color",
    "align",
    "link",
    "image",
  ];

  return (
    <div>
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder="Write something awesome..."
        className="text-gray-800 bg-white border border-gray-300 rounded-lg shadow-sm min-h-40 max-h-96 overflow-y-auto"
      />
      <style jsx global>{`
        .ql-container {
          min-height: 160px;
        }
        .ql-editor {
          min-height: 160px;
          padding: 8px 12px;
        }
      `}</style>
    </div>
  );
}