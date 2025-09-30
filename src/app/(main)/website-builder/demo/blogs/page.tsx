import Blogs, { blogsMetadata } from "../components/blog/Blogs";
import { Metadata } from "next";

export const metadata: Metadata = blogsMetadata;

export default function BlogPage() {
  return (
    <Blogs />
  )
}
