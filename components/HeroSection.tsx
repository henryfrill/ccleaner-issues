import React from 'react';
import { PHONE_NUMBER, DISPLAY_PHONE_NUMBER } from '../constants';

const HeroSection: React.FC = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat h-[500px] md:h-[600px] flex items-center justify-center text-center p-4"
      style={{ backgroundImage: `url(https://images.pexels.com/photos/5668875/pexels-photo-5668875.jpeg)` }}
      aria-label="Customer care team at work"
    >
      <div className="absolute inset-0 bg-darkText opacity-70"></div>
      <div className="relative z-10 text-white max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-6 drop-shadow-lg">
          Having trouble with CCleaner?
          <br />
          Call us now for instant support!
        </h1>
        <p className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 drop-shadow-lg">
          Customer Helpline:
        </p>
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="inline-block bg-piriformGreen text-white text-3xl sm:text-4xl md:text-5xl font-extrabold px-8 py-4 rounded-full shadow-lg hover:bg-piriformBlue transition-all duration-300 transform hover:scale-105 animate-pulse"
        >
          {DISPLAY_PHONE_NUMBER}
        </a>
        <p className="mt-8 text-lg sm:text-xl text-lightText">
          Available for USA clients experiencing CCleaner issues.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;