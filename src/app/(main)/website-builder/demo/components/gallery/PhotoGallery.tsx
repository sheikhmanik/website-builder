"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Plus, RotateCw, SquarePen, Trash, Upload } from "lucide-react";
import EditModal from "../ui/EditModal";
import ImageBoard from "../ui/ImageBoard";
import { usePageContent } from "../store/PageContent";
import LargeImageModal from "../ui/LargeImageModal";
import { isEqual } from "lodash";

const fallbackData = {
  layout: 1,
  header: "Delicious Highlights",
  subHeader:
    "Behold our mouth-watering collection of culinary masterpieces. Each image captures the essence of our outstanding cuisine.",
  photos: [
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery-2.avif
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp", // gallery-3.webp
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8c69267f05324821974185c64bf920c2.jpg", // gallery-4.jpg
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/39c39e3273fb4d278664aa6fe351678e.webp", // gallery-5.webp
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/acc1d8c2f2184df4ba787fbfdc6a93c5.jpg", // gallery-6.jpg
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery-2.avif (again)
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cc175d0f92ff4315affd9018c70ca904.webp", // gallery-8.webp
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/e79baf8747cb42a3b43c0828e08d5b65.jpg", // gallery-9.jpg
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg", // gallery-10.jpg
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/39c39e3273fb4d278664aa6fe351678e.webp", // gallery-5.webp (again)
  ],
}

export default function PhotoGallery() {

  const { homepageDataFetched, updateSection, current } = usePageContent();

  const GalleryPage = current?.find((section: any) => section.sectionName === "gallery");
  const GalleryPhotos = GalleryPage?.data?.gallerySection;

  const [layout, setLayout] = useState<number>(1);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 3) + 1);
  }

  const [header, setHeader] = useState("Delicious Highlights");
  const [subHeader, setSubHeader] = useState(
    "Behold our mouth-watering collection of culinary masterpieces. Each image captures the essence of our outstanding cuisine."
  );

  const [photos, setPhotos] = useState<string[]>([
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery-2.avif
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cb255eceb6ec44a6a1bbc536d9a0b2c9.webp", // gallery-3.webp
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/8c69267f05324821974185c64bf920c2.jpg", // gallery-4.jpg
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/39c39e3273fb4d278664aa6fe351678e.webp", // gallery-5.webp
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/acc1d8c2f2184df4ba787fbfdc6a93c5.jpg", // gallery-6.jpg
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/3f306d3f08124bb3b04174253c9f1051.avif", // gallery-2.avif (again)
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/cc175d0f92ff4315affd9018c70ca904.webp", // gallery-8.webp
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/e79baf8747cb42a3b43c0828e08d5b65.jpg", // gallery-9.jpg
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/6cd45e20265b43f7aca473fdaf655ff1.jpg", // gallery-10.jpg
    "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/39c39e3273fb4d278664aa6fe351678e.webp", // gallery-5.webp (again)
  ]);

  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImg, setSelectedImg] = useState<number | null>(null);

  const [isLargeImageOpen, setIsLargeImageOpen] = useState(false);
  const [largeImageIndex, setLargeImageIndex] = useState(0);

  function openLargeImage(index: number) {
    setLargeImageIndex(index);
    setIsLargeImageOpen(true);
  }

  function imageClicked(comp: number) {
    setIsImageModalOpen(true);
    setSelectedImg(comp);
  }

  const [editingField, setEditingField] = useState<
    "header" | "subHeader" | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleEditClick(field: "header" | "subHeader") {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (editingField === "header") {
      setHeader(newValue);
    } else if (editingField === "subHeader") {
      setSubHeader(newValue);
    }
  }

  // handle image update by index
  function handleImageChange(
    e: React.ChangeEvent<HTMLInputElement>,
    idx: number
  ) {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos((prev) =>
          prev.map((photo, i) =>
            i === idx ? (reader.result as string) : photo
          )
        );
      };
      reader.readAsDataURL(file);
    }
  }

  function handleDeletePhoto(index: number) {
    if (photos.length > 1) {
      const updatedPhotos = photos.filter((p, idx) => idx !== index);
      setPhotos(updatedPhotos);
    }
  }

  function handleAddImage() {
    setSelectedImg(null);
    setIsImageModalOpen(true);
  }

  const isUpdatingRef = useRef(false);

  // ✅ Sync from DB → local state
  useEffect(() => {
    if (!homepageDataFetched || !GalleryPhotos) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = { ...fallbackData, ...GalleryPhotos };

    setLayout(data.layout);
    setHeader(data.header);
    setSubHeader(data.subHeader);
    setPhotos(data.photos);
  }, [GalleryPhotos, homepageDataFetched]);

  // ✅ Sync from local state → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      header,
      subHeader,
      photos,
    };

    if (!isEqual(GalleryPhotos, newData)) {
      isUpdatingRef.current = true;
      updateSection("gallery", "gallerySection", newData);
    }
  }, [layout, header, subHeader, photos, homepageDataFetched]);

  return (
    <div className="container mx-auto px-4 pb-8 max-w-[1280px]">
      <div className="relative container mx-auto">
        <div className="absolute top-15 right-0 flex bg-fuviiblue rounded z-30">
          {[
            {
              icon: <RotateCw size={15} />,
              tooltip: "Regenerate new design",
              onClick: regenerate,
            },
          ].map(({ icon, tooltip, onClick }, idx) => (
            <button
              key={idx}
              onClick={onClick}
              className="relative text-white text-[.8rem] sm:text-[.9rem] px-2 py-2 shadow-lg hover:bg-blue-700 transition cursor-pointer group flex items-center justify-center"
            >
              {icon}
              <span className="absolute -top-7 right-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                {tooltip}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="pt-20">
        <div className="flex items-center justify-center ">
          <div className="text-center mb-8 pt-15 max-w-2xl">
            <div className="relative group">
              <h1
                className="text-2xl sm:text-4xl font-semibold border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                onClick={() => handleEditClick("header")}
                dangerouslySetInnerHTML={{ __html: header }}
              />
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("header")}
              />
            </div>
            <div className="relative group">
              <h2
                className="text-lg sm:text-xl mt-2 border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
                onClick={() => handleEditClick("subHeader")}
                dangerouslySetInnerHTML={{ __html: subHeader }}
              />
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("subHeader")}
              />
            </div>
          </div>
        </div>

        {layout === 1 && (
          <>
            {photos.length > 0 && (
              <div className="max-w-5xl mx-auto">
                {/* Big Featured Image */}
                <div
                  className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-xl group"
                  onClick={() => openLargeImage(0)}
                >
                  <Image
                    fill
                    src={photos[0]}
                    alt="Featured Photo"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />

                  {/* Upload Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div
                      className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        imageClicked(0);
                      }}
                    >
                      <Upload size={28} className="text-white" />
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white p-4 text-lg">
                    Featured Photo
                  </div>
                </div>

                {/* Thumbnails Grid */}
                {photos.length > 1 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                    {photos.slice(1).map((p, idx) => (
                      <div
                        key={idx + 1}
                        className="relative w-full h-40 rounded-xl overflow-hidden shadow-md group"
                        onClick={() => openLargeImage(idx+1)}
                      >
                        <Image
                          fill
                          src={p}
                          alt={`Photo ${idx + 2}`}
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300  gap-1 bg-black/40">
                          <div
                            className="bg-orange-500 p-2 rounded-full cursor-pointer shadow-md"
                            onClick={(e) => {
                              e.stopPropagation();
                              imageClicked(idx + 1);
                            }}
                          >
                            <Upload size={22} className="text-white" />
                          </div>
                          <div
                            className="bg-orange-500 text-white p-2 rounded-full cursor-pointer shadow-md"
                            onClick={(e) => {
                              e.stopPropagation();
                              photos.length > 2 && handleDeletePhoto(idx + 1);
                            }}
                          >
                            <Trash size={22} className="text-white" />
                          </div>
                        </div>
                      </div>
                    ))}
                    <div
                      className="bg-[var(--card)] text-[var(--card-text)] rounded-lg flex items-center justify-center gap-1 cursor-pointer transition duration-300 w-full h-40"
                      onClick={() => handleAddImage()}
                    >
                      <Plus /> Add photo
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {layout === 2 && (
          <div className="flex overflow-x-auto space-x-4 snap-x snap-mandatory pb-4">
            {photos.map((p, idx) => (
              <div
                key={idx}
                className="relative flex-shrink-0 w-72 h-96 rounded-xl overflow-hidden shadow-lg snap-center group"
                onClick={() => openLargeImage(idx)}
              >
                <Image
                  fill
                  src={p}
                  alt={`Gallery Photo ${idx + 1}`}
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />

                {/* Upload Button on Hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 gap-1">
                  <div
                    className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                    onClick={(e) => {
                      e.stopPropagation();
                      imageClicked(idx);
                    }}
                  >
                    <Upload size={28} className="text-white" />
                  </div>
                  <div
                    className="bg-orange-500 text-white p-3 rounded-full cursor-pointer shadow-md"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePhoto(idx);
                    }}
                  >
                    <Trash size={28} className="text-white" />
                  </div>
                </div>
              </div>
            ))}
            <div
              className="bg-[var(--card)] text-[var(--card-text)] rounded-xl flex items-center justify-center gap-1 cursor-pointer transition duration-300"
              onClick={() => handleAddImage()}
            >
              <div className="w-72 h-96 flex items-center justify-center gap-1">
                <Plus /> Add photo
              </div>
            </div>
          </div>
        )}

        {layout === 3 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {photos.map((p, idx) => (
              <div
                key={idx}
                className="relative w-full h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden shadow-md group"
                onClick={() => openLargeImage(idx)}
              >
                <Image
                  fill
                  src={p}
                  alt={`Gallery Photo ${idx + 1}`}
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 gap-1">
                  <div
                    className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                    onClick={(e) => {
                      e.stopPropagation();
                      imageClicked(idx);
                    }}
                  >
                    <Upload size={28} className="text-white" />
                  </div>
                  <div
                    className="bg-orange-500 text-white p-3 rounded-full cursor-pointer shadow-md"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePhoto(idx);
                    }}
                  >
                    <Trash size={28} className="text-white" />
                  </div>
                </div>
              </div>
            ))}
            <div
              className="bg-[var(--card)] text-[var(--card-text)] rounded-lg flex items-center justify-center gap-1 cursor-pointer transition duration-300 h-48 sm:h-56 md:h-64"
              onClick={() => handleAddImage()}
            >
              <Plus /> Add photo
            </div>
          </div>
        )}
      </div>

      <EditModal
        isOpen={isModalOpen}
        value={editingField === "header" ? header : subHeader}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(img) => {
          if (selectedImg !== null) {
            setPhotos((prev) =>
              prev.map((photo, i) => (i === selectedImg ? img : photo))
            );
          } else {
            setPhotos([...photos, img]);
          }
          setIsImageModalOpen(false);
        }}
      />

      <LargeImageModal
        isOpen={isLargeImageOpen}
        images={photos}
        currentIndex={largeImageIndex}
        onClose={() => setIsLargeImageOpen(false)}
        setCurrentIndex={setLargeImageIndex}
      />

    </div>
  );
}
