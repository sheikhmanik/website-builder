"use client";
import Auth from "@/components/auth";
import Loading from "@/components/shimmer_loading";
import Signup from "@/components/signup";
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

const UserContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>("Customer");
  const [popLogin, setPopupLogin] = useState<LoginAction | null>(null);

  useEffect(() => {
    //const usrId = window.localStorage.getItem("userId");
    const usrId = window.localStorage.getItem("merchantId");
    if (usrId) {
      setUserId(usrId);
      setToken(usrId);
    }
    setLoading(false);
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
    //window.localStorage.removeItem("userId");
    window.localStorage.removeItem("merchantId");
    window.localStorage.removeItem("name");
    callback();
  };

  const setLogin = (id: string, name: string) => {
    setUserId(id);
    setToken(id);
    setUserName(name);
    //window.localStorage.setItem("userId", id);
    window.localStorage.setItem("merchantId", id);
    window.localStorage.setItem("name", name);
  };

  // const setLoginCallback = (callback: () => void) => {
  //   loginCallback.current = callback;
  // };

  if (loading) {
    return <Loading />;
  }

  return (
    <LocalStateProvider
      value={{ userId, userName, logout, setLogin, setPopupLogin, token }}
    >
      <>
        {children}
        {popLogin?.popLogin && (
          <Auth
            onClose={() => {
              popLogin.onCancel?.();
              setPopupLogin({
                popLogin: false,
              });
            }}
          />
        )}
      </>
    </LocalStateProvider>
  );
};

const useUser = () => useContext(LocalStateContext);

export { UserContextProvider, useUser };
