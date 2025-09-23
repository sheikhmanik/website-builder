import React, { FC, ReactNode } from "react";
import { FaRegEdit } from "react-icons/fa";

type Props = {
  children: ReactNode;
  onEdit: () => void;
};

const EditableWrapper: FC<Props> = ({ children, onEdit }) => {
  return (
    <div className="relative group inline-block rounded-xs hover:outline-dashed hover:outline-[2px] hover:hover:outline-red-500 hover:outline-offset-4 w-fit">
      {children}
      <button
        onClick={onEdit}
        className="
          absolute top-1/2 left-1/2 
          -translate-x-1/2 -translate-y-1/2 bg-white px-2 py-1 rounded-md border-solid border-blue-500 border-[1px]
          opacity-0 group-hover:opacity-100 transition cursor-pointer
        "
      >
        <FaRegEdit size={20} className="text-blue-600" />
      </button>
    </div>
  );
};

export default EditableWrapper;
