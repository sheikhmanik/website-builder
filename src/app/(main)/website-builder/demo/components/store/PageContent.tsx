"use client";

import axios from "axios";
import { isEqual } from "lodash";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type PageSection = {
  sectionName: string;
  data: any;
};

type PageContentContextType = {
  current: PageSection[];
  updateSection: (page: string, section: string, data: any) => void;
  homepageDataFetched: boolean;
  logoSize: number;
  setLogoSize: any;
  undo: () => void;
  redo: () => void;
  previewMode: "normal" | "desktop" | "tablet" | "mobile";
  setPreviewMode: (mode: "normal" | "desktop" | "tablet" | "mobile") => void;
};

const PageContentContext = createContext<PageContentContextType | undefined>(undefined);

export const PageContentProvider = ({ children }: { children: ReactNode }) => {

  const [current, setCurrent] = useState<PageSection[]>([]);
  const [history, setHistory] = useState<PageSection[][]>([]);
  const [future, setFuture] = useState<PageSection[][]>([]);
  const [logoSize, setLogoSize] = useState<number>(0);
  const [homepageDataFetched, setHomepageDataFetched] = useState(false);
  const [previewMode, setPreviewMode] = useState<"normal" | "desktop" | "tablet" | "mobile">("normal");

  async function fetchHomepageData() {
    try {

      const slug = window.localStorage.getItem("website_slug");
      const res = await axios.post(
        "https://api.fuvii.com/website/draft/get", { slug }, {
          headers: { "Content-Type": "application/json" },
        }
      );

      const DATA = res.data;
      if(Array.isArray(DATA) && DATA.length > 0) setCurrent(DATA);

    } catch (error: any) {
      if (error.response) {
        console.error(
          "Error fetching data:",
          `Status: ${error.response.status}, Response:`,
          error.response.data
        );
      } else {
        console.error("Error fetching data:", error.message);
      }
    } finally {
      setHomepageDataFetched(true);
    }
  };

  const sendContentToAPI = async (payload: any[]) => {
    try {
      // Handle array or object input
      const formattedPayload = Array.isArray(payload)
        ? payload.map((item) => ({
            sectionName: item.sectionName,
            data: item.data,
          }))
        : Object.keys(payload).map((key) => ({
            sectionName: key,
            data: payload[key],
          }));
  
      let slug = window.localStorage.getItem("website_slug");
      if (!slug) {
        slug = `website-${new Date().getTime()}`;
        window.localStorage.setItem("website_slug", slug);
      }
  
      const res = await axios.post(
        "https://api.fuvii.com/website/content/update",
        { content: formattedPayload, slug },
        { headers: { "Content-Type": "application/json" } }
      );
      console.log(formattedPayload);
    } catch (error: any) {
      console.error(
        "❌ Error updating content:",
        error.response?.data || error.message
      );
    }
  };

  const updateSection = (page: string, section: string, data: any) => {
    setHistory((prev) => [...prev, current]);  
    setCurrent((prev) => {
      const updated = prev.map((item) =>
        item.sectionName === page
          ? {
              ...item,
              data: {
                ...item.data,
                [section]: {
                  ...item.data?.[section],
                  ...data,
                },
              },
            }
          : item
      );
  
      // if the section doesn't exist yet, push a new one
      if (!updated.find((item) => item.sectionName === page)) {
        updated.push({
          sectionName: page,
          data: { [section]: data },
        });
      }
  
      if (isEqual(prev, updated)) return prev;
      return updated;
    });
  };

  const undo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setFuture((prev) => [current, ...prev]);
    setCurrent(previous);
  };
  
  const redo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture((prev) => prev.slice(1));
    setHistory((prev) => [...prev, current]);
    setCurrent(next);
  };

  useEffect(() => {
    fetchHomepageData();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (homepageDataFetched && Array.isArray(current) && current.length > 0) {
        sendContentToAPI(current);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [current]);

  return (
    <PageContentContext.Provider
      value={{
        current,
        updateSection,
        homepageDataFetched,
        logoSize,
        setLogoSize,
        undo,
        redo,
        previewMode,
        setPreviewMode,
      }}
    >
      {children}
    </PageContentContext.Provider>
  );
};

export const usePageContent = () => {
  const context = useContext(PageContentContext);
  if (!context) {
    throw new Error("usePageContent must be used within a PageContentProvider");
  }
  return context;
};
