import { Plus } from "lucide-react";

export default function AddDashedButton() {
    return (
        <button className="flex items-center gap-1 px-3 py-[6px] border border-dashed rounded-lg shadow-sm hover:shadow-md transition font-medium cursor-pointer">
            <p className="text-sm">Add Button</p>
            <Plus className="w-4 h-4"/>
        </button>
    )
}