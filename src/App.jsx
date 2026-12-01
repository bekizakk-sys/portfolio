import { useCallback, useState } from "react";

import Preloader from "./components/preloader/Preloader";
import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Services from "./components/services/Services";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import Experience from "./components/experience/Experience";

import useSmoothScroll from "./hooks/useSmoothScroll";

import "./App.css";

function App() {
  const [loading, setLoading] = useState(() => {
    try {
      return sessionStorage.getItem("introSeen") !== "true";
    } catch {
      return true;
    }
  });

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem("introSeen", "true");
    } catch {
      // Continue if session storage is unavailable.
    }

    setLoading(false);
  }, []);

  useSmoothScroll(!loading);

  return (
    <>
      {loading && (
        <Preloader onComplete={handleIntroComplete} />
      )}

      <div
        className="website"
        inert={loading ? true : undefined}
      >
        <Experience ready={!loading} />

        <Navbar ready={!loading} />

        <main className="portfolio">
          <Hero ready={!loading} />

          <About />

          <Skills />

          <Projects />

          <Services />

          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;