import { useTheme } from "../theme/ThemeContext"

export default function AddDashedButton() {

    const { theme } = useTheme();

    return (
        <div className="px-3 py-1 cursor-pointer"
            style={{ backgroundColor: theme["--button-bg"], color: theme["--button-text"] }}
        >
            + Add Button
        </div>
    )
}