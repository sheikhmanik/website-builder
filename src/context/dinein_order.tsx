"use client";
import DineInOptions from "@/components/orderonline/dinein_options";
import {
  createContext,
  Dispatch,
  FC,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";

type PopupOptions = {
  showPopup: boolean;
  tableName: string;
  tableId?: string;
  restaurantId: string;
  brandId: string;
  onComplete: () => void;
};

type Props = {
  setDineinOptions: Dispatch<SetStateAction<PopupOptions | null>>;
};

const LocalStateContext = createContext({} as Props);

const LocalStateProvider = LocalStateContext.Provider;

const DineinContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [dineinOptions, setDineinOptions] = useState<PopupOptions | null>(null);

  return (
    <LocalStateProvider value={{ setDineinOptions }}>
      {children}
      {dineinOptions?.showPopup && (
        <DineInOptions
          {...{
            tableName: dineinOptions.tableName,
            restaurantId: dineinOptions.restaurantId,
            brandId: dineinOptions.brandId,
            onCancel: () => setDineinOptions(null),
            onComplete: () => {
              setDineinOptions(null);
              dineinOptions.onComplete?.();
            },
          }}
        />
      )}
    </LocalStateProvider>
  );
};

const useDineinOrder = () => useContext(LocalStateContext);

export { DineinContextProvider, useDineinOrder };
