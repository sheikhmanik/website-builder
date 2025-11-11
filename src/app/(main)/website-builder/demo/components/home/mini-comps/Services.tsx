import { useEffect, useRef, useState } from "react";
import EditModal from "../../ui/EditModal";
import {
  ArrowDown,
  ArrowUp,
  Plus,
  RotateCw,
  SquarePen,
  Trash,
  Upload,
  WandSparkles,
} from "lucide-react";
import Image from "next/image";
import { useTheme } from "../../store/ThemeContext";
import { SectionProps } from "../Homepage";
import ImageBoard from "../../ui/ImageBoard";
import CustomButton from "../../ui/CustomButton";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import { useFont, availableFonts } from "../../store/FontContext";
import AddDashedButton from "../../ui/AddDashedButton";
import { isEqual } from "lodash";

interface Component {
  header: string;
  subHeader: string;
  src: string;
}

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
  buttonStyle: "filled" | "bordered";
};

const fallbackData = {
  layout: 1,
  header: "Our Services",
  component1: {
    header: "Fine Dining Experience",
    subHeader:
      "Enjoy a premium fine dining service where every meal is served with elegance and care. From carefully curated menus to personalized recommendations, we ensure a dining experience beyond expectations.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/74559184854d4a19b45ff6a681ede1a5.jpg",
  },
  component2: {
    header: "Event & Catering Services",
    subHeader:
      "Host your special occasions with us or let us bring the flavors to you with our professional catering services. From birthdays to corporate events, we tailor everything to suit your needs.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9b8ed3f82bd94d9d870352fa26907506.jpg",
  },
  component3: {
    header: "Dedicated Customer Care",
    subHeader:
      "Our service goes beyond the table. With a friendly and attentive team, we prioritize your comfort and satisfaction, ensuring every visit leaves you delighted.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/1eb0d2d36f324a819c298f2123b3f789.jpg",
  },
  buttons: [],
};

export default function Services({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {
  
  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const Services = Homepage?.data?.services;

  const [layout, setLayout] = useState<number>(1);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 2) + 1);
  }

  const [header, setHeader] = useState("Our Services");

  const [component1, setComponent1] = useState<Component>({
    header: "Fine Dining Experience",
    subHeader:
      "Enjoy a premium fine dining service where every meal is served with elegance and care. From carefully curated menus to personalized recommendations, we ensure a dining experience beyond expectations.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/74559184854d4a19b45ff6a681ede1a5.jpg",
  });

  const [component2, setComponent2] = useState<Component>({
    header: "Event & Catering Services",
    subHeader:
      "Host your special occasions with us or let us bring the flavors to you with our professional catering services. From birthdays to corporate events, we tailor everything to suit your needs.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/9b8ed3f82bd94d9d870352fa26907506.jpg",
  });

  const [component3, setComponent3] = useState<Component>({
    header: "Dedicated Customer Care",
    subHeader:
      "Our service goes beyond the table. With a friendly and attentive team, we prioritize your comfort and satisfaction, ensuring every visit leaves you delighted.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/1eb0d2d36f324a819c298f2123b3f789.jpg",
  });

  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedComp, setSelectedComp] = useState<number | null>(null);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

  function handleAddButton() {
    const id = Date.now();
    setEditingButtonId(id);
    setIsButtonModification(true);
    const newButton: CustomButton = {
      id,
      text: "New Button",
      bgColor: "#3B82F6", // default blue background
      textColor: "#000000", // default white text
      url: "#",
      buttonStyle: "filled",
    };
    setButtons((prevButtons) => [...prevButtons, newButton]);
  }

  function handleDeleteButton(id: number | null) {
    if (id === null) return;
    setButtons((prevButtons) => prevButtons.filter((btn) => btn.id !== id));
    setIsButtonModification(false);
    setEditingButtonId(null);
  }

  function imageClicked(compNumber: number) {
    setSelectedComp(compNumber);
    setIsImageModalOpen(true);
  }

  type EditingField =
    | "header"
    | "c1header"
    | "c2header"
    | "c3header"
    | "c1subHeader"
    | "c2subHeader"
    | "c3subHeader"
  ;

  const [editingField, setEditingField] = useState<EditingField | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleEditClick(field: EditingField) {
    setEditingField(field);
    setIsModalOpen(true);
  }

  function handleSave(newValue: string) {
    if (!editingField) return;

    switch (editingField) {
      case "header":
        setHeader(newValue);
        break;
      case "c1header":
        setComponent1((prev) => ({ ...prev, header: newValue }));
        break;
      case "c2header":
        setComponent2((prev) => ({ ...prev, header: newValue }));
        break;
      case "c3header":
        setComponent3((prev) => ({ ...prev, header: newValue }));
        break;
      case "c1subHeader":
        setComponent1((prev) => ({ ...prev, subHeader: newValue }));
        break;
      case "c2subHeader":
        setComponent2((prev) => ({ ...prev, subHeader: newValue }));
        break;
      case "c3subHeader":
        setComponent3((prev) => ({ ...prev, subHeader: newValue }));
        break;
    }

    setIsModalOpen(false);
  }

  // useEffect(() => {
  //   if (!homepageDataFetched || !Services) return;
  
  //   const data = { ...fallbackData, ...Services };
  
  //   setLayout(data.layout);
  //   setHeader(data.header);
  //   setComponent1(data.component1);
  //   setComponent2(data.component2);
  //   setComponent3(data.component3);
  //   setButtons(data.buttons ?? []);
  // }, [Services]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "services", {
  //     layout,
  //     header,
  //     component1,
  //     component2,
  //     component3,
  //     buttons,
  //   });
  // }, [layout, header, component1, component2, component3, buttons]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync DB → Local state
  useEffect(() => {
    if (!homepageDataFetched || !Services) return;

    // Skip one cycle if we just did a local → DB sync
    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = { ...fallbackData, ...Services };

    setLayout(data.layout);
    setHeader(data.header);
    setComponent1(data.component1);
    setComponent2(data.component2);
    setComponent3(data.component3);
    setButtons(data.buttons ?? []);
  }, [Services, homepageDataFetched]);

  // ✅ Sync Local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      header,
      component1,
      component2,
      component3,
      buttons,
    };

    if (!isEqual(Services, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "services", newData);
    }
  }, [layout, header, component1, component2, component3, buttons, homepageDataFetched]);


  return (
    <div className="relative container mx-auto pt-15 px-5">
      
      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Services</p>
          <div className="flex rounded z-30">
            {[
              {
                icon: <RotateCw size={15} />,
                tooltip: "Regenerate new design",
                onClick: regenerate,
              },
              {
                icon: <Plus size={15} />,
                tooltip: "Add a new Section / Page",
                onClick: () => openModalButton("services"),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
                onClick: () => console.log("This button is for Ai"),
              },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("services", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("services", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("services"),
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
      </div>

      <div className="mt-15 flex items-center justify-center">
        <div className="relative group">
          <p
            className="text-3xl sm:text-4xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
            style={{ color: theme["--text"] }}
            onClick={() => handleEditClick("header")}
            dangerouslySetInnerHTML={{ __html: header }}
          />
          <SquarePen
            size={24}
            className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
            onClick={() => handleEditClick("header")}
          />
        </div>
      </div>

      {layout === 1 && (
        <div className={`${availableFonts[secondary].className} grid md:grid-cols-3 gap-8 mt-10`}>
          {[component1, component2, component3].map((comp, idx) => (
            <div
              key={idx}
              className="bg-[var(--card)] rounded-2xl shadow-lg overflow-hidden transition hover:scale-105"
              style={{
                backgroundColor: theme["--card"],
                color: theme["--card-text"],
              }}
            >
              <div className="relative w-full min-h-[250px] md:min-h-[400px] group">
                <Image
                  src={comp.src}
                  alt={comp.header}
                  fill
                  loading="lazy"
                  className="object-cover rounded-xl"
                />
                <div
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer rounded-xl"
                  onClick={() => imageClicked(idx + 1)}
                >
                  <div className="bg-orange-500 p-3 rounded-full shadow-lg">
                    <Upload size={28} className="text-white" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                {/* Header */}
                <div className="relative group inline-block">
                  <h3
                    className="text-xl font-semibold mb-3 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                    onClick={() =>
                      handleEditClick(`c${idx + 1}header` as EditingField)
                    }
                    dangerouslySetInnerHTML={{ __html: comp.header }}
                  />
                  <SquarePen
                    size={20}
                    className="absolute -top-5 left-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer transition"
                    onClick={() =>
                      handleEditClick(`c${idx + 1}header` as EditingField)
                    }
                  />
                </div>

                {/* Subheader */}
                <div className="relative group inline-block mt-2">
                  <p
                    className="text-sm text-[var(--text-muted)] leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                    onClick={() =>
                      handleEditClick(`c${idx + 1}subHeader` as EditingField)
                    }
                    dangerouslySetInnerHTML={{ __html: comp.subHeader }}
                  />
                  <SquarePen
                    size={20}
                    className="absolute -top-5 left-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer transition"
                    onClick={() =>
                      handleEditClick(`c${idx + 1}subHeader` as EditingField)
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {layout === 2 && (
        <div className={`${availableFonts[secondary].className} relative mt-10 space-y-12`}>
          {[component1, component2, component3].map((comp, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row ${
                idx % 2 === 1 ? "md:flex-row-reverse" : ""
              } items-center gap-8`}
            >
              {/* Image Section */}
              <div className="relative w-full md:w-1/2 min-h-[250px] md:min-h-[400px] group">
                <Image
                  src={comp.src}
                  alt={comp.header}
                  fill
                  loading="lazy"
                  className="object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer rounded-xl">
                  <div
                    className="bg-orange-500 p-3 rounded-full shadow-lg"
                    onClick={() =>
                      document.getElementById(`c${idx + 1}ImgServices`)?.click()
                    }
                  >
                    <Upload size={28} className="text-white" />
                  </div>
                </div>
              </div>
              <input
                id={`c${idx + 1}ImgServices`}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      if (idx === 0)
                        setComponent1((prev) =>
                          prev
                            ? { ...prev, src: reader.result as string }
                            : prev
                        );
                      if (idx === 1)
                        setComponent2((prev) =>
                          prev
                            ? { ...prev, src: reader.result as string }
                            : prev
                        );
                      if (idx === 2)
                        setComponent3((prev) =>
                          prev
                            ? { ...prev, src: reader.result as string }
                            : prev
                        );
                      e.target.value = "";
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />

              {/* Text Section */}
              <div className="flex-1 space-y-2">
                <div className="relative group">
                  <h3
                    className="text-2xl font-bold mb-3 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] inline-block"
                    onClick={() =>
                      handleEditClick(`c${idx + 1}header` as EditingField)
                    }
                    dangerouslySetInnerHTML={{ __html: comp.header }}
                  />
                  <SquarePen
                    size={20}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() =>
                      handleEditClick(`c${idx + 1}header` as EditingField)
                    }
                  />
                </div>
                <div className="relative group">
                  <p
                    className="text-base text-[var(--text-muted)] border border-transparent group-hover:border-dashed group-hover:border-[var(--footer-text)]"
                    onClick={() =>
                      handleEditClick(`c${idx + 1}subHeader` as EditingField)
                    }
                    dangerouslySetInnerHTML={{ __html: comp.subHeader }}
                  />
                  <SquarePen
                    size={20}
                    className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                    onClick={() =>
                      handleEditClick(`c${idx + 1}subHeader` as EditingField)
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
        {buttons.map((button) => (
          <div key={button.id} className={`${availableFonts[secondary].className} relative`}>
            <a
              style={{
                backgroundColor: button.buttonStyle === "filled" ? button.bgColor : "transparent",
                color: button.textColor,
                border: button.buttonStyle === "bordered" ? `2px solid ${button.textColor}` : "none",
              }}
              className="px-4 py-2 rounded-md font-medium shadow hover:opacity-90 transition cursor-pointer"
              onClick={() => {
                setIsButtonModification(true);
                setEditingButtonId(button.id);
              }}
            >
              {button.text}
            </a>
          </div>
        ))}
      </div>
      <button
        className={`${buttons.length > 0 && "mt-5"}`}
        onClick={() => handleAddButton()}
      >
        <AddDashedButton/>
      </button>

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={
          editingField === "header"
            ? header
            : editingField === "c1header"
            ? component1.header
            : editingField === "c2header"
            ? component2.header
            : editingField === "c3header"
            ? component3.header
            : editingField === "c1subHeader"
            ? component1.subHeader
            : editingField === "c2subHeader"
            ? component2.subHeader
            : editingField === "c3subHeader"
            ? component3.subHeader
            : ""
        }
      />

      <ImageBoard
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onSelectImage={(url) => {
          if (selectedComp === 1)
            setComponent1((prev) => (prev ? { ...prev, src: url } : prev));
          if (selectedComp === 2)
            setComponent2((prev) => (prev ? { ...prev, src: url } : prev));
          if (selectedComp === 3)
            setComponent3((prev) => (prev ? { ...prev, src: url } : prev));
        }}
      />

      <EditButtonModal
        isOpen={isButtonModification}
        buttons={buttons}
        editingButtonId={editingButtonId}
        setButtons={setButtons}
        setIsOpen={setIsButtonModification}
        handleDeleteButton={handleDeleteButton}
      />
    </div>
  );
}
