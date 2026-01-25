import React from 'react';
import Navbar from '../components/CoreUI/Navbar';
import Hero from '../components/CoreUI/Hero';
import Features from '../components/CoreUI/Features';
import HowItWorks from '../components/CoreUI/HowItWorks';
import Testimonials from '../components/CoreUI/Testimonials';
import Footer from '../components/CoreUI/Footer';

const WelcomeUI = () => {

  return (
    <div>

      <Navbar/>

      <Hero/>

      <Features/>

      <HowItWorks/>

      <Testimonials/>

      <Footer/>
      
    </div>
  );
};

export default WelcomeUI;
