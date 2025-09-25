import MetaTags from "@/components/meta_tags";
import WebsiteBuilder from "@/components/website-builder/WebsiteBuilder";
import { PageContentProvider } from "./demo/components/store/PageContent";

export default function WebsiteBuilderPage() {
  return (
    <>
      <MetaTags
        title="SEO-Friendly Restaurant Website Builder – No Coding | Fuvii"
        descrition="Launch your branded restaurant site in minutes. SEO-optimized, mobile-friendly, hosting & SSL included. Start with Fuvii today"
        keywords="Free restaurant website builder, SEO website for restaurants, drag & drop restaurant site, mobile-friendly restaurant website builder"
      />
      <WebsiteBuilder />
    </>
  )
}
