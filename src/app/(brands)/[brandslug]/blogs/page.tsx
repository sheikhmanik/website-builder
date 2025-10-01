import MetaTags from "@/components/meta_tags";
import Blogs from "../../components/blog/Blogs";
import { fetchMetadata } from "../../components/store/fetchMeta";

export default async function BlogsPage() {

  const navbarItems = await fetchMetadata();
  const itemsArray = navbarItems.find((s: any) => s.href === "/blogs")
  const { title, description, keywords } = itemsArray;

  return (
    <>
      <MetaTags
        title={title}
        descrition={description}
        keywords={keywords}
      />
      <Blogs />
    </>
  );
}
