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
  homepageDataFetched: boolean;
  homepageData: any;
  homepageSections: any;
  navbarData: any;
  logoSize: number;
  setLogoSize: any;
  footerData: any;
};

const PageContentContext = createContext<PageContentContextType | undefined>(
  undefined
);

export const PageContentProvider = ({ children }: { children: ReactNode }) => {

  const { setSnapshot } = useWebsiteHistory();
  
  const [content, setContent] = useState<PageContentType>({});
  const [homepageData, setHomePageData] = useState();
  const [homepageSections, setHomepageSections] = useState();
  const [navbarData, setNavbarData] = useState();
  const [logoSize, setLogoSize] = useState<number>(0);
  const [footerData, setFooterData] = useState();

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

  useEffect(() => {
    const timer = setTimeout(() => {
      sendContentToAPI(content);
    }, 1000);
    return () => clearTimeout(timer);
  }, [content]);

  const [homepageDataFetched, setHomepageDataFetched] = useState(false);

  async function fetchHomepageData() {
    try {

      const slug = window.localStorage.getItem("website_slug");
      const res = await axios.post(
        "https://api.fuvii.com/website/draft/get", { slug }, {
          headers: { "Content-Type": "application/json" },
        }
      );

      setSnapshot(res.data);

      const homepageDataFromDB = res.data?.find( (section: any) => section.sectionName === "homepage" );
      if (homepageDataFromDB) {setHomePageData(homepageDataFromDB)}

      const homepageSections = res.data?.find((section: any) => section.sectionName === "homepageSectionsOrder");
      const sectionOrder = homepageSections?.data?.sections;
      if (sectionOrder) {setHomepageSections(sectionOrder.sections)}

      const navbar = res.data?.find((section: any) => section.sectionName === "navbar");
      const navbarInfo = navbar?.data?.navbarData;
      if (navbarInfo) { setNavbarData(navbarInfo) }
      console.log(navbarInfo);
      
      const footer = res.data?.find((section: any) => section.sectionName === "footer");
      const footerInfo = footer?.data?.footerData;
      if (footerInfo) { setFooterData(footerInfo) }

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

  useEffect(() => {
    fetchHomepageData();
  }, [])

  // const updateSection = (
  //   page: keyof PageContentType,
  //   section: string,
  //   data: any
  // ) => {
  //   setContent((prev) => {
  //     const updated = {
  //       ...prev,
  //       [page]: {
  //         ...prev[page],
  //         [section]: data,
  //       },
  //     };
  //     return updated;
  //   });
  // };

  const updateSection = (
    page: keyof PageContentType,
    section: string,
    data: any
  ) => {
    setContent((prev) => ({
      ...prev,
      [page]: {
        ...prev[page],
        [section]: {
          ...prev[page]?.[section],
          ...data, // merge instead of replace
        },
      },
    }));
    setSnapshot(content);
  };

  return (
    <PageContentContext.Provider value={{ content, updateSection, homepageData, homepageDataFetched, homepageSections, navbarData, logoSize, setLogoSize, footerData }}>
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
