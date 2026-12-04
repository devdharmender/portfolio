import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import "./assets/css/index.css";
import Header from "@/pages/Header/Header";
import Footer from "@/pages/Footer/Footer";
import Home from "@/pages/Home/Home";
import Skills from "@/pages/Skills/Skills";
import Experience from "@/pages/Experience/Experience";
import Projects from "@/pages/Projects/Projects";
import Education from "@/pages/Education/Education";
import Contact from "@/pages/Contact/Contact";
import NotFound from "@/pages/NotFound/NotFound";
import { navLinks, profile } from "@/data/portfolio";

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const page = navLinks.find((link) => link.path === pathname);
    document.title =
      pathname === "/"
        ? `${profile.name} | ${profile.role}`
        : `${page?.label ?? "Page not found"} | ${profile.name}`;
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only rounded-lg bg-accent text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/skills" element={<Skills standalone />} />
          <Route path="/experience" element={<Experience standalone />} />
          <Route path="/projects" element={<Projects standalone />} />
          <Route path="/education" element={<Education standalone />} />
          <Route path="/contact" element={<Contact standalone />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  );
}
