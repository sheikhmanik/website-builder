"use client";
import Login from "../components/login";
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
  //setPopupLogin: Dispatch<SetStateAction<boolean>>;
  setPopupLogin: Dispatch<SetStateAction<LoginAction | null>>;
  loadCompleted: boolean;
  logout: (callback: () => void) => void;
};

const LocalStateContext = createContext({} as Props);

const LocalStateProvider = LocalStateContext.Provider;

const UserContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  //const [showLogin, setPopupLogin] = useState(false);
  const [loadCompleted, setLoadCompleted] = useState(false);
  const [popLogin, setPopupLogin] = useState<LoginAction | null>(null);
  //const loginCallback = useRef<() => void | null>(null);

  useEffect(() => {
    const usrId = window.localStorage.getItem("userId");
    if (usrId) {
      setUserId(usrId);
    }
    window.setTimeout(() => {
      setLoadCompleted(true);
    }, 100);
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

  // const setLoginCallback = (callback: () => void) => {
  //   loginCallback.current = callback;
  // };

  return (
    <LocalStateProvider
      value={{ userId, userName, loadCompleted, setPopupLogin, logout }}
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

export { UserContextProvider, useUser };
