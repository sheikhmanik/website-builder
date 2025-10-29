"use client";
import { useRef, useState } from "react";

export default function ImageColorPicker() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedRGB, setSelectedRGB] = useState<string | null>(null);
  const [imageURL, setImageURL] = useState<string | null>(null);

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImageURL(url);
  };

  // Draw image to canvas when loaded
  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize large images for display
    const maxWidth = 500;
    const scale = Math.min(maxWidth / img.width, 1);
    const width = img.width * scale;
    const height = img.height * scale;

    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(img, 0, 0, width, height);
  };

  // Get color when clicking on canvas
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const pixel = ctx.getImageData(x, y, 1, 1).data;
    const hex = `#${[pixel[0], pixel[1], pixel[2]]
      .map((x) => x.toString(16).padStart(2, "0"))
      .join("")}`;
    const rgb = `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`;

    setSelectedColor(hex);
    setSelectedRGB(rgb);
  };

  return (
    <div className="flex flex-col items-center gap-6 py-10">
      <h1 className="text-2xl font-semibold">🎨 Image Color Picker</h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200"
      />

      {imageURL && (
        <div className="flex flex-col items-center gap-3">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            className="border rounded-lg cursor-crosshair shadow-md"
          />
          <img
            src={imageURL}
            alt="uploaded"
            onLoad={handleImageLoad}
            className="hidden"
          />
          <p className="text-gray-500 text-sm">
            Click anywhere on the image to pick a color
          </p>
        </div>
      )}

      {selectedColor && (
        <div className="flex flex-col items-center gap-2">
          <div
            className="w-24 h-24 rounded-md border shadow-inner"
            style={{ backgroundColor: selectedColor }}
          ></div>
          <div className="text-center">
            <p className="font-medium">{selectedColor}</p>
            <p className="text-gray-600 text-sm">{selectedRGB}</p>
          </div>
        </div>
      )}
    </div>
  );
}