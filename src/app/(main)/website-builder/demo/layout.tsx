import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import { PageContentProvider } from "./components/store/PageContent";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PageContentProvider>
      <div className="w-full mx-auto">
        <Header />
        <Navbar />
        {children}
        <Footer />
      </div>
    </PageContentProvider>
  )
}
