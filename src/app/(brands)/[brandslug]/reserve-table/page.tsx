import BookaTable from "./components/book_table";

export default function Home() {
  // return (
  //   <div className="w-full h-dvh flex items-center justify-center">
  //     <p className="text-base font-semibold">Page under construction</p>
  //   </div>
  // );

  return (
    <div className="w-full sm:max-w-[50%] mx-auto">
      <BookaTable />
    </div>
  );
}
