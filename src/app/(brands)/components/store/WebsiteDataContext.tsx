"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import axios from "axios";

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

export const WebsiteDataProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchWebsiteData() {
    try {
      const res = await axios.post("https://api.fuvii.com/website/content/get", {
        headers: { "Content-Type": "application/json" },
      });
      setData(res.data); // storing all sections in context
    } catch (err: any) {
      setError(err.message || "Error fetching data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWebsiteData();
  }, []);

  return (
    <WebsiteDataContext.Provider value={{ data, loading, error }}>
      {children}
    </WebsiteDataContext.Provider>
  );
};

export function useWebsiteData() {
  return useContext(WebsiteDataContext);
}