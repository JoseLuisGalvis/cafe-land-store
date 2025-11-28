// src/components/Pastries.jsx
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import pastriesBg from "../assets/images/pastries-bg.avif";
import croissant1 from "../assets/images/croissant1.jpg";
import cheesecake1 from "../assets/images/cheesecake1.avif";
import brownie1 from "../assets/images/brownie1.jpeg";
import manzana1 from "../assets/images/manzana1.jpg";
import muffin1 from "../assets/images/muffin1.jpg";
import eclair1 from "../assets/images/eclair1.jpg";

const pastries = [
  {
    id: 1,
    name: "Croissant de Mantequilla",
    img: croissant1,
    desc: "Hojaldrado artesanal con mantequilla francesa.",
  },
  {
    id: 2,
    name: "Cheesecake de Frutos Rojos",
    img: cheesecake1,
    desc: "Suave queso crema con coulis de frutos del bosque.",
  },
  {
    id: 3,
    name: "Brownie de Chocolate",
    img: brownie1,
    desc: "Intenso chocolate belga, centro húmedo y nueces.",
  },
  {
    id: 4,
    name: "Tarta de Manzana",
    img: manzana1,
    desc: "Manzanas caramelizadas con canela sobre masa crujiente.",
  },
  {
    id: 5,
    name: "Muffin de Arándanos",
    img: muffin1,
    desc: "Esponjoso muffin con arándanos frescos.",
  },
  {
    id: 6,
    name: "Éclair de Vainilla",
    img: eclair1,
    desc: "Masa choux rellena de crema pastelera de vainilla.",
  },
];

export default function Pastries() {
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

    // ANIMACIÓN DE ENTRADA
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
      id="pastries"
      ref={sectionRef}
      className="min-vh-100 position-relative py-5 overflow-hidden"
    >
      <div
        ref={bgRef}
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: `linear-gradient(rgba(150,75,0,0.3), rgba(100,50,0,0.4)), url(${pastriesBg}) center/cover`,
          zIndex: -1,
        }}
      />

      <div className="container position-relative">
        <h2
          ref={titleRef}
          className="display-4 fw-bold text-white text-center mb-5"
        >
          Repostería Artesanal
        </h2>

        <div ref={gridRef} className="row g-4">
          {pastries.map((p) => (
            <div key={p.id} className="col-12 col-md-6 col-lg-4">
              <div
                className="card bg-dark text-white shadow-lg h-100 overflow-hidden"
                style={{ cursor: "pointer", transition: "transform 0.3s ease" }}
                onClick={() => handleShow(p)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  decoding="async"
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <h5
                    className="card-title fw-bold"
                    style={{ color: "#ff9966" }}
                  >
                    {p.name}
                  </h5>
                  <p className="card-text small">{p.desc}</p>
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
              <div
                className="modal-content bg-dark text-white"
                style={{ borderColor: "#ff9966" }}
              >
                <div
                  className="modal-header"
                  style={{ borderColor: "#ff9966" }}
                >
                  <h5 className="modal-title" style={{ color: "#ff9966" }}>
                    {active?.name}
                  </h5>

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
