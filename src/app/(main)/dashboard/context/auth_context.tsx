"use client";
import {
  createContext,
  FC,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import Login from "../components/login";

interface Props {
  token: string | null;
  logout: () => void;
}

const LocalStateContext = createContext({} as Props);

const LocalStateProvider = LocalStateContext.Provider;

const AuthContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);

  const updateLogin = (userToken: string) => {
    //window.localStorage.setItem("userId", userToken);
    window.localStorage.setItem("merchantId", userToken);
    setToken(userToken);
  };

  const logout = () => {
    window.localStorage.removeItem("merchantId");
    setToken(null);
  };

  useEffect(() => {
    const userToken = window.localStorage.getItem("merchantId");
    setToken(userToken);
  }, []);

  if (!token) {
    return (
      <>
        <Login {...{ onLogin: updateLogin }} />
      </>
    );
  }

  return (
    <LocalStateProvider value={{ token, logout }}>
      {children}
    </LocalStateProvider>
  );
};

const useAuth = () => useContext(LocalStateContext);

export { AuthContextProvider, useAuth };
