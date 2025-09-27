"use client";
import BookaTable from "@/components/book_table";

export default function BookTableBuilderDemo() {
  return (
    <div className="w-full bg-white">
      <div className="w-[94%] sm:max-w-[50%] mx-auto">
        <BookaTable onClose={() => {}} />
      </div>
    </div>
  );
}
