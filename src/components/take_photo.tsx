import { FC, useRef } from "react";
import { IoClose } from "react-icons/io5";
import { FaCamera } from "react-icons/fa";
import { MdOutlineUploadFile } from "react-icons/md";

type Props = {
  title: string;
  onClose: () => void;
  onCapturePhoto: (image: any) => void;
};

const TakePhoto: FC<Props> = ({ onClose, onCapturePhoto, title }) => {
  const fileUploadRef = useRef<HTMLInputElement | null>(null);
  const photoCaptureRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Trigger on onCapturePhoto
      //const imageUrl = URL.createObjectURL(file);
      onCapturePhoto(file);
    }
  };

  return (
    <div className="fixed w-full h-full bg-black/50 left-0 top-0">
      <div className="w-full h-[70%] bg-white absolute left-0 bottom-0 overflow-auto p-4">
        <div className="flex flex-row items-center">
          <h3 className="text-base font-semibold flex-1">{title}</h3>
          <IoClose size={25} color="#000" onClick={() => onClose()} />
        </div>
        <div className="flex flex-row gap-5 mt-5">
          <button
            onClick={() => photoCaptureRef.current?.click()}
            className="flex-1 border-solid border-[1px] border-black/30 rounded-lg p-5 flex flex-col items-center gap-2"
          >
            <FaCamera size={60} color="#000" />
            <p className="text-base text-black">Capture a Photo</p>
          </button>
          <button
            onClick={() => fileUploadRef.current?.click()}
            className="flex-1 border-solid border-[1px] border-black/30 rounded-lg p-5 flex flex-col items-center gap-2"
          >
            <MdOutlineUploadFile size={60} color="#000" />
            <p className="text-base text-black">Upload from Phone</p>
          </button>
        </div>

        <input
          ref={fileUploadRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        <input
          ref={photoCaptureRef}
          type="file"
          accept="image/*"
          capture="environment" // "user" for front camera
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
      </div>
    </div>
  );
};

export default TakePhoto;
