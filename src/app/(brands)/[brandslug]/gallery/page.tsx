import MetaTags from "@/components/meta_tags";
import Gallery from "../../components/gallery/Galleries";
import { fetchMetadata } from "../../components/store/fetchMeta";

export default async function Contact() {

  const navbarItems = await fetchMetadata();
  const itemsArray = navbarItems.find((s: any) => s.href === "/gallery")
  const { title, description, keywords } = itemsArray;

  return (
    <>
      <MetaTags
        title={title}
        descrition={description}
        keywords={keywords}
      />
      <Gallery />
    </>
  )
}
