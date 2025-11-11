import axios from "axios";
import { useEffect, useRef, useState } from "react";
import EditModal from "../../ui/EditModal";
import {
  RotateCw,
  SquarePen,
  ChevronDown,
  ChevronUp,
  Trash2,
  Plus,
  ArrowUp,
  ArrowDown,
  Trash,
  WandSparkles,
} from "lucide-react";

import AddItemButton from "../../ui/AddItemButton";
import { useTheme } from "../../store/ThemeContext";
import { SectionProps } from "../Homepage";
import CustomButton from "../../ui/CustomButton";
import EditButtonModal from "../../ui/EditButtonModal";
import { usePageContent } from "../../store/PageContent";
import EditWithAIModal from "../../ui/EditWithAIModal";
import { useFont, availableFonts } from "../../store/FontContext";
import AddDashedButton from "../../ui/AddDashedButton";
import { useWebsiteHistory } from "../../store/websiteHistory";
import { isEqual } from "lodash";

interface FAQItem {
  question: string;
  answer: string;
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
  layout: 4,
  header: "Frequently Asked Questions",
  faqs: [
    {
      question: "What is Haven Sampoorna famous for?",
      answer: "The restaurant is renowned for its authentic blending global flavours in an elegant and comfortable setting.",
    },
    {
      question: "Do you offer vegetarian and vegan options?",
      answer: "Absolutely! We have an extensive vegetarian menu and can customize select dishes to be vegan-friendly upon request.",
    },
    {
      question: "What are your operating hours?",
      answer: "We are open daily from 12PM - 3:30PM, 7PM - 10:30PM",
    },
    {
      question: "Is there parking available?",
      answer: "Yes, we have parking facilities for both cars and two-wheelers.",
    },
    {
      question: "Is the restaurant family-friendly?",
      answer: "Absolutely, the ambience is warm, comfortable, and suitable for families and groups.",
    },
    {
      question: "Do you have outdoor seating?",
      answer: "Currently, we have indoor seating only, with a traditional decor and cozy environment.",
    },
    {
      question: "Do you host private parties or events?",
      answer: "We do! Haven provides customized arrangements for birthday celebrations, corporate events, family gatherings, and private dining.",
    },
  ],
  buttons: [],
};

export default function FAQ({
  openModalButton,
  movePosition,
  deleteComponent,
}: SectionProps) {

  const { theme } = useTheme();
  const { secondary } = useFont();
  const { homepageDataFetched, updateSection, current } = usePageContent();

  const Homepage = current?.find((section: any) => section.sectionName === "homepage");
  const FAQ = Homepage?.data?.faq;

  const [layout, setLayout] = useState<number>(4);

  function regenerate() {
    setLayout((prev) => (prev % 4) + 1);
  }

  const [header, setHeader] = useState("Frequently Asked Questions");

  const [faqs, setFaqs] = useState<FAQItem[]>([
    {
      question: "What is Haven Sampoorna famous for?",
      answer: "The restaurant is renowned for its authentic blending global flavours in an elegant and comfortable setting.",
    },
    {
      question: "Do you offer vegetarian and vegan options?",
      answer: "Absolutely! We have an extensive vegetarian menu and can customize select dishes to be vegan-friendly upon request.",
    },
    {
      question: "What are your operating hours?",
      answer: "We are open daily from 12PM - 3:30PM, 7PM - 10:30PM",
    },
    {
      question: "Is there parking available?",
      answer: "Yes, we have parking facilities for both cars and two-wheelers.",
    },
    {
      question: "Is the restaurant family-friendly?",
      answer: "Absolutely, the ambience is warm, comfortable, and suitable for families and groups.",
    },
    {
      question: "Do you have outdoor seating?",
      answer: "Currently, we have indoor seating only, with a traditional decor and cozy environment.",
    },
    {
      question: "Do you host private parties or events?",
      answer: "We do! Haven provides customized arrangements for birthday celebrations, corporate events, family gatherings, and private dining.",
    },
  ]);

  type EditingField = "header" | `faq${number}question` | `faq${number}answer`;

  const [editingField, setEditingField] = useState<EditingField | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isButtonModification, setIsButtonModification] = useState(false);
  const [buttons, setButtons] = useState<CustomButton[]>([]);
  const [editingButtonId, setEditingButtonId] = useState<number | null>(null);
  const [dataFetched, setDataFetched] = useState(false);
  const [showEditWithAI, setShowEditWithAI] = useState(false);
  const [subId, setSubId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if ((subId || -1) >= 0) {
      setShowEditWithAI(true);
    }
  }, [subId]);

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
    if (editingField === "header") {
      setHeader(newValue);
    } else if (editingField?.startsWith("faq")) {
      const match = editingField.match(/faq(\d+)(question|answer)/);
      if (match) {
        const index = parseInt(match[1], 10);
        const type = match[2] as "question" | "answer";
        const updatedFaqs = [...faqs];
        updatedFaqs[index][type] = newValue;
        setFaqs(updatedFaqs);
      }
    }
    setIsModalOpen(false);
  }

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Add FAQ
  function addFAQ() {
    setFaqs([
      ...faqs,
      { question: "New Question?", answer: "New Answer goes here." },
    ]);
  }

  // Delete FAQ
  function deleteFAQ(index: number) {
    if (faqs.length > 1) {
      setFaqs(faqs.filter((_, i) => i !== index));
    }
  }

  const handleGenerate = async (newValue: string) => {
    setShowEditWithAI(false);
    setLoading(true);
    try {
      const placeinfo = await axios.post(
        "https://api.fuvii.com/website/placesinfo/get",
        {}
      );

      const newdata = await axios.post(
        "https://aiagent.fuvii.com/regenerate-section",
        {
          section: "faq",
          user_input: newValue,
          sub_id: subId,
          input_data: placeinfo.data,
        }
      );

      if (
        newdata.data &&
        newdata.data?.additional_info &&
        newdata.data?.additional_info?.faq
      ) {
        setFaqs(
          newdata.data.additional_info?.faq?.map((f: any) => ({
            question: f.question,
            answer: f.answer,
          }))
        );
        // Update new data
        // await axios.post("https://api.fuvii.com/website/placesinfo/update", {
        //   content: newdata.data,
        // });
      }
    } catch (err) {}

    setSubId(null);
    setLoading(false);
  };

  // useEffect(() => {
  //   if (!homepageDataFetched || !FAQ) return;
  
  //   const data = { ...fallbackData, ...FAQ };
  
  //   setLayout(data.layout);
  //   setHeader(data.header);
  //   setFaqs(data.faqs || []);
  //   setButtons(data.buttons ?? []);
  // }, [FAQ]);

  // useEffect(() => {
  //   if (!homepageDataFetched) return;
  //   updateSection("homepage", "faq", {
  //     layout,
  //     header,
  //     faqs,
  //     buttons,
  //   });
  // }, [layout, header, faqs, buttons, dataFetched]);

  const isUpdatingRef = useRef(false);

  // ✅ Sync from DB → Local state
  useEffect(() => {
    if (!homepageDataFetched || !FAQ) return;

    if (isUpdatingRef.current) {
      isUpdatingRef.current = false;
      return;
    }

    const data = { ...fallbackData, ...FAQ };

    setLayout(data.layout);
    setHeader(data.header);
    setFaqs(data.faqs || []);
    setButtons(data.buttons ?? []);
  }, [FAQ, homepageDataFetched]);

  // ✅ Sync from Local → DB
  useEffect(() => {
    if (!homepageDataFetched) return;

    const newData = {
      layout,
      header,
      faqs,
      buttons,
    };

    if (!isEqual(FAQ, newData)) {
      isUpdatingRef.current = true;
      updateSection("homepage", "faq", newData);
    }
  }, [layout, header, faqs, buttons, homepageDataFetched]);

  return (
    <div
      className="relative container mx-auto px-5 pt-15"
      style={{ color: theme["--text"] }}
    >

      <div className="relative container mx-auto pb-5">
        <div className="absolute right-0 bg-fuviiblue flex flex-col">
          <p className="text-white font-medium px-2 pt-1 text-sm">Manage FAQ</p>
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
                onClick: () => openModalButton("faq"),
              },
              {
                icon: <WandSparkles size={15} />,
                tooltip: "Edit content with Ai",
                onClick: () => setShowEditWithAI(true),
              },
              {
                icon: <ArrowUp size={15} />,
                tooltip: "Move Up",
                onClick: () => movePosition("faq", "up"),
              },
              {
                icon: <ArrowDown size={15} />,
                tooltip: "Move Down",
                onClick: () => movePosition("faq", "down"),
              },
              {
                icon: <Trash size={15} />,
                tooltip: "Delete",
                onClick: () => deleteComponent("faq"),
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

      {/* Header */}
      {(layout === 1 || layout === 2 || layout === 3) && (
        <div className="pt-10 flex items-center justify-center">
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
      )}

      {(layout === 1 || layout === 2 || layout === 3) && (
        <div className={`${availableFonts[secondary].className}`}>
          <div
            className={`mt-10 ${
              layout === 2
                ? "grid md:grid-cols-2 gap-6"
                : layout === 3
                ? "space-y-6 border-l-2 border-orange-500 pl-6"
                : "space-y-4"
            }`}
          >
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`rounded-xl shadow-md p-5 transition hover:shadow-lg ${
                  layout === 3 ? "relative" : ""
                }`}
                style={{
                  backgroundColor: theme["--card"],
                  color: theme["--card-text"],
                }}
              >
                {layout === 3 && (
                  <span className="absolute -left-6 top-5 w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white font-bold shadow-md">
                    {idx + 1}
                  </span>
                )}

                {/* Question Row */}
                <div className="flex justify-between items-center cursor-pointer gap-5">
                  <div className="relative group flex-1">
                    <p
                      className="text-xl font-semibold border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] px-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditClick(`faq${idx}question` as EditingField);
                      }}
                      dangerouslySetInnerHTML={{ __html: faq.question }}
                    />
                    <SquarePen
                      size={20}
                      className="absolute -top-5 right-0 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditClick(`faq${idx}question` as EditingField);
                      }}
                    />
                  </div>
                  <div onClick={() => setOpenIndex(openIndex === idx ? null : idx)}>
                    {openIndex === idx ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>
                  <div
                    className="bg-orange-500 text-white p-2 rounded-md relative group"
                    onClick={() => {
                      setSubId(idx);
                      //setShowEditWithAI(true);
                    }}
                  >
                    <WandSparkles size={15} />
                    <span className="absolute -top-7 right-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                      Generate with AI
                    </span>
                  </div>
                  <div
                    className="bg-red-500 text-white p-2 rounded-md"
                    onClick={() => deleteFAQ(idx)}
                  >
                    <Trash2 size={16} />
                  </div>
                </div>

                {/* Answer + Delete */}
                {openIndex === idx && (
                  <div className="mt-3 relative group">
                    <p
                      className="text-[var(--text-muted)] leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] px-1"
                      onClick={() =>
                        handleEditClick(`faq${idx}answer` as EditingField)
                      }
                      dangerouslySetInnerHTML={{ __html: faq.answer }}
                    />
                    <SquarePen
                      size={18}
                      className="absolute -top-5 right-6 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                      onClick={() =>
                        handleEditClick(`faq${idx}answer` as EditingField)
                      }
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {layout === 4 && (
        <div className="pt-15">
          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-7">
            <div className="relative group font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl leading-tight text-center lg:text-start lg:w-2/5">
              <p
                className="border border-transparent group-hover:border-dashed group-hover:border-black"
                onClick={() => handleEditClick("header")}
                dangerouslySetInnerHTML={{ __html: header }}
              />
              <SquarePen
                size={24}
                className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                onClick={() => handleEditClick("header")}
              />
            </div>
            <div className={`${availableFonts[secondary].className} flex flex-col gap-5 lg:gap-7 w-full lg:w-3/5`}>
              {faqs.map((item, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-white"
                >
                  <div className="flex items-start justify-between py-2 gap-2">
                    <div className="relative group">
                      <p
                        className="font-semibold text-lg mb-2 border border-transparent group-hover:border-dashed group-hover:border-black"
                        dangerouslySetInnerHTML={{ __html: item.question }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditClick(`faq${index}question` as EditingField);
                        }}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditClick(`faq${index}question` as EditingField);
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <button
                        className="text-2xl font-bold text-gray-500 focus:outline-none cursor-pointer"
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      >
                        {openIndex === index ? "-" : "+"}
                      </button>
                      <div
                        className="bg-red-500 text-white p-1 rounded-md cursor-pointer"
                        onClick={() => deleteFAQ(index)}
                      >
                        <Trash2 size={12} />
                      </div>
                    </div>
                  </div>
                  {openIndex === index && (
                    <div className="relative group border-t border-[#B2B2B2]">
                      <p
                        className="text-gray-700 py-2 border-t border border-transparent group-hover:border-dashed group-hover:border-black"
                        onClick={() =>
                          handleEditClick(`faq${index}answer` as EditingField)
                        }
                        dangerouslySetInnerHTML={{ __html: item.answer }}
                      />
                      <SquarePen
                        size={24}
                        className="absolute -top-5 text-orange-500 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                        onClick={() =>
                          handleEditClick(`faq${index}answer` as EditingField)
                        }
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-5">
        <button onClick={() => addFAQ()}>
          <AddItemButton />
        </button>
      </div>

      <div className={`${availableFonts[secondary].className} flex flex-wrap items-center justify-center gap-4 mt-5`}>
        {buttons.map((button) => (
          <div key={button.id} className="relative">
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

      <EditButtonModal
        isOpen={isButtonModification}
        buttons={buttons}
        editingButtonId={editingButtonId}
        setButtons={setButtons}
        setIsOpen={setIsButtonModification}
        handleDeleteButton={handleDeleteButton}
      />

      {/* Edit Modal */}
      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        value={
          editingField === "header"
            ? header
            : editingField?.startsWith("faq")
            ? (() => {
                const match = editingField.match(/faq(\d+)(question|answer)/);
                if (match) {
                  const index = parseInt(match[1], 10);
                  const type = match[2] as "question" | "answer";
                  return faqs[index][type];
                }
                return "";
              })()
            : ""
        }
      />

      <EditWithAIModal
        isOpen={showEditWithAI}
        onClose={() => {
          setSubId(null);
          setShowEditWithAI(false);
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
