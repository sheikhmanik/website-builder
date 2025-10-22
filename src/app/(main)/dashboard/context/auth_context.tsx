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
import { validateApproval } from "../api";
import Loading from "@/components/shimmer_loading";
import AcocuntNotApproved from "../components/not_approved";

interface Props {
  token: string | null;
  logout: () => void;
}

const LocalStateContext = createContext({} as Props);

const LocalStateProvider = LocalStateContext.Provider;

const AuthContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [isApproved, setIsApproved] = useState<boolean>(false);

  const updateLogin = (userToken: string) => {
    //window.localStorage.setItem("userId", userToken);
    window.localStorage.setItem("merchantId", userToken);
    setToken(userToken);
  };

  const doCheckApprovalStatus = async () => {
    if (!token) return;
    const resp = await validateApproval(token);
    setIsApproved(resp);
    setLoading(false);
  };

  const logout = () => {
    window.localStorage.removeItem("merchantId");
    setToken(null);
  };

  useEffect(() => {
    const userToken = window.localStorage.getItem("merchantId");
    setToken(userToken);
    if (!userToken) setLoading(false);
  }, []);

  useEffect(() => {
    if (token) {
      doCheckApprovalStatus();
    }
  }, [token]);

  if (loading) {
    return (
      <>
        <Loading />
      </>
    );
  }

  if (!token) {
    return (
      <>
        <Login {...{ onLogin: updateLogin }} />
      </>
    );
  }

  if (token && !isApproved) {
    return (
      <>
        <AcocuntNotApproved />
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
