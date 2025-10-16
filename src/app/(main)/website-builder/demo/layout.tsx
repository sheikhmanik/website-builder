import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import { PageContentProvider } from "./components/store/PageContent";
import { FontProvider } from "./components/store/FontContext";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <PageContentProvider>
      <FontProvider>
        <div className="w-full mx-auto">
          <Header />
          <Navbar />          
          {children}
          <Footer />
        </div>
      </FontProvider>
    </PageContentProvider>
  )
}
