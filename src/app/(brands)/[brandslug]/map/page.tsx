import MetaTags from "@/components/meta_tags";
import Maps from "../../components/map/Maps";
import { fetchMetadata } from "../../components/store/fetchMeta";

export default async function Map({
  params,
}: {
  params: { brandslug: string };
}) {
  const navbarItems = await fetchMetadata(params.brandslug);
  const itemsArray = navbarItems?.find((s: any) => s.href === "/map") ?? {
    title: "",
    description: "",
    keywords: "",
  };
  const { title, description, keywords } = itemsArray;

  return (
    <>
      <MetaTags title={title} descrition={description} keywords={keywords} />
      <Maps />
    </>
  );
}
