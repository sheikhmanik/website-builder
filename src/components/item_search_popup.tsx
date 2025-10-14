import { searchItems, searchRestaurant } from "@/api";
import { HashtagSearchItem, RestaurantItem } from "@/types";
import { FC, useEffect, useRef, useState } from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import { IoClose } from "react-icons/io5";

type Props = {
  onSelectItem: (item: HashtagSearchItem) => void;
  onClose: () => void;
};

const ItemSearchPopup: FC<Props> = ({ onClose, onSelectItem }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<HashtagSearchItem[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setResults([]);
      return;
    }

    // Debounce logic
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      const resp = await searchItems(query.trim());
      setResults(resp);
    }, 500);

    // Cleanup function
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  return (
    <div className="w-full h-dvh flex flex-col p-4 bg-white fixed left-0 top-0 z-50">
      <div className="flex flex-row items-center gap-4">
        <IoArrowBackOutline size={25} color="#000" onClick={() => onClose()} />
        <div className="flex-1 flex flex-row items-center border-solid border-[1px] border-black/30 rounded-md">
          <input
            type="text"
            value={query || ""}
            onChange={(e) => setQuery(e.target.value)}
            ref={inputRef}
            autoFocus
            placeholder="Search menu items"
            className="text-sm font-normal flex-1 border-transparent px-3 py-2.5"
          />
          {query && (
            <IoClose
              size={18}
              color="#000"
              className="mr-3"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            />
          )}
        </div>
      </div>
      <div className="flex-1 flex flex-col overflow-auto mt-3">
        {results.map((item) => (
          <button
            key={item.id}
            className="flex flex-col cursor-pointer border-solid border-b-[1px] border-b-black/30 rounded-md px-4 py-3 text-left"
            onClick={() => onSelectItem(item)}
          >
            <h2 className="text-base font-normal">{item.name}</h2>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ItemSearchPopup;
