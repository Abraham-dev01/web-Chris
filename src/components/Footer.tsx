import React from 'react';
import FooterSocials from './Footersocials';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12 px-4 ">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between">
          <div className="mb-8 md:mb-0">
            <div className="flex items-center mb-4">
              <span className="ml-40 mr-40 mt-2 w-30">
                <img src="/Footer/Footer-light-cover.png" alt="" />
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="md:ml-15">
              <h4 className="text-lg font-semibold mb-4">LEGALES</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition">POLÍTICA DE CALIDAD</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">AVISO DE PRIVACIDAD</a></li>
              </ul>
            </div>
            
            <div className="max-w-70">
              <h4 className="text-lg font-semibold mb-4">IMDR INFO</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition"><b>Tel: </b> +52 442 800 1100</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition"><b>Dirección: </b>C. Héroe de Nacozari 25B, Centro, 76165 Santiago de Querétaro, Qro.</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition"><b>Email: </b>lmolano@imdr.com.mx</a></li>
              </ul>
            </div>
            
            <div className='ml-12'>
              <h4 className="text-lg font-semibold mb-4">REDES SOCIALES</h4>
              <FooterSocials/>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 text-left text-gray-400 ml-40">
          <p>IMDR © {new Date().getFullYear()} Soluciones informáticas.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
