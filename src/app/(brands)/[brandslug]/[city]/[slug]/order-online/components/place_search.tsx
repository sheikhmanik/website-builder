import { getPlaceDetails, searchPlace } from "../api";
import { FC, useEffect, useRef, useState } from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import { IoClose } from "react-icons/io5";

type Props = {
  onSelectItem: (lat: number, lng: number) => void;
  onClose: () => void;
};

const LocationSearchPopup: FC<Props> = ({ onClose, onSelectItem }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<
    {
      description: string;
      place_id: string;
    }[]
  >([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const sessionToken = useRef(
    [...Array(24)].map(() => Math.random().toString(36)[2]).join("")
  );

  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setResults([]);
      return;
    }

    // Debounce logic
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      const resp = await searchPlace({
        input: query.trim(),
        sessiontoken: sessionToken.current,
      });
      if (resp.status == "OK") {
        setResults(resp.predictions);
      }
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
            placeholder="Search location"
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
            key={item.place_id}
            className="flex flex-col cursor-pointer border-solid border-b-[1px] border-b-black/30 rounded-md px-4 py-3 text-left"
            onClick={async () => {
              const resp = await getPlaceDetails({
                place_id: item.place_id,
                sessiontoken: sessionToken.current,
              });
              if (resp.status == "OK") {
                onSelectItem(
                  resp.result.geometry.location.lat,
                  resp.result.geometry.location.lng
                );
              }
              //onSelectItem(item);
            }}
          >
            <h2 className="text-base font-normal">{item.description}</h2>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LocationSearchPopup;
