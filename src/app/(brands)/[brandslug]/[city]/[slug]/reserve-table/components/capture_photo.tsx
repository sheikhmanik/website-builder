import { FC, useState } from "react";
import { IoClose } from "react-icons/io5";
import { IoIosArrowForward } from "react-icons/io";
import TakePhoto from "./take_photo";

type Props = {
  onClose: () => void;
  onCapturePhoto: (type: string, image: any) => void;
};

const CapturePhoto: FC<Props> = ({ onClose, onCapturePhoto }) => {
  const [takePhoto, setTakePhoto] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const photoOptions = [
    {
      id: "interior",
      title: "Add restaurant interior photos",
      name: "Restaurant Interior Photo",
      description: "",
    },
    {
      id: "exterior",
      title: "Add restaurant exterior photos",
      name: "Restaurant Exterior Photo",
      description: "",
    },
    {
      id: "billcopy",
      title: "Add menu item photo",
      name: "Menu Item Photo",
      description: "",
    },
  ];

  return (
    <div className="fixed w-full h-full bg-black/50 left-0 top-0">
      <div className="w-full h-[70%] bg-white absolute left-0 bottom-0 overflow-auto p-4">
        <div className="flex flex-row items-center">
          <h3 className="text-base font-semibold flex-1">
            Choose Type of Photo
          </h3>
          <IoClose size={25} color="#000" onClick={() => onClose()} />
        </div>
        <div className="flex flex-col mt-1">
          {photoOptions.map((item) => (
            <button
              className="flex flex-row items-center gap-3 border-solid border-b-[1px] border-b-black/30 py-3 text-left"
              key={item.id}
              onClick={() =>
                setTakePhoto({
                  id: item.id,
                  title: item.title,
                })
              }
            >
              <div className="flex-1">
                <h3 className="text-base font-semibold">{item.name}</h3>
                <p className="text-sm font-normal">{item.description}</p>
              </div>
              <IoIosArrowForward size={25} color="#000" />
            </button>
          ))}
        </div>
      </div>

      {takePhoto?.id && (
        <TakePhoto
          title={takePhoto.title}
          onClose={() => setTakePhoto(null)}
          onCapturePhoto={(image) => {
            onCapturePhoto(takePhoto.id, image);
            setTakePhoto(null);
          }}
        />
      )}
    </div>
  );
};

export default CapturePhoto;
