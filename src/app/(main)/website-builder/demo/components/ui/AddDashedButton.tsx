import { useTheme } from "../store/ThemeContext"

export default function AddDashedButton() {

    const { theme } = useTheme();

    return (
        <div className="px-3 py-1 cursor-pointer border border-dashed bg-fuviiblue text-white">
            + Add Button
        </div>
    )
}