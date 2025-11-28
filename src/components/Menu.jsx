// src/components/Menu.jsx
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

import productsBg from "../assets/images/products-cafe.jpg";
import menu1 from "../assets/images/menu1.webp";
import menu2 from "../assets/images/menu2.jpg";
import menu3 from "../assets/images/menu3.jpeg";
import menu4 from "../assets/images/menu4.jpg";
import menu5 from "../assets/images/menu5.jpeg";
import menu6 from "../assets/images/menu6.jpeg";

// Productos
const coffees = [
  {
    id: 1,
    name: "Mocha",
    img: menu1,
    desc: "Café puro, intenso y aromático.",
  },
  {
    id: 2,
    name: "Expresso",
    img: menu2,
    desc: "Espuma cremosa y sabor equilibrado.",
  },
  {
    id: 3,
    name: "Americano",
    img: menu3,
    desc: "Suave, con leche vaporizada.",
  },
  {
    id: 4,
    name: "Latte",
    img: menu4,
    desc: "Chocolate y café, el mejor abrazo.",
  },
  { id: 5, name: "Frappe", img: menu5, desc: "Bebida fría con hielo y crema." },
  {
    id: 6,
    name: "Cold Brew",
    img: menu6,
    desc: "Extracción en frío, 12 h de maceración.",
  },
];

export default function Menu() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);

  const [show, setShow] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    // Setear estado inicial
    gsap.set(titleRef.current, { opacity: 0, y: 50 });
    gsap.set(gridRef.current.children, { opacity: 0, y: 60 });

    // PARALLAX SUAVE (100% seguro)
    gsap.to(bgRef.current, {
      y: 0,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.7,
      },
    });

    // ANIMACIÓN DE ENTRADA CUANDO LA SECCIÓN ENTRA AL VIEWPORT
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    tl.to(titleRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power3.out",
    }).to(
      gridRef.current.children,
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
      },
      "-=0.3"
    );
  }, []);

  const handleShow = (item) => {
    setActive(item);
    setShow(true);
  };

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="min-vh-100 position-relative pt-5 overflow-hidden"
    >
      <div
        ref={bgRef}
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${productsBg}) center/cover`,
          zIndex: -1,
        }}
      />

      <div className="container position-relative">
        <div className="row">
          <div className="col text-center">
            <h2 ref={titleRef} className="display-4 fw-bold text-white mb-4">
              Nuestro Menú
            </h2>
          </div>
        </div>

        <div ref={gridRef} className="row g-4">
          {coffees.map((c) => (
            <div key={c.id} className="col-12 col-md-6 col-lg-4">
              <div
                className="card bg-dark text-white border-0 shadow-lg h-100 overflow-hidden"
                style={{ cursor: "pointer", transition: "transform 0.3s ease" }}
                onClick={() => handleShow(c)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  decoding="async"
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold text-warning">{c.name}</h5>
                  <p className="card-text small">{c.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {show && (
        <>
          <div
            className="modal-backdrop fade show"
            onClick={() => setShow(false)}
            style={{ zIndex: 1040 }}
          />

          <div
            className="modal fade show d-block"
            tabIndex="-1"
            style={{ zIndex: 1050 }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content bg-dark text-white border-warning">
                <div className="modal-header border-warning">
                  <h5 className="modal-title text-warning">{active?.name}</h5>
                  <button
                    className="btn-close btn-close-white"
                    onClick={() => setShow(false)}
                  />
                </div>

                <div className="modal-body p-0">
                  <img
                    src={active?.img}
                    alt={active?.name}
                    className="w-100"
                    style={{ maxHeight: "400px", objectFit: "cover" }}
                  />
                  <p className="p-4 mb-0 lead">{active?.desc}</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
