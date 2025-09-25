import { FC, ReactNode } from "react";
import { IoClose } from "react-icons/io5";

type Props = {
  title?: string;
  showWindow: boolean;
  onCloseWindow: () => void;
  children: ReactNode;
};

const ModalWindow: FC<Props> = ({
  title,
  showWindow,
  onCloseWindow,
  children,
}) => {
  if (!showWindow) {
    return <div />;
  }

  return (
    <div
      className="fixed w-full h-screen left-0 top-0 bg-black/70 flex items-center justify-center z-50"
      onClick={() => onCloseWindow()}
    >
      <div
        className="w-[70%] min-h-[70%] bg-white rounded-md p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-row">
          <h2 className="flex-1 text-base font-semibold">{title}</h2>
          <button onClick={() => onCloseWindow()}>
            <IoClose size={25} color="#000" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default ModalWindow;
