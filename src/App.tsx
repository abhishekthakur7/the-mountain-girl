import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ResinArt from "./pages/ResinArt";
import BespokeCandles from "./pages/BespokeCandles";
import CustomProcess from "./pages/CustomProcess";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onPageChange={setCurrentPage} />;
      case "resin-art":
        return <ResinArt />;
      case "bespoke-candles":
        return <BespokeCandles />;
      case "custom-process":
        return <CustomProcess />;
      case "contact":
        return <Contact />;
      case "gallery":
        return <Gallery />;
      default:
        return <Home onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/10 selection:text-primary">
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <main>
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
