import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Articles from "./components/Articles";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import ScrollProgress from "./components/ScrollProgress";
import { useRef } from "react";
import { useSiteAnimations } from "./hooks/useSiteAnimations";

export default function App() {

  const app = useRef(null);
  useSiteAnimations(app);

  return (
    <main className="bg-[#131517] text-[#cdcdcd] font-mono scroll-smooth">
      <div ref={app}>
        <ScrollProgress />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Articles />
        <Resume />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}

