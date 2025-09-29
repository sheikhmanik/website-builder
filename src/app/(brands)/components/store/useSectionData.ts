import { useWebsiteData } from "./WebsiteDataContext";

export function useSectionData(sectionKey: string) {
  
  const { data, loading } = useWebsiteData();

  const homepage = data.find((s: any) => s.sectionName === "homepage");
  const sectionData = homepage?.data?.[sectionKey];

  return { loading, ...sectionData };
}