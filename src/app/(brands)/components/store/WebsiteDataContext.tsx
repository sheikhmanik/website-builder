"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import axios from "axios";
import { notFound } from "next/navigation";

interface WebsiteDataContextType {
  data: any | null;
  loading: boolean;
  error: string | null;
}

const WebsiteDataContext = createContext<WebsiteDataContextType>({
  data: null,
  loading: true,
  error: null,
});

export const WebsiteDataProvider = ({
  children,
  brandslug,
}: {
  children: ReactNode;
  brandslug: string;
}) => {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchWebsiteData() {
    try {
      const slug = brandslug.replace("demo-", "");
      const res = await axios.post(
        brandslug.includes("demo-")
          ? "https://api.fuvii.com/website/draft/get"
          : "https://api.fuvii.com/website/content/get",
        {
          slug,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      setData(res.data); // storing all sections in context
    } catch (err: any) {
      setError(err.message || "Error fetching data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWebsiteData();
  }, [brandslug]);

  if (!loading && (!data || (data?.length ?? 0) == 0)) {
    return notFound();
  }

  return (
    <WebsiteDataContext.Provider value={{ data, loading, error }}>
      {children}
    </WebsiteDataContext.Provider>
  );
};

export function useWebsiteData() {
  return useContext(WebsiteDataContext);
}
