import React from 'react';
import Nav from '../Components/Nav';
import About from '../Components/About';
import Languages from '../Components/Languages';
import Projects from '../Components/Projects';
import Footer from '../Components/Footer';

const Home = () => {
  return (
    <div className="home">
      <Nav />
      <main>
        <About />
        <Languages />
        <Projects />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
