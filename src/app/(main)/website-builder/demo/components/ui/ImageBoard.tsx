"use client";

import { useState } from "react";
import Image from "next/image";
import { getS3UploadUrl, uploadFileToS3 } from "../utils/s3Upload"; // Make sure these are imported
import imgUrl from "../../uploaded-image-urls.json";
import imageCompression from "browser-image-compression";

interface ImageBoardProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectImage: (url: string) => void;
}

const dummyImages = imgUrl;

export default function ImageBoard({
  isOpen,
  onClose,
  onSelectImage,
}: ImageBoardProps) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [defaultImg, setDefaultImg] = useState(true);
  const [upload, setUpload] = useState(false);

  if (!isOpen) return null;

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    let imageFile = file;

    if (file.size > 500 * 1024) {
      try {
        const options = {
          maxSizeMB: 0.5, // Target below 500 KB
          maxWidthOrHeight: 1920, // Optional resize
          useWebWorker: true,
        };
        imageFile = await imageCompression(file, options);
        console.log(
          `Compressed from ${(file.size / 1024).toFixed(1)} KB → ${(imageFile.size / 1024).toFixed(1)} KB`
        );
      } catch (err) {
        console.error("Compression failed:", err);
        alert("Image compression failed. Please try again.");
        return;
      }
    }

    const ext = "." + file.name.split(".").pop();
    try {
      const uploadUrl = await getS3UploadUrl(ext);

      if (uploadUrl.url) {
        const imageUrl = await uploadFileToS3(
          uploadUrl.url,
          `${uploadUrl.fileName}${ext}`,
          imageFile
        );

        setUploadedImage(imageUrl); // Show thumbnail preview
        onSelectImage(imageUrl); // Pass S3 URL to AboutUs component
        onClose();
      }
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Image upload failed, please try again.");
    }

    e.target.value = ""; // Reset input
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/80 text-black bg-opacity-50 z-50 p-5">
      {/* max-h and overflow for modal */}
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-4xl p-4 flex flex-col h-[70vh] sm:h-[80vh]">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 shrink-0">
          <h2 className="text-xl font-semibold">Choose Image</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black">
            ✖
          </button>
        </div>

        {/* Options */}
        <div className="flex flex-col gap-4 flex-1 overflow-hidden">
          <div className="flex w-full justify-between bg-gray-200 gap-2 mb-4">
            <button
              onClick={() => {
                setDefaultImg(true);
                setUpload(false);
              }}
              className={`p-2 sm:p-3 flex-1 ${
                defaultImg ? "font-semibold bg-gray-300" : ""
              } `}
            >
              Default Images
            </button>
            <button
              onClick={() => {
                setUpload(true);
                setDefaultImg(false);
              }}
              className={`p-2 sm:p-3 flex-1 ${
                upload ? "font-semibold bg-gray-300" : ""
              } `}
            >
              Upload
            </button>
          </div>

          {/* Default Images */}
          {defaultImg && (
            <div className="flex-1 flex flex-col">
              <div className="overflow-y-auto pr-2 h-[70vh] sm:h-[80vh] pb-40">
                {/* Responsive grid */}
                <div className="columns-2 sm:columns-3 md:columns-4 gap-2">
                  {dummyImages.map((img, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        onSelectImage(img);
                        onClose();
                      }}
                      className="mb-2 break-inside-avoid cursor-pointer hover:opacity-80"
                    >
                      <Image
                        src={img}
                        alt="dummy"
                        width={400}
                        height={400}
                        loading="eager"
                        className="w-full h-auto rounded-lg object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Upload option */}
          {upload && (
            <div className="flex-1 flex flex-col items-center justify-center border rounded-lg p-2 shrink-0">
              <h3 className="text-sm font-medium mb-2">
                Upload image less than 500 kb (Recommended)
              </h3>
              <label className="cursor-pointer text-blue-600 underline">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleUpload}
                />
                Upload Image
              </label>
              {uploadedImage && (
                <Image
                  src={uploadedImage}
                  alt="uploaded"
                  width={80}
                  height={80}
                  className="mt-2 rounded-lg"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
