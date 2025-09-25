import axios from "axios";
import { useCallback, useEffect, useState } from "react";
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
    FilePlus2,
    WandSparkles,
} from "lucide-react";

import AddItemButton from "../../ui/AddItemButton";
import { useTheme } from "../../theme/ThemeContext";
import { debounce } from "lodash";
import { SectionProps } from "../Homepage";
import CustomButton from "../../ui/CustomButton";
import EditButtonModal from "../../ui/EditButtonModal";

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
};

export default function FAQ({ openModalButton, movePosition, deleteComponent }: SectionProps) {

    const { theme } = useTheme();

    const [layout, setLayout] = useState<number>(1);

    function regenerate() {
        setLayout((prev) => (prev % 3) + 1);
    }

    const [header, setHeader] = useState("Frequently Asked Questions");

    const [faqs, setFaqs] = useState<FAQItem[]>([
        {
            question: "What are your opening hours?",
            answer: "We are open daily from 9 AM to 10 PM, including weekends.",
        },
        {
            question: "Do you offer home delivery?",
            answer: "Yes, we provide home delivery services within 10km radius.",
        },
        {
            question: "Can I book a table online?",
            answer: "Absolutely! You can book a table directly through our website.",
        },
    ]);

    type EditingField =
        | "header"
        | `faq${number}question`
        | `faq${number}answer`
    ;

    const [editingField, setEditingField] = useState<EditingField | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [isButtonModification, setIsButtonModification] = useState(false);
    const [buttons, setButtons] = useState<CustomButton[]>([]);
    const [editingButtonId, setEditingButtonId] = useState<number | null>(null);

    function handleAddButton() {
        const newButton: CustomButton = {
            id: Date.now(),
            text: "New Button",
            bgColor: "#3B82F6", // default blue background
            textColor: "#FFFFFF", // default white text
            url: "#",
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

    async function sendFAQData() {

        const payload = {
            content: {
                sectionName: "faq",
                layout,
                header,
                faqs,
                buttons,
            },
        };

        try {
            const res = await axios.post(
                "https://api.fuvii.com/website/content/update",
                payload,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );
        } catch (error: any) {
            if (error.response) {
                console.error(
                    "Error sending data:",
                    `Status: ${error.response.status}, Response:`,
                    error.response.data
                );
            } else {
                console.error("Error sending data:", error.message);
            }
        }
    }

    const debouncedSave = useCallback(debounce(sendFAQData, 1000), [
        layout, header, faqs, buttons
    ]);

    useEffect(() => {
        debouncedSave();
    }, [layout, header, faqs, buttons]);

    return (
        <div className="relative container mx-auto mt-15 pb-15 px-5"
            style={{ color: theme["--text"] }}
        >

            <div className="relative container mx-auto">
                <div className="absolute right-0 flex bg-orange-500 rounded z-30">
                    {[
                        { icon: <RotateCw size={15} />, tooltip: "Regenerate", onClick: regenerate },
                        { icon: <FilePlus2 size={15} />, tooltip: "Add Section", onClick: () => openModalButton("faq") },
                        { icon: <ArrowUp size={15} />, tooltip: "Move Up", onClick: () => movePosition("faq", "up") },
                        { icon: <ArrowDown size={15} />, tooltip: "Move Down", onClick: () => movePosition("faq", "down") },
                        { icon: <Trash size={15} />, tooltip: "Delete", onClick: () => deleteComponent("faq") },
                        { icon: <WandSparkles size={15} />, tooltip: "Edit With Ai", onClick: () => console.log("This button is for Ai") },
                        { icon: <Plus size={15} />, tooltip: "Add Button", onClick: () => handleAddButton() },
                    ].map(({ icon, tooltip, onClick }, idx) => (
                        <button
                            key={idx}
                            onClick={onClick}
                            className="relative text-white text-[.8rem] sm:text-[.9rem] px-2 py-2 shadow-lg hover:bg-orange-600 transition cursor-pointer group flex items-center justify-center"
                        >
                            {icon}
                            <span className="absolute -top-7 right-0 px-3 py-1 text-xs text-white bg-gray-700 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                                {tooltip}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Header */}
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

            {/* FAQ List */}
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
                        style={{ backgroundColor: theme["--card"], color: theme["--card-text"] }}
                    >
                        {layout === 3 && (
                            <span className="absolute -left-6 top-5 w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white font-bold shadow-md">
                                {idx + 1}
                            </span>
                        )}

                        {/* Question Row */}
                        <div
                            className="flex justify-between items-center cursor-pointer gap-5"
                            
                        >
                            <div className="relative group flex-1"
                                
                            >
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
                            {openIndex === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </div>
                            <div className="bg-red-500 text-white p-2 rounded-md" onClick={() => deleteFAQ(idx)}>
                                <Trash2 size={16}/>
                            </div>
                        </div>

                        {/* Answer + Delete */}
                        {openIndex === idx && (
                            <div className="mt-3 relative group">
                                <p
                                    className="text-[var(--text-muted)] leading-relaxed border border-transparent group-hover:border-dashed group-hover:border-[var(--text)] px-1"
                                    onClick={() => handleEditClick(`faq${idx}answer` as EditingField)}
                                    dangerouslySetInnerHTML={{ __html: faq.answer }}
                                />
                                <SquarePen
                                    size={18}
                                    className="absolute -top-5 right-6 text-orange-500 opacity-0 group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick(`faq${idx}answer` as EditingField)}
                                />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-5" >
                <button onClick={() => addFAQ()}>
                    <AddItemButton />
                </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {buttons.map((button) => (
                    <div key={button.id} className="relative">
                        <a
                            style={{ backgroundColor: button.bgColor, color: button.textColor }}
                            className="px-4 py-2 rounded-md text-white font-medium shadow hover:opacity-90 transition cursor-pointer"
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

        </div>
    );
}
