import Footer from "./components/Footer";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import { PageContentProvider } from "./components/store/PageContent";
import { FontProvider } from "./components/store/FontContext";
import { ThemeProvider } from "./components/store/ThemeContext";
import ScrollToTopButton from "./components/ui/ScrollToTopButton";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <PageContentProvider>
      <FontProvider>
        <ThemeProvider>
          <div className="w-full mx-auto">
            <Header />
            <Navbar />          
            {children}
            <Footer />
            <ScrollToTopButton/>
          </div>
        </ThemeProvider>
      </FontProvider>
    </PageContentProvider>
  )
}
