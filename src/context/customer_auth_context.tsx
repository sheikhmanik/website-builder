"use client";
import Login from "@/components/customer_login";
import {
  FC,
  ReactNode,
  useContext,
  useState,
  createContext,
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
} from "react";

type LoginAction = {
  popLogin: boolean;
  onCancel?: () => void;
  onComplete?: (userId: string) => void;
};

type Props = {
  userId: string | null;
  userName: string | null;
  token: string | null;
  setLogin: (id: string, name: string) => void;
  logout: (callback: () => void) => void;
  setPopupLogin: Dispatch<SetStateAction<LoginAction | null>>;
};

const LocalStateContext = createContext({} as Props);

const LocalStateProvider = LocalStateContext.Provider;

const CustomerContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [userId, setUserId] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>("Customer");
  const [popLogin, setPopupLogin] = useState<LoginAction | null>(null);

  useEffect(() => {
    const usrId = window.localStorage.getItem("userId");
    if (usrId) {
      setUserId(usrId);
      setToken(usrId);
    }
  }, []);

  useEffect(() => {
    if (userId) {
      const usrName = window.localStorage.getItem("name");
      if (usrName) {
        setUserName(usrName);
      }
    }
  }, [userId]);

  const logout = (callback: () => void) => {
    setUserId(null);
    setUserName(null);
    window.localStorage.removeItem("userId");
    window.localStorage.removeItem("name");
    callback();
  };

  const setLogin = (id: string, name: string) => {
    setUserId(id);
    setToken(id);
    setUserName(name);
    window.localStorage.setItem("userId", id);
    window.localStorage.setItem("name", name);
  };

  // const setLoginCallback = (callback: () => void) => {
  //   loginCallback.current = callback;
  // };

  return (
    <LocalStateProvider
      value={{ userId, userName, logout, setLogin, setPopupLogin, token }}
    >
      <>
        {children}
        {popLogin?.popLogin && (
          <Login
            onCancel={() => {
              popLogin?.onCancel?.();
              setPopupLogin(null);
            }}
            onComplete={(logUserId) => {
              setUserId(logUserId);
              popLogin?.onComplete?.(logUserId);
              setPopupLogin(null);
            }}
          />
        )}
      </>
    </LocalStateProvider>
  );
};

const useUser = () => useContext(LocalStateContext);

export { CustomerContextProvider, useUser };
