import React from 'react';

const Projects = () => {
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

  return (
    <section id="projects" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Check out some of our recent work that helped our clients achieve their business goals.
          </p>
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