// src/App.jsx
import { useState, useEffect } from "react";
import gsap from "gsap";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Menu from "./components/Menu";
import ColdDrinks from "./components/ColdDrinks";
import Pastries from "./components/Pastries";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("dark") === "true"
  );

  useEffect(() => {
    localStorage.setItem("dark", dark);
    document.body.setAttribute("data-bs-theme", dark ? "dark" : "light");
  }, [dark]);

  // 🔹 Función centralizada
  const scrollToSection = (id) => {
    gsap.to(window, {
      duration: 1.2,
      scrollTo: { y: id, offsetY: 70 }, // altura navbar
      ease: "power3.inOut",
    });
  };

  useEffect(() => {
    window.addEventListener("load", () => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      <Navbar
        dark={dark}
        toggle={() => setDark((d) => !d)}
        scrollTo={scrollToSection}
      />
      <Hero />
      <AboutUs />
      <Menu />
      <ColdDrinks />
      <Pastries />
      <Contact />
      <Footer scrollTo={scrollToSection} />
    </>
  );
}
export default App;
