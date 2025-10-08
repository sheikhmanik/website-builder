import MetaTags from "@/components/meta_tags";
import Blogs from "../../components/blog/Blogs";
import { fetchMetadata } from "../../components/store/fetchMeta";

export default async function BlogsPage({
  params,
}: {
  params: { brandslug: string };
}) {
  const navbarItems = await fetchMetadata(params.brandslug);
  const itemsArray = navbarItems?.find((s: any) => s.href === "/about") ?? {
    title: "",
    description: "",
    keywords: "",
  };
  const { title, description, keywords } = itemsArray;

  return (
    <>
      <MetaTags title={title} descrition={description} keywords={keywords} />
      <Blogs />
    </>
  );
}
