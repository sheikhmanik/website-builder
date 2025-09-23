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
            ["link", "image"],
        ],
    };

    return (
        <div>
            <ReactQuill
                theme="snow"
                value={value}
                onChange={onChange}
                modules={modules}
                placeholder="Write something awesome..."
                className="text-gray-800 bg-white border border-gray-300 rounded-lg shadow-sm max-h-96 overflow-y-auto"
            />
        </div>
    )
}
