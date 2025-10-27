import { FC, useEffect, useRef, useState } from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import { IoClose } from "react-icons/io5";

type SearchItem = {
  value: string;
  text: string;
};

type Props = {
  items: SearchItem[];
  onSelectItem: (item: SearchItem) => void;
  onClose: () => void;
  showAsPage?: boolean;
};

const CountryCodeSearchPopup: FC<Props> = ({
  items,
  onClose,
  onSelectItem,
  showAsPage,
}) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  //const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!query.trim() || query.trim().length < 1) {
      setResults(items);
      return;
    } else {
      setResults([
        ...items
          .filter((item) =>
            item.text.toLowerCase().includes(query.toLowerCase())
          )
          .sort(
            (a, b) =>
              a.text.toLowerCase().indexOf(query.toLowerCase()) -
              b.text.toLowerCase().indexOf(query.toLowerCase())
          ),
      ]);
    }
  }, [query]);

  return (
    <div
      className={
        showAsPage
          ? "w-full h-full flex flex-col bg-white absolute left-0 top-0 z-50"
          : "w-full h-dvh flex flex-col p-4 bg-white fixed left-0 top-0 z-50"
      }
    >
      <div className="flex flex-row items-center gap-4">
        <IoArrowBackOutline size={25} color="#000" onClick={() => onClose()} />
        <div className="flex-1 flex flex-row items-center border-solid border-[1px] border-black/30 rounded-md">
          <input
            type="text"
            value={query || ""}
            onChange={(e) => setQuery(e.target.value)}
            ref={inputRef}
            autoFocus
            placeholder="Search country codes"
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
        {results.map((item, idx) => (
          <button
            key={idx}
            className="flex flex-col cursor-pointer border-solid border-b-[1px] border-b-black/30 rounded-md px-4 py-3 text-left"
            onClick={() => onSelectItem(item)}
          >
            <h2 className="text-base font-normal">{item.text}</h2>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CountryCodeSearchPopup;
