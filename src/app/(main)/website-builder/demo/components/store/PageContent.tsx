"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import axios from "axios";
import { debounce } from "lodash";

type HomepageSections = {
  blogs?: any[];
  commitment?: any;
  faq?: any[];
  aboutus?: any;
  menu?: any;
  testimonial?: any[];
  [key: string]: any;
};

type PageContentType = {
  homepage?: HomepageSections;
  about?: any;
  blog?: any;
  contact?: any;
  gallery?: any;
  map?: any;
  menu?: any;
  testimonial?: any;
  footer?: any;
  [key: string]: any;
};

type PageContentContextType = {
  content: PageContentType;
  updateSection: (
    page: keyof PageContentType,
    section: string,
    data: any
  ) => void;
};

const PageContentContext = createContext<PageContentContextType | undefined>(
  undefined
);

export const PageContentProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContent] = useState<PageContentType>({});

  const sendContentToAPI = async (payload: PageContentType) => {
    try {
      // transform content to array format
      const formattedPayload = Object.keys(payload).map((key) => ({
        sectionName: key,
        data: payload[key],
      }));

      // Save to website contect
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
    } catch (error: any) {
      console.error(
        "Error updating content:",
        error.response?.data || error.message
      );
    }
  };

  // const debouncedSendContent = useCallback(
  //   debounce(sendContentToAPI, 1000),
  //   []
  // );

  // // Whenever content changes, trigger API call
  // useEffect(() => {
  //   if (Object.keys(content).length > 0) {
  //     debouncedSendContent(content);
  //   }
  // }, [content, debouncedSendContent]);

  useEffect(() => {
    sendContentToAPI(content);
    console.log(content);
  }, [content]);

  // Function for child components to update
  const updateSection = (
    page: keyof PageContentType,
    section: string,
    data: any
  ) => {
    setContent((prev) => {
      const updated = {
        ...prev,
        [page]: {
          ...prev[page],
          [section]: data,
        },
      };
      return updated;
    });
  };

  return (
    <PageContentContext.Provider value={{ content, updateSection }}>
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
