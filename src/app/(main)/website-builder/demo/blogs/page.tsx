import Blogs from "../components/blog/Blogs";
import { Metadata } from "next";
import { blogsMetadata } from "../components/metadata/blog";

export const metadata: Metadata = blogsMetadata;

export default function BlogPage() {
  return (
    <Blogs />
  )
}
