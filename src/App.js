import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Services from './sections/Services';
import Publications from './sections/Publications';
import Portfolio from './sections/Portfolio';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Services />
      <Publications />
      <Portfolio />
      <Contact />
    </div>
  );
}
