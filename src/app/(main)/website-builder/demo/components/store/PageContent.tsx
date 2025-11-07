"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import axios from "axios";
import { useWebsiteHistory } from "./websiteHistory";
import { isEqual } from "lodash";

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
    data: any,
  ) => void;
  homepageDataFetched: boolean;
  logoSize: number;
  setLogoSize: any;
};

const PageContentContext = createContext<PageContentContextType | undefined>(undefined);

export const PageContentProvider = ({ children }: { children: ReactNode }) => {

  const [content, setContent] = useState<PageContentType>({});
  const [logoSize, setLogoSize] = useState<number>(0);
  const { current, setSnapshot, setCurrentDirectly } = useWebsiteHistory();
  const [homepageDataFetched, setHomepageDataFetched] = useState(false);

  async function fetchHomepageData() {
    try {

      const slug = window.localStorage.getItem("website_slug");
      const res = await axios.post(
        "https://api.fuvii.com/website/draft/get", { slug }, {
          headers: { "Content-Type": "application/json" },
        }
      );

      const Data = res.data;
      if(Array.isArray(Data)) setContent(Data);
      console.log("✅ Fetched homepage data:", Data);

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
  }

  const sendContentToAPI = async (payload: PageContentType | any[]) => {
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
    } catch (error: any) {
      console.error(
        "❌ Error updating content:",
        error.response?.data || error.message
      );
    }
  };

  const updateSection = (
    page: keyof PageContentType,
    section: string,
    data: any
  ) => {

    const currentPage = Array.isArray(current)
    ? current.find((p) => p.sectionName === page)
    : null;

    const currentSectionData = currentPage?.data?.[section];
  
    if (JSON.stringify(currentSectionData) !== JSON.stringify(data)) {
      setCurrentDirectly((prevArray: any[]) => {
        const prev = Array.isArray(prevArray)
          ? [...prevArray]
          : Object.entries(prevArray || {}).map(([key, value]) => ({
              sectionName: key,
              data: value,
            }));
    
        const pageIndex = prev.findIndex((s) => s.sectionName === page);
        let updatedArray = [...prev];
    
        if (pageIndex !== -1) {
          const pageData = { ...updatedArray[pageIndex].data };
          updatedArray[pageIndex] = {
            ...updatedArray[pageIndex],
            data: {
              ...pageData,
              [section]: {
                ...pageData?.[section],
                ...data,
              },
            },
          };
        } else {
          updatedArray.push({
            sectionName: page,
            data: { [section]: data },
          });
        }
        setSnapshot(updatedArray);
        return updatedArray;
      });
    }
  };

  useEffect(() => {
    fetchHomepageData();
  }, []);

  useEffect(() => {
    if (homepageDataFetched && Array.isArray(content) && content.length > 0) {
      if (!isEqual(current, content)) {
        setSnapshot(content);
      }
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (homepageDataFetched && Array.isArray(current) && current.length > 0) {
        sendContentToAPI(current);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [current, homepageDataFetched]);

  return (
    <PageContentContext.Provider
      value={{
        content,
        updateSection,
        homepageDataFetched,
        logoSize,
        setLogoSize,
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
