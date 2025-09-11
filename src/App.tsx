import React from 'react';
import Header from './components/Header';
import Inicio from './components/Inicio';
import Services from './components/Services';
import Empresariales_content from './components/Empresariales_content';
import Projects from './components/Projects';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="App">
      <Header />
      <Inicio />
      <Empresariales_content />
      <Services />
      <Projects />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;