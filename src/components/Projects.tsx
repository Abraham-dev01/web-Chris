import React, { useState, useRef, useEffect } from 'react';

const Projects = () => {
  // Especifica el tipo HTMLDivElement para la referencia
  const videoRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [videoSize, setVideoSize] = useState(0.6); // Tamaño inicial (60% del contenedor)

  const projects = [
    {
      title: "E-commerce Platform",
      description: "A full-featured online store with inventory management and payment processing.",
      category: "Web Development"
    },
    {
      title: "Fitness Tracking App",
      description: "Mobile application for tracking workouts, nutrition, and health metrics.",
      category: "Mobile Development"
    },
    {
      title: "Enterprise Dashboard",
      description: "Analytics dashboard for visualizing business metrics and KPIs.",
      category: "Web Development"
    },
    {
      title: "IoT Smart Home System",
      description: "Connected device ecosystem for home automation and control.",
      category: "IoT Solutions"
    }
  ];

  // Efecto para detectar cuándo el video está visible y calcular el tamaño
  useEffect(() => {
    const handleScroll = () => {
      // Verifica que videoRef.current no sea null
      if (videoRef.current) {
        const rect = videoRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Calcular qué tan centrado está el elemento
        const elementCenter = rect.top + rect.height / 2;
        const windowCenter = windowHeight / 2;
        
        // Calcular la distancia desde el centro de la ventana
        const distanceFromCenter = Math.abs(windowCenter - elementCenter);
        
        // Calcular el ratio de visibilidad (0 cuando está en el centro, 1 cuando está en los bordes)
        const visibilityRatio = Math.min(1, distanceFromCenter / (windowHeight / 2));
        
        // Calcular el tamaño basado en la visibilidad (más grande cuando está más centrado)
        const newSize = 0.6 + (0.4 * (1 - visibilityRatio));
        
        setVideoSize(newSize);
        setIsVisible(rect.top < windowHeight && rect.bottom > 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Llamar inicialmente

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section id="projects" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">SOLUCIONES TECNOLÓGICAS PARA EMPRESAS</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Check out some of our recent work that helped our clients achieve their business goals.
          </p>
        </div>
        
        {/* Contenedor del video de YouTube */}
        <div 
          ref={videoRef}
          className="mb-16 transition-all duration-300 ease-out"
          style={{
            height: `${videoSize * 100}%`,
            width: `${videoSize * 100}%`,
            maxWidth: '100%',
            margin: '0 auto',
            transform: `scale(${isVisible ? 1 : 0.95})`,
            opacity: isVisible ? 1 : 0.8
          }}
        >
          <div className="relative w-full h-0 pb-[56.25%]"> {/* Relación de aspecto 16:9 */}
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg shadow-xl"
              src="https://www.youtube.com/embed/VuWG4L6Iosk?autoplay=0&mute=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500">Project image</span>
              </div>
              <div className="p-6">
                <span className="text-primary-600 text-sm font-medium">{project.category}</span>
                <h3 className="text-xl font-semibold text-gray-800 mt-2 mb-3">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="border border-primary-600 text-primary-600 hover:bg-primary-50 px-6 py-3 rounded-lg font-medium transition">
            View all projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;