import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Seo from "./components/Seo";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        try {
          document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
        } catch {
          // Ignore malformed or unsupported hash selectors.
        }
      }, 60);
      return () => clearTimeout(t);
    }
    window.scrollTo?.(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<><Seo page="home" /><Home /></>} />
          <Route path="/about" element={<><Seo page="about" /><About /></>} />
          <Route path="/services" element={<><Seo page="services" /><Services /></>} />
          <Route path="/contact" element={<><Seo page="contact" /><Contact /></>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}