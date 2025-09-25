import { Plus } from "lucide-react";

export default function AddItemButton() {
    return (
        <button className="flex items-center gap-2 px-4 py-2 bg-white text-orange-400 border border-transparent rounded-xl shadow-sm hover:shadow-md transition font-medium cursor-pointer">
            <Plus className="w-4 h-4 border rounded-full"/>
            <p className="text-sm">Add Item</p>
        </button>
    )
}