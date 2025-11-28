// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger"; // ⬅️ AGREGAR

// Registrar TODOS los plugins acá, UNA SOLA VEZ
gsap.registerPlugin(ScrollToPlugin, ScrollTrigger); // ⬅️ AMBOS JUNTOS

// Importar CSS y JS de Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
