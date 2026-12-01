import React from 'react';
import Nav from '../Components/Nav';
import About from '../Components/About';
import Services from '../Components/Services';
import Languages from '../Components/Languages';
import Projects from '../Components/Projects';
import Footer from '../Components/Footer';

const Home = () => {
  return (
    <div className="home">
      <Nav />
      <main>
        <About />
        <Services />
        <Languages />
        <Projects />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
