import axios from "axios";
import { useEffect, useRef, useState } from "react";
import EditModal from "../../ui/EditModal";
import {
  ArrowDown,
  ArrowUp,
  FilePlus2,
  Plus,
  RotateCw,
  Save,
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
import EditWithAIModal from "../../ui/EditWithAIModal";
import { useFont, availableFonts } from "../../store/FontContext";
import AddDashedButton from "../../ui/AddDashedButton";
import { useWebsiteHistory } from "../../store/websiteHistory";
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
  header: "Why us?",
  component1: {
    header: "Savor Our Signature Dishes",
    subHeader:
      "Experience a gastronomic journey like never before with our delectable signature dishes that are crafted with meticulous care and finest ingredients. From classic favorites to innovative creations, our restaurant offers a diverse menu to tantalize your taste buds.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/16848d539b724b2bb71100f0523eeb04.jpg",
  },
  component2: {
    header: "Unwind in a Stylish Ambiance",
    subHeader:
      "Relish your dining experience in a stylish and welcoming ambiance that exudes charm and elegance. Whether you are dining alone, with friends, or hosting a special event, our restaurant provides the perfect setting to create lasting memories.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg",
  },
  component3: {
    header: "Exceptional Service with a Smile",
    subHeader:
      "Our dedicated team of professionals is committed to providing exceptional service with a warm smile. We prioritize customer satisfaction and aim to cater to your needs with efficiency and hospitality, making your visit truly memorable.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/5eef88dc893a46ef85756f96e9a79c72.jpg",
  },
  buttons: [],
};

export default function Highlights({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const Highlights = Homepage?.data?.highlights;

  const [layout, setLayout] = useState<number>(1);

  function regenerate() {
    setLayout((prevLayout) => (prevLayout % 2) + 1);
  }

  const [image, setImage] = useState("");
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedComp, setSelectedComp] = useState<number | null>(null);
  const [subId, setSubId] = useState(-1);
  const [showEditWithAI, setShowEditWithAI] = useState(false);
  const [loading, setLoading] = useState(false);

  function imageClicked(compNumber: number) {
    setSelectedComp(compNumber);
    setIsImageModalOpen(true);
  }

  useEffect(() => {
    if (subId >= 0) {
      setShowEditWithAI(true);
    }
  }, [subId]);

  const [header, setHeader] = useState("Why us?");

  const [component1, setComponent1] = useState<Component>({
    header: "Savor Our Signature Dishes",
    subHeader:
      "Experience a gastronomic journey like never before with our delectable signature dishes that are crafted with meticulous care and finest ingredients. From classic favorites to innovative creations, our restaurant offers a diverse menu to tantalize your taste buds.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/16848d539b724b2bb71100f0523eeb04.jpg",
  });

  const [component2, setComponent2] = useState<Component>({
    header: "Unwind in a Stylish Ambiance",
    subHeader:
      "Relish your dining experience in a stylish and welcoming ambiance that exudes charm and elegance. Whether you are dining alone, with friends, or hosting a special event, our restaurant provides the perfect setting to create lasting memories.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/a3e2526c6ba74447a50a7bbb59f99d26.jpg",
  });

  const [component3, setComponent3] = useState<Component>({
    header: "Exceptional Service with a Smile",
    subHeader:
      "Our dedicated team of professionals is committed to providing exceptional service with a warm smile. We prioritize customer satisfaction and aim to cater to your needs with efficiency and hospitality, making your visit truly memorable.",
    src: "https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/5eef88dc893a46ef85756f96e9a79c72.jpg",
  });

  type EditingField =
    | "header"
    | "c1header"
    | "c2header"
    | "c3header"
    | "c1subHeader"
    | "c2subHeader"
    | "c3subHeader";

  const [editingField, setEditingField] = useState<EditingField | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const handleGenerate = async (newValue: string) => {
    setShowEditWithAI(false);
    setLoading(true);
    const placeinfo = await axios.post(
      "https://api.fuvii.com/website/placesinfo/get",
      {}
    );

    const newdata = await axios.post(
      "https://aiagent.fuvii.com/regenerate-section",
      {
        section: "why_us",
        user_input: newValue,
        sub_index: subId,
        input_data: placeinfo.data,
      }
    );

    if (
      newdata.data &&
      newdata.data?.additional_info &&
      newdata.data?.additional_info?.why_us
    ) {
      if (newdata.data.additional_info.why_us?.[0]?.title) {
        setComponent1({
          ...component1,
          header: newdata.data.additional_info.why_us?.[0]?.title,
          subHeader: newdata.data.additional_info.why_us?.[0]?.description,
        });
      }
      if (newdata.data.additional_info.why_us?.[1]?.title) {
        setComponent2({
          ...component2,
          header: newdata.data.additional_info.why_us?.[1]?.title,
          subHeader: newdata.data.additional_info.why_us?.[1]?.description,
        });
      }
      if (newdata.data.additional_info.why_us?.[2]?.title) {
        setComponent3({
          ...component3,
          header: newdata.data.additional_info.why_us?.[2]?.title,
          subHeader: newdata.data.additional_info.why_us?.[2]?.description,
        });
      }

      // // Update new data
      // await axios.post("https://api.fuvii.com/website/placesinfo/update", {
      //   content: newdata,
      // });
    }
    setSubId(-1);
    setLoading(false);
  };

  // useEffect(() => {
  //   if (!homepageDataFetched || !Highlights) return;
  
  //   const data = { ...fallbackData, ...Highlights };
  
  //   setLayout(data.layout);
  //   setHeader(data.header);
  //   setComponent1(data.component1);
  //   setComponent2(data.component2);
  //   setComponent3(data.component3);
  //   setButtons(data.buttons ?? []);
  // }, [Highlights]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "highlights", {
  //     layout,
  //     header,
  //     component1,
  //     component2,
  //     component3,
  //     buttons,
  //   });
  // }, [
  //   layout,
  //   header,
  //   component1,
  //   component2,
  //   component3,
  //   buttons,
  // ]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync DB → Local state
  useEffect(() => {
    if (!homepageDataFetched || !Highlights) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = { ...fallbackData, ...Highlights };

    setLayout(data.layout);
    setHeader(data.header);
    setComponent1(data.component1);
    setComponent2(data.component2);
    setComponent3(data.component3);
    setButtons(data.buttons ?? []);
  }, [Highlights, homepageDataFetched]);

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

    if (!isEqual(Highlights, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "highlights", newData);
    }
  }, [
    layout,
    header,
    component1,
    component2,
    component3,
    buttons,
    homepageDataFetched,
  ]);


  return (
    <div
      className="relative container mx-auto px-5 pt-15"
      style={{ color: theme["--text"] }}
    >
      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage Highlights</p>
          <div className="flex bg-fuviiblue z-30">
            {[
              {
                icon: <RotateCw size={15} />,
                tooltip: "Regenerate new design",
                onClick: regenerate,
              },
              {
                icon: <Plus size={15} />,
                tooltip: "Add a new Section / Page",
                onClick: () => openModalButton("highlights"),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
                onClick: () => setShowEditWithAI(true),
              },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("highlights", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("highlights", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("highlights"),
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

      <div className="pt-15">
        <div className="flex items-center justify-center">
          <div className="relative group">
            <p
              className="text-3xl sm:text-4xl mb-2 md:mb-4 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] p-1 text-center lg:text-start"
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

        {/* Component 1 */}
        <div
          className={`bg-[var(--card)] mt-10 flex flex-col ${
            layout === 2 ? "md:flex-row-reverse" : "md:flex-row "
          } w-full rounded-2xl shadow-lg overflow-hidden relative`}
          style={{
            backgroundColor: theme["--card"],
            color: theme["--card-text"],
          }}
        >
          <div className="relative w-full md:w-1/2 min-h-[250px] md:min-h-[400px] group">
            <Image
              src={component1.src}
              alt={component1.header}
              fill
              className="object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer rounded-xl">
              <div
                className="bg-orange-500 p-3 rounded-full shadow-lg"
                onClick={() => imageClicked(1)}
              >
                <Upload size={28} className="text-white" />
              </div>
            </div>
          </div>

          <div
            className={`bg-orange-500 text-white p-2 rounded-md relative sm:absolute ${
              layout == 2 ? "left-0 sm:left-5" : "right-0 sm:right-5"
            } top-0 flex flex-row items-center gap-2 w-fit mx-auto mt-2 sm:mt-0`}
            onClick={() => {
              setSubId(0);
              //setShowEditWithAI(true);
            }}
          >
            <WandSparkles size={15} />
            <p>Regenerate with AI</p>
          </div>

          <div className="w-full md:w-1/2 flex flex-col gap-4 p-6 md:p-10 text-center md:text-left justify-center">
            <div className="relative group">
              <p
                className="text-3xl sm:text-4xl font-semibold tracking-tight leading-snug border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] px-1 transition-colors"
                onClick={() => handleEditClick("c1header")}
                dangerouslySetInnerHTML={{ __html: component1.header }}
              />
              <SquarePen
                size={22}
                className="absolute -top-6 right-1 text-orange-500 opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("c1header")}
              />
            </div>

            {/* Subheader */}
            <div className="relative group">
              <p
                className={`${availableFonts[secondary].className} text-lg sm:text-xl text-[var(--text-muted)] leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] px-1 transition-colors`}
                onClick={() => handleEditClick("c1subHeader")}
                dangerouslySetInnerHTML={{ __html: component1.subHeader }}
              />
              <SquarePen
                size={20}
                className="absolute -top-6 right-1 text-orange-500 opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("c1subHeader")}
              />
            </div>
          </div>
        </div>

        {/* Component 2 */}
        <div
          className={`bg-[var(--card)] mt-10 flex flex-col ${
            layout === 2 ? "md:flex-row-reverse" : "md:flex-row "
          } w-full rounded-2xl shadow-lg overflow-hidden relative`}
          style={{
            backgroundColor: theme["--card"],
            color: theme["--card-text"],
          }}
        >
          <div
            className={`bg-orange-500 text-white p-2 rounded-md relative sm:absolute ${
              layout == 2 ? "right-0 sm:right-5" : "left-0 sm:left-5"
            } top-0 flex flex-row items-center gap-2 w-fit mx-auto mt-2 sm:mt-0`}
            onClick={() => {
              setSubId(1);
              //setShowEditWithAI(true);
            }}
          >
            <WandSparkles size={15} />
            <p>Regenerate with AI</p>
          </div>
          <div className="w-full md:w-1/2 flex flex-col gap-4 p-6 md:p-10 text-center md:text-left justify-center">
            <div className="relative group">
              <p
                className="text-3xl sm:text-4xl font-semibold tracking-tight leading-snug border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] px-1 transition-colors"
                onClick={() => handleEditClick("c2header")}
                dangerouslySetInnerHTML={{ __html: component2.header }}
              />
              <SquarePen
                size={22}
                className="absolute -top-6 right-1 text-orange-500 opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("c2header")}
              />
            </div>

            <div className={`${availableFonts[secondary].className} relative group`}>
              <p
                className="text-lg sm:text-xl text-[var(--text-muted)] leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] px-1 transition-colors"
                onClick={() => handleEditClick("c2subHeader")}
                dangerouslySetInnerHTML={{ __html: component2.subHeader }}
              />
              <SquarePen
                size={20}
                className="absolute -top-6 right-1 text-orange-500 opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("c2subHeader")}
              />
            </div>
          </div>
          <div className="relative w-full md:w-1/2 min-h-[250px] md:min-h-[400px] group">
            <Image
              src={component2.src}
              alt={component2.header}
              fill
              className="object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer rounded-xl">
              <div
                className="bg-orange-500 p-3 rounded-full shadow-lg"
                onClick={() => imageClicked(2)}
              >
                <Upload size={28} className="text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Component 3 */}
        <div
          className={`bg-[var(--card)] mt-10 flex flex-col ${
            layout === 2 ? "md:flex-row-reverse" : "md:flex-row "
          } w-full rounded-2xl shadow-lg overflow-hidden relative`}
          style={{
            backgroundColor: theme["--card"],
            color: theme["--card-text"],
          }}
        >
          <div className="relative w-full md:w-1/2 min-h-[250px] md:min-h-[400px] group">
            <Image
              src={component3.src}
              alt={component3.header}
              fill
              className="object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer rounded-xl">
              <div
                className="bg-orange-500 p-3 rounded-full shadow-lg"
                onClick={() => imageClicked(3)}
              >
                <Upload size={28} className="text-white" />
              </div>
            </div>
          </div>

          <div
            className={`bg-orange-500 text-white p-2 rounded-md relative sm:absolute ${
              layout == 2 ? "left-0 sm:left-5" : "right-0 sm:right-5"
            } top-0 flex flex-row items-center gap-2 w-fit mx-auto mt-2 sm:mt-0`}
            onClick={() => {
              setSubId(2);
              //setShowEditWithAI(true);
            }}
          >
            <WandSparkles size={15} />
            <p>Regenerate with AI</p>
          </div>

          <div className="w-full md:w-1/2 flex flex-col gap-4 p-6 md:p-10 text-center md:text-left justify-center">
            <div className="relative group">
              <p
                className="text-3xl sm:text-4xl font-semibold tracking-tight leading-snug border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] px-1 transition-colors"
                onClick={() => handleEditClick("c3header")}
                dangerouslySetInnerHTML={{ __html: component3.header }}
              />
              <SquarePen
                size={22}
                className="absolute -top-6 right-1 text-orange-500 opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("c3header")}
              />
            </div>

            <div className={`${availableFonts[secondary].className} relative group`}>
              <p
                className="text-lg sm:text-xl text-[var(--text-muted)] leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] px-1 transition-colors"
                onClick={() => handleEditClick("c3subHeader")}
                dangerouslySetInnerHTML={{ __html: component3.subHeader }}
              />
              <SquarePen
                size={20}
                className="absolute -top-6 right-1 text-orange-500 opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("c3subHeader")}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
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
      </div>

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
        onSelectImage={(base64: string) => {
          if (selectedComp === 1) {
            setComponent1((prev) => (prev ? { ...prev, src: base64 } : prev));
          } else if (selectedComp === 2) {
            setComponent2((prev) => (prev ? { ...prev, src: base64 } : prev));
          } else if (selectedComp === 3) {
            setComponent3((prev) => (prev ? { ...prev, src: base64 } : prev));
          }
          setSelectedComp(null);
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

      <EditWithAIModal
        isOpen={showEditWithAI}
        onClose={() => {
          setShowEditWithAI(false);
          setSubId(-1);
        }}
        onSave={handleGenerate}
      />

      {loading && (
        <div className="absolute left-0 top-0 bg-black/50 z-50 w-full h-full flex items-center justify-center">
          <div className="bg-white w-fit p-5 rounded-md text-base font-medium text-black">
            Regenerating content...
          </div>
        </div>
      )}
    </div>
  );
}
