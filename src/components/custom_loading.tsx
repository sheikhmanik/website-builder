import { FC } from "react";

type Props = {
  className?: string;
};

const CustomLoading: FC<Props> = ({ className }) => {
  return (
    <div
      className={`${
        className ?? "w-8 h-8"
      } border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin`}
    ></div>
  );
};

export default CustomLoading;
