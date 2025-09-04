import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-none fixed w-full z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-3xl font-bold text-blue-800">
              <img src="../Header/Header-cover.png" alt="Logo" className="w-40 object-contain" />
            </span>
            {/* <span className="text-1xl font-light text-gray-700">SOLUCIONES INFORMÁTICAS</span> */}
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 text-center align-middle">
            <a href="#servicios" className="text-white hover:text-red-800 transition font-medium">INICIO</a>
            <a href="#acerca" className="text-white hover:text-red-800 transition font-medium">IMDR</a>
            <a href="#trabajo" className="text-white hover:text-red-800 transition font-medium">SERVICIOS</a>
            <a href="#sostenibilidad" className="text-white hover:text-red-800 transition font-medium">RECURSOS</a>
            <a href="#datacenters" className="text-white hover:text-red-800 transition font-medium">CONTACTO</a>
          </nav>
          
          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white">
            <a href="#servicios" className="block py-3 px-4 text-gray-700 font-medium">SERVICIOS</a>
            <a href="#acerca" className="block py-3 px-4 text-gray-700 font-medium">ACERCA DE</a>
            <a href="#trabajo" className="block py-3 px-4 text-gray-700 font-medium">NUESTRO TRABAJO</a>
            <a href="#sostenibilidad" className="block py-3 px-4 text-gray-700 font-medium">SOSTENIBILIDAD</a>
            <a href="#datacenters" className="block py-3 px-4 text-gray-700 font-medium">DATA CENTERS</a>
            <div className="flex items-center py-3 px-4 text-gray-700 font-medium">
              <span className="mr-1">ES</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <a href="#contacto" className="block py-3 px-4 bg-blue-800 text-white font-medium mx-4 rounded text-center">CONTACTO</a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;