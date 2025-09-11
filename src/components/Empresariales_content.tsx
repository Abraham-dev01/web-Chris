import React from 'react';

const Empresariales_content = () => {
  return (
    <div className="v-light bg-gray-50">
      {/* Header */}
      <header className="header-architecture v-dark-head h-screen w-full relative overflow-hidden dsn-header-animation">
        <div className="box-img h-full w-full absolute top-0 right-0 before-z-index" data-dsn-grid="move-up" data-overlay="4">
          <img
            src="/Portfolio/Soluciones-empresariales-cover.jpg"
            alt="Soluciones Empresariales"
            className="object-cover w-full h-full"
          />
        </div>

        <div className="content h-full relative z-10 flex flex-col items-center justify-end pb-20">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl md:text-4xl font-bold uppercase text-center text-white">SOLUCIONES EMPRESARIALES</h3>
            <p className="sm-title-block uppercase mt-5 text-center max-w-3xl mx-auto text-justify text-white">
              En IMDR no solo diseñamos e instalamos tecnología: la operamos contigo. A través de nuestras soluciones empresariales, brindamos monitoreo, soporte y administración continua de tu infraestructura TI, con enfoque en disponibilidad, seguridad y eficiencia.
            </p>
          </div>
        </div>
        <div className="bg-overlay absolute inset-0 bg-black opacity-40"></div>
      </header>

      {/* About Section */}
      <section className="about-me section-margin text-center py-20 bg-white">
        <div className="container mx-auto px-4">
          <h6 className="sm-title-block uppercase body-color dsn-up"></h6>
          <h2 className="text-2xl md:text-3xl font-bold uppercase mt-5 dsn-fill text-gray-800">
            Servicios Gestionados para Empresas que No se Detienen.
            <br /><br />
            Más que infraestructura, acompañamiento estratégico.
          </h2>
        </div>
      </section>

      {/* Services Section */}
      <section className="dsn-service services-personal pb-20 mb-20 bg-gray-50 py-16">
        <div className="relative pb-4 mb-16 overflow-hidden text-center">
          <h2 className="text-xl md:text-2xl font-bold uppercase text-gray-700">
            Transforma tu infraestructura en un ecosistema vivo, vigilado y optimizado permanentemente
          </h2>
        </div>

        <div className="container mx-auto px-4">
          <div className="services-inner grid grid-cols-1 gap-8">
            
            {/* Service 1 */}
            <div className="service-item bg-white rounded-xl shadow-lg p-8 border-l-4 border-blue-600">
              <div className="flex flex-col">
                <div className="title-box flex items-center mb-6">
                  <div className="number text-2xl font-bold bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-5">1</div>
                  <h4 className="text-2xl font-bold uppercase text-gray-800">SOC (Security Operations Center)</h4>
                </div>

                <div className="content">
                  <p className="text-gray-600 mb-6 text-lg">
                    Supervisamos tu red 24/7 para detectar, analizar y mitigar amenazas de seguridad informática antes de que afecten tu operación.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Análisis de logs, SIEM y correlación de eventos.</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Gestión de incidentes y respuesta inmediata.</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Cumplimiento con políticas y normativas de seguridad.</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Modelos SOC nivel 1, 2 y 3.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 2 */}
            <div className="service-item bg-white rounded-xl shadow-lg p-8 border-l-4 border-purple-600">
              <div className="flex flex-col">
                <div className="title-box flex items-center mb-6">
                  <div className="number text-2xl font-bold bg-purple-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-5">2</div>
                  <h4 className="text-2xl font-bold uppercase text-gray-800">NOC (Network Operations Center)</h4>
                </div>

                <div className="content">
                  <p className="text-gray-600 mb-6 text-lg">
                    Gestionamos el rendimiento y disponibilidad de tus redes, servidores, enlaces y equipos clave, detectando fallas antes de que impacten.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Monitoreo proactivo 24/7.</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Alertamiento automatizado.</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Diagnóstico remoto y respuesta técnica.</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Escalamiento de soporte según SLA.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 3 */}
            <div className="service-item bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-600">
              <div className="flex flex-col">
                <div className="title-box flex items-center mb-6">
                  <div className="number text-2xl font-bold bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-5">3</div>
                  <h4 className="text-2xl font-bold uppercase text-gray-800">Monitoreo de Infraestructura</h4>
                </div>

                <div className="content">
                  <p className="text-gray-600 mb-6 text-lg">
                    Implementamos plataformas centralizadas para visualizar y controlar todos los componentes críticos de tu infraestructura:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Red (switches, routers, enlaces).</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Equipos de seguridad (firewalls, cámaras, control de acceso).</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Energía, clima, UPS.</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Servidores, almacenamiento y respaldo.</span>
                    </div>
                    <div className="flex items-start col-span-1 md:col-span-2">
                      <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
                      <span className="text-gray-700 mt-2">Incluye reportes automáticos y análisis predictivo.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service 4 */}
<div className="service-item bg-white rounded-xl shadow-lg p-8 border-l-4 border-yellow-500">
  <div className="flex flex-col">
    <div className="title-box flex items-center mb-6">
      <div className="number text-2xl font-bold bg-yellow-500 text-white rounded-full w-12 h-12 flex items-center justify-center mr-5">4</div>
      <h4 className="text-2xl font-bold uppercase text-gray-800">Mesa de Servicio (Help Desk)</h4>
    </div>

    <div className="content">
      <p className="text-gray-600 mb-6 text-lg">
        Ofrecemos atención multicanal con tiempos de respuesta definidos y personal técnico capacitado:
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Soporte técnico remoto nivel 1 y 2.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Gestión de tickets con seguimiento.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Atención vía portal, correo, teléfono o WhatsApp.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Enfoque en experiencia de usuario final.</span>
        </div>
      </div>
    </div>
  </div>
</div>

{/* Service 5 */}
<div className="service-item bg-white rounded-xl shadow-lg p-8 border-l-4 border-indigo-600">
  <div className="flex flex-col">
    <div className="title-box flex items-center mb-6">
      <div className="number text-2xl font-bold bg-indigo-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-5">5</div>
      <h4 className="text-2xl font-bold uppercase text-gray-800">Arrendamiento y Financiamiento</h4>
    </div>

    <div className="content">
      <p className="text-gray-600 mb-6 text-lg">
        Facilitamos el acceso a tecnología de última generación mediante esquemas de inversión flexible:
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Arrendamiento operativo o financiero.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Contratos por equipo, proyectos o servicios.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Modelos mensuales, anuales o a la medida.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Renovación tecnológica sin grandes desembolsos.</span>
        </div>
      </div>
    </div>
  </div>
</div>

{/* Service 6 */}
<div className="service-item bg-white rounded-xl shadow-lg p-8 border-l-4 border-pink-500">
  <div className="flex flex-col">
    <div className="title-box flex items-center mb-6">
      <div className="number text-2xl font-bold bg-pink-500 text-white rounded-full w-12 h-12 flex items-center justify-center mr-5">6</div>
      <h4 className="text-2xl font-bold uppercase text-gray-800">Beneficios para tu empresa</h4>
    </div>

    <div className="content">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Visibilidad completa de tu infraestructura.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Continuidad operativa 24/7.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Menor riesgo y respuesta rápida ante incidentes.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Ahorro en costos de soporte y recursos internos.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Flexibilidad financiera para crecer.</span>
        </div>
      </div>
    </div>
  </div>
</div>

{/* Service 7 */}
<div className="service-item bg-white rounded-xl shadow-lg p-8 border-l-4 border-teal-500">
  <div className="flex flex-col">
    <div className="title-box flex items-center mb-6">
      <div className="number text-2xl font-bold bg-teal-500 text-white rounded-full w-12 h-12 flex items-center justify-center mr-5">7</div>
      <h4 className="text-2xl font-bold uppercase text-gray-800">Diseño y Administración de Centros de Datos</h4>
    </div>

    <div className="content">
      <p className="text-gray-600 mb-6 text-lg">
        Desde micro data centers hasta cuartos de comunicaciones completos:
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Diseño arquitectónico y eléctrico.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Climatización, seguridad, energía, racks.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Administración y monitoreo.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Expansión, reubicación y mantenimiento.</span>
        </div>
      </div>
    </div>
  </div>
</div>

{/* Service 8 */}
<div className="service-item bg-white rounded-xl shadow-lg p-8 border-l-4 border-red-500">
  <div className="flex flex-col">
    <div className="title-box flex items-center mb-6">
      <div className="number text-2xl font-bold bg-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center mr-5">8</div>
      <h4 className="text-2xl font-bold uppercase text-gray-800">Beneficios de nuestras soluciones de infraestructura</h4>
    </div>

    <div className="content">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Alto rendimiento y disponibilidad.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Escalabilidad según el crecimiento del negocio.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Reducción de tiempos muertos y riesgos de falla.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Seguridad integrada desde el diseño.</span>
        </div>
        <div className="flex items-start">
          <span className="text-green-500 mr-3 mt-1 text-xl">✅</span>
          <span className="text-gray-700 mt-2">Cumplimiento normativo y trazabilidad técnica.</span>
        </div>
      </div>
    </div>
  </div>
</div>

          </div>
        </div>
      </section>

      {/* Resto del componente... */}
    </div>
  );
};

export default Empresariales_content;