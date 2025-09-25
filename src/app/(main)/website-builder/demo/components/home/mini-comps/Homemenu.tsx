"use client";

import Image, { StaticImageData } from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, FilePlus2, Plus, RotateCw, Save, SquarePen, Trash, Upload, WandSparkles } from "lucide-react";
import axios from "axios";
import { useTheme } from "../../theme/ThemeContext";
import AddItemButton from "../../ui/AddItemButton";
import EditModal from "../../ui/EditModal";
import { debounce } from "lodash";
import { SectionProps } from "../Homepage";
import ImageBoard from "../../ui/ImageBoard";
import EditButtonModal from "../../ui/EditButtonModal";

type CustomButton = {
    id: number;
    text: string;
    bgColor: string;
    textColor: string;
    url: string;
};

export default function Homemenu({ openModalButton, movePosition, deleteComponent }: SectionProps) {

    const { theme } = useTheme();
    
    const [layout, setLayout] = useState<number>(1);

    function regenerate() {
        setLayout(prevLayout => (prevLayout % 3) + 1);
    }

    type EditingField = "header" | "subHeader" | "title" | "description" | "price" | "button" | null;

    const menu = [
        {
            "id": 1,
            "title": "Margherita Pizza",
            "description": "Classic Italian pizza with fresh mozzarella, basil, and tomato sauce.",
            "price": "$9.99"
        },
        {
            "id": 2,
            "title": "Grilled Chicken Salad",
            "description": "Grilled chicken breast served over mixed greens with cherry tomatoes, cucumbers, and vinaigrette.",
            "price": "$11.50"
        },
        {
            "id": 3,
            "title": "Spaghetti Carbonara",
            "description": "Pasta tossed in creamy sauce with pancetta, parmesan cheese, and black pepper.",
            "price": "$13.75"
        },
        {
            "id": 4,
            "title": "Cheeseburger",
            "description": "Juicy beef patty with cheddar cheese, lettuce, tomato, and pickles on a brioche bun.",
            "price": "$10.25"
        }
    ]

    const [header, setHeader] = useState("Menu");
    const [subHeader, setSubHeader] = useState("Exquisite Menu Selection");
    const [menusData, setMenusData] = useState(menu);
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("");
    const [editingField, setEditingField] = useState<EditingField>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [menuImg, setMenuImg] = useState<string>("https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/54321d72b3f041e59f1d546e29f2e5c9.jpg");
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);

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
     
    function handleEditClick(field: EditingField, id?: number) {
        if (id !== undefined) {
            const menuData = menusData.find(t => t.id === id);
            if (menuData) {
                setTitle(menuData.title);
                setDescription(menuData.description);
                setPrice(menuData.price);
                setEditingId(id);
            }
        }
        setEditingField(field);
        setIsModalOpen(true);
    }

    function handleSave(newValue: string) {
        if (editingField === "header") {
            setHeader(newValue);
        } else if (editingField === "subHeader") {
            setSubHeader(newValue);
        } else if (editingField === "title") {
            const updatedMenus = menusData.map(menu => menu.id === editingId ? {...menu, title: newValue} : menu)
            setMenusData(updatedMenus)
            setEditingId(null);
        } else if (editingField === "description") {
            const updatedMenus = menusData.map(menu => menu.id === editingId ? {...menu, description: newValue} : menu)
            setMenusData(updatedMenus)
            setEditingId(null);
        } else if (editingField === "price") {
            const updatedMenus = menusData.map(menu => menu.id === editingId ? {...menu, price: newValue} : menu)
            setMenusData(updatedMenus)
            setEditingId(null);
        }
    }

    function handleDeleteMenu(id: number) {
        if (menusData.length > 1) {
            const updatedMenus = menusData.filter(m => m.id !== id);
            setMenusData(updatedMenus);
        }
    }

    function handleAddMenu() {
        const newId = menusData.length > 1 ? Math.max(...menusData.map(m => m.id)) + 1 : 1;
        const newMenu = {
            id: newId,
            title: "Lorem",
            description: "lorem ipsum and bla bla bla..",
            price: "$0.00"
        }
        setMenusData([...menusData, newMenu]);
    }

    // Normal save function
    const saveData = async () => {
        const payload = {
            content: {
                sectionName: "homemenu",
                layout,
                header,
                subHeader,
                menuImg,
                menusData,
                buttons,
            }
        };

        try {
            await axios.post(
                "https://api.fuvii.com/website/content/update",
                payload,
                { headers: { "Content-Type": "application/json" } }
            );
        } catch (error) {
            console.error("Autosave failed:", error);
        }
    };

    const debouncedSave = useCallback(debounce(saveData, 1000), [
        layout, header, subHeader, menuImg, menusData, buttons
    ]);

    useEffect(() => {
        debouncedSave();
    }, [layout, header, subHeader, menuImg, menusData, debouncedSave, buttons]);
    

    return (
        <div className="pt-15 px-5"
            style={{ backgroundColor: theme["--background"], color: theme["--text"] }}
        >
        <div className="container mx-auto">

            <div className="relative container mx-auto">
                <div className="absolute top-0 right-0 flex bg-orange-500 rounded z-30">
                    {[
                        { icon: <RotateCw size={15} />, tooltip: "Regenerate", onClick: regenerate },
                        { icon: <FilePlus2 size={15} />, tooltip: "Add Section", onClick: () => openModalButton("homemenu") },
                        { icon: <ArrowUp size={15} />, tooltip: "Move Up", onClick: () => movePosition("homemenu", "up") },
                        { icon: <ArrowDown size={15} />, tooltip: "Move Down", onClick: () => movePosition("homemenu", "down") },
                        { icon: <Trash size={15} />, tooltip: "Delete", onClick: () => deleteComponent("homemenu") },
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

            <div className="flex items-center justify-center">
                <div className="text-center mb-8 pt-10 max-w-2xl">
                    <div className="relative group">
                        <h1
                            className="text-lg sm:text-xl font-semibold border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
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
                            className="text-2xl sm:text-4xl max-w-72 font-bold  mt-2 border border-transparent hover:border-dashed group-hover:border-[var(--text)] p-1"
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
            <div className="container mx-auto px-4">
                <div className="relative mb-8">
                    <Image
                        alt="Menu Banner"
                        width={1200}
                        height={300}
                        src={menuImg}
                        className="w-full h-[300px] object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-black/20 w-full h-full"></div>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div
                            className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                            onClick={() => setIsImageModalOpen(true)}
                        >
                            <Upload size={28} className="text-white" />
                        </div>
                    </div>
                </div>

                <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {menusData.map((menu) => (
                            <div
                                key={menu.id}
                                className="border-b pb-2 flex items-start justify-between gap-3"
                            >
                                <div className="flex flex-col gap-3">
                                    <div className="relative group">
                                        <p
                                            className="text-lg font-semibold  border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                                            onClick={() => handleEditClick("title", menu.id)}
                                            dangerouslySetInnerHTML={{ __html: menu.title }}
                                        />
                                        <SquarePen
                                            size={24}
                                            className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                            onClick={() => handleEditClick("title", menu.id)}
                                        />
                                    </div>
                                    <div className="relative group">
                                        <p
                                            className="text-sm  mt-1 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                                            onClick={() => handleEditClick("description", menu.id)}
                                            dangerouslySetInnerHTML={{ __html: menu.description }}
                                        />
                                        <SquarePen
                                            size={24}
                                            className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                            onClick={() => handleEditClick("description", menu.id)}
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col items-end gap-3">
                                    <div className="relative group">
                                        <p
                                            className="text-lg font-bold  border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                                            dangerouslySetInnerHTML={{ __html: menu.price }}
                                            onClick={() => handleEditClick("price", menu.id)}
                                        />
                                        <SquarePen
                                            size={24}
                                            className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                            onClick={() => handleEditClick("price", menu.id)}
                                        />
                                    </div>
                                    <div
                                        className="cursor-pointer"
                                        onClick={() => handleDeleteMenu(menu.id)}
                                    >
                                        <Trash size={16}/>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="py-7" onClick={() => handleAddMenu()}>
                        <AddItemButton/>
                    </button>
                </div>
            </div>
            )}

            {layout === 2 && (
                <div className="grid md:grid-cols-5 w-full mt-10 md:gap-10">
                    <div className="md:col-span-3">
                        {menusData.map((menu) => (
                            <div
                                key={menu.id}
                                className="border-b pb-4 flex items-start justify-between mb-5"
                            >
                                <div className="flex flex-col gap-3">
                                    <div className="relative group">
                                        <p
                                            className="text-lg font-semibold  border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                                            onClick={() => handleEditClick("title", menu.id)}
                                            dangerouslySetInnerHTML={{ __html: menu.title }}
                                        />
                                        <SquarePen
                                            size={24}
                                            className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                            onClick={() => handleEditClick("title", menu.id)}
                                        />
                                    </div>
                                    <div className="relative group">
                                        <p
                                            className="text-sm  mt-1 border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                                            onClick={() => handleEditClick("description", menu.id)}
                                            dangerouslySetInnerHTML={{ __html: menu.description }}
                                        />
                                        <SquarePen
                                            size={24}
                                            className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                            onClick={() => handleEditClick("description", menu.id)}
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col items-end gap-3">
                                    <div className="relative group">
                                        <p
                                            className="text-lg font-bold  border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                                            dangerouslySetInnerHTML={{ __html: menu.price }}
                                            onClick={() => handleEditClick("price", menu.id)}
                                        />
                                        <SquarePen
                                            size={24}
                                            className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                            onClick={() => handleEditClick("price", menu.id)}
                                        />
                                    </div>
                                    <div
                                        className="cursor-pointer"
                                        onClick={() => handleDeleteMenu(menu.id)}
                                    >
                                        <Trash size={16}/>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <button className="py-7" onClick={() => handleAddMenu()}>
                            <AddItemButton/>
                        </button>
                    </div>
                    <div className="relative mb-8 col-span-2 w-full">
                        <div className="w-full aspect-[4/3] md:aspect-auto">
                            <Image
                                fill
                                alt="Menu Banner"
                                src={menuImg}
                                className="object-cover object-center"
                            />
                        </div>
                        <input
                            id="imageUpload"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    const reader = new FileReader();
                                    reader.onloadend = () => {
                                        setMenuImg(reader.result as string);
                                        e.target.value = "";
                                    };
                                    reader.readAsDataURL(file);
                                }
                            }}
                        />
                        <div className="absolute inset-0 bg-black/20 w-full h-full"></div>

                        <div className="absolute inset-0 flex items-center justify-center">
                            <div
                                className="bg-orange-500 p-3 rounded-full cursor-pointer shadow-lg"
                                onClick={() => document.getElementById(`imageUpload`)?.click() }
                            >
                                <Upload size={28} className="text-white" />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {layout === 3 && (
                <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10">
                    {menusData.map((item, idx) => (
                    <div
                        key={idx}
                        className="rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col justify-between"
                        style={{ background: theme['--card'], color: theme["--card-text"] }}
                    >
                        <div>
                            <div className="relative group">
                                <h3
                                    className="text-xl font-semibold text-[var(--card-text)] border border-transparent group-hover:border-dashed group-hover:border-[var(--card-text)]"
                                    dangerouslySetInnerHTML={{ __html: item.title }}
                                    onClick={() => handleEditClick("title", item.id)}
                                />
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("price", item.id)}
                                />
                            </div>
                            <div className="relative group">
                                <h3
                                    className=" mt-3 text-sm border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                                    dangerouslySetInnerHTML={{ __html: item.description }}
                                    onClick={() => handleEditClick("description", item.id)}
                                />
                                <SquarePen
                                    size={24}
                                    className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                    onClick={() => handleEditClick("description", item.id)}
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="relative group">
                                    <h3
                                        className="mt-4 text-lg font-bold  border border-transparent group-hover:border-dashed group-hover:border-[var(--text)]"
                                        dangerouslySetInnerHTML={{ __html: item.price }}
                                        onClick={() => handleEditClick("price", item.id)}
                                    />
                                    <SquarePen
                                        size={24}
                                        className="absolute -top-5 text-orange-400 opacity-0 group-hover:block group-hover:opacity-100 cursor-pointer"
                                        onClick={() => handleEditClick("price", item.id)}
                                    />
                                </div>
                                <button
                                    className="cursor-pointer"
                                    onClick={() => handleDeleteMenu(item.id)}
                                >
                                    <Trash size={16}/>
                                </button>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
                <button onClick={() => handleAddMenu()}>
                    <AddItemButton/>
                </button>
                </>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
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

            <EditModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                value={
                    editingField === "header"
                    ? header
                    : editingField === "subHeader"
                    ? subHeader
                    : editingField === "title"
                    ? title
                    : editingField === "description"
                    ? description
                    : editingField === "price"
                    ? price
                    : ""
                }
            />

            <ImageBoard
                isOpen={isImageModalOpen}
                onClose={() => setIsImageModalOpen(false)}
                onSelectImage={(url) => setMenuImg(url)}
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
        </div>
    )
}
