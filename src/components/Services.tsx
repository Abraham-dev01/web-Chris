import React, { useState, useEffect } from "react";

const Services: React.FC = () => {
  const slides = [
    {
      image: "/Portfolio/Soluciones-empresariales-cover.jpg",
      title: "SOLUCIONES EMPRESARIALES",
      description:
        "Centros de datos con los más altos estándares de seguridad y eficiencia",
      link: "/Empresariales_content"
    },
    {
      image: "/Portfolio/Soluciones-avanzadas-cover.png",
      title: "SOLUCIONES AVANZADAS",
      description: "Conectamos tu negocio con el mundo, de manera segura y eficiente",
    },
    {
      image: "/Portfolio/Infraestructura-inteligente-cover.png",
      title: "INFRAESTRUCTURA INTELIGENTE",
      description: "Tecnología verde para un futuro digital sostenible",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const slideCount = slides.length;

  return (
    
    <section className="relative h-screen flex items-center justify-center overflow-hidden">

      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 mb-130 mt-16">
        <h2 className="text-4xl md:text-6xl font-bold text-white text-left ml-15">
          NUESTROS SERVICIOS
        </h2>
        <div className="w-80 h-1 bg-gray-400 ml-15 mt-4"></div>
      </div>
      
      {/* Carrusel principal */}
      <div className="absolute inset-0 z-0 w-full h-full overflow-hidden">
        <div
          className="flex w-full h-full transition-transform duration-700"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="w-full h-full flex-shrink-0 relative">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60"></div>

              {/* Texto del slide, dentro del mismo contenedor que la imagen */}
              <div className="absolute top-5/7 left-0 transform -translate-y-1/2 ml-4 ml-50 max-w-3xl text-white">
                <h1 className="text-4xl md:text-4xl font-bold mb-4 leading-tight">
                  {slide.title.split(" ").map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </h1>
                <p className="text-xl md:text-2xl">{slide.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Indicadores */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Flechas de navegación */}
      <button
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 text-white/80 hover:text-white p-2"
        onClick={() =>
          setCurrentSlide((currentSlide - 1 + slideCount) % slideCount)
        }
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 text-white/80 hover:text-white p-2"
        onClick={() => setCurrentSlide((currentSlide + 1) % slideCount)}
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </section>
  );
};

export default Services;
