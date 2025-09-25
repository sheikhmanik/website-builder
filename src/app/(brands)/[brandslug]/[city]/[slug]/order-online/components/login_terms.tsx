"use client";
import { getServiceTerms } from "../api";
import { FC, useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";

type Props = {
  onClose: () => void;
};

const LoginTerms: FC<Props> = ({ onClose }) => {
  const [items, setItems] = useState<{ head?: string; text?: string }[]>([]);

  useEffect(() => {
    (async () => {
      const resp = await getServiceTerms();
      setItems(resp);
    })();
  }, []);

  return (
    <div className="fixed w-full h-dvh left-0 top-9 bg-black/50 z-50">
      <div className="absolute left-0 bottom-0 bg-white h-[80%] p-5 overflow-auto">
        <div className="flex flex-row items-center">
          <h2 className="flex-1 text-base font-semibold">
            Fuvii - Terms of Service
          </h2>
          <IoClose size={20} color="#000" onClick={() => onClose()} />
        </div>
        <div className="flex flex-col gap-4 mt-4">
          {items.map((item, idx) => (
            <div key={idx}>
              {item.head ? (
                <h3 className="text-base font-semibold">{item.head}</h3>
              ) : (
                <p className="text-sm">{item.text}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoginTerms;
