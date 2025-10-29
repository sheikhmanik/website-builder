import { FC } from "react";
import { IoIosStar } from "react-icons/io";
import { IoIosStarOutline } from "react-icons/io";

type Props = {
  size?: number;
  value?: number;
  enableRating?: boolean;
  onChangeRating?: (newRating: number) => void;
};

const StarRating: FC<Props> = ({
  size,
  value,
  enableRating,
  onChangeRating,
}) => {
  const updateRating = (newRating: number) => {
    if (enableRating) {
      onChangeRating?.(newRating);
    }
  };

  return (
    <div className="flex flex-row items-center">
      {(value ?? -1) >= 1 ? (
        <IoIosStar
          size={size ?? 24}
          className="text-yellow-400 cursor-pointer"
          onClick={() => (value == 1 ? updateRating(0) : updateRating(1))}
        />
      ) : (
        <IoIosStarOutline
          size={size ?? 22}
          className="text-black/50 cursor-pointer"
          onClick={() => updateRating(1)}
        />
      )}
      {(value ?? -1) >= 2 ? (
        <IoIosStar
          size={size ?? 24}
          className="text-yellow-400 cursor-pointer"
          onClick={() => (value == 2 ? updateRating(0) : updateRating(2))}
        />
      ) : (
        <IoIosStarOutline
          size={size ?? 22}
          className="text-black/50 cursor-pointer"
          onClick={() => updateRating(2)}
        />
      )}
      {(value ?? -1) >= 3 ? (
        <IoIosStar
          size={size ?? 24}
          className="text-yellow-400 cursor-pointer"
          onClick={() => (value == 3 ? updateRating(0) : updateRating(3))}
        />
      ) : (
        <IoIosStarOutline
          size={size ?? 22}
          className="text-black/50 cursor-pointer"
          onClick={() => updateRating(3)}
        />
      )}
      {(value ?? -1) >= 4 ? (
        <IoIosStar
          size={size ?? 24}
          className="text-yellow-400 cursor-pointer"
          onClick={() => (value == 4 ? updateRating(0) : updateRating(4))}
        />
      ) : (
        <IoIosStarOutline
          size={size ?? 22}
          className="text-black/50 cursor-pointer"
          onClick={() => updateRating(4)}
        />
      )}
      {(value ?? -1) >= 5 ? (
        <IoIosStar
          size={size ?? 24}
          className="text-yellow-400 cursor-pointer"
          onClick={() => (value == 5 ? updateRating(0) : updateRating(5))}
        />
      ) : (
        <IoIosStarOutline
          size={size ?? 22}
          className="text-black/50 cursor-pointer"
          onClick={() => updateRating(5)}
        />
      )}
    </div>
  );
};

export default StarRating;
