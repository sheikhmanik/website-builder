import { Trash2, X } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

type CustomButton = {
  id: number;
  text: string;
  bgColor: string;
  textColor: string;
  url: string;
};

type Props = {
  isOpen: boolean;
  buttons: CustomButton[];
  editingButtonId: number | null;
  setButtons: Dispatch<SetStateAction<CustomButton[]>>;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  handleDeleteButton: (id: number | null) => void;
};

export default function EditButtonModal({
  isOpen,
  buttons,
  editingButtonId,
  setButtons,
  setIsOpen,
  handleDeleteButton,
}: Props) {
  if (!isOpen) return null;

  const button = buttons.find((btn) => btn.id === editingButtonId);
  if (!button) return null;

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <div className="bg-white text-black rounded-lg shadow-lg p-6 w-96">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold mb-4">Edit Button</h2>
          <button className="cursor-pointer" onClick={() => setIsOpen(false)}><X/></button>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <p className="font-semibold">Button Text:</p>
            <input
              type="text"
              value={button.text}
              onChange={(e) =>
                setButtons((prev) =>
                  prev.map((b) =>
                    b.id === button.id ? { ...b, text: e.target.value } : b
                  )
                )
              }
              className="p-2 border rounded"
              placeholder="Button Text"
            />
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-semibold">Button Bg Color:</p>
            <input
              type="color"
              value={button.bgColor}
              onChange={(e) =>
                setButtons((prev) =>
                  prev.map((b) =>
                    b.id === button.id ? { ...b, bgColor: e.target.value } : b
                  )
                )
              }
              className="w-full h-10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-semibold">Button Text Color:</p>
            <input
              type="color"
              value={button.textColor}
              onChange={(e) =>
                setButtons((prev) =>
                  prev.map((b) =>
                    b.id === button.id ? { ...b, textColor: e.target.value } : b
                  )
                )
              }
              className="w-full h-10"
            />
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-semibold">Button Url:</p>
            <input
              type="url"
              value={button.url}
              onChange={(e) =>
                setButtons((prev) =>
                  prev.map((b) =>
                    b.id === button.id ? { ...b, url: e.target.value } : b
                  )
                )
              }
              className="p-2 border rounded"
              placeholder="Button URL"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-5 mt-4">
          <button
            className="p-2 bg-red-700 text-white rounded cursor-pointer"
            onClick={() => handleDeleteButton(editingButtonId)}
          >
            <Trash2/>
          </button>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            onClick={() => setIsOpen(false)}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
