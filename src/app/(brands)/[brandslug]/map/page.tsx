import MetaTags from "@/components/meta_tags";
import Maps from "../../components/map/Maps";
import { fetchMetadata } from "../../components/store/fetchMeta";

export default async function Map() {

  const navbarItems = await fetchMetadata();
  const itemArray = navbarItems.find((s: any) => s.href === "/map")
  const { title, description, keywords } = itemArray;
  
  return (
    <>
      <MetaTags
        title={title}
        descrition={description}
        keywords={keywords}
      />
      <Maps />
    </>
  )
}
