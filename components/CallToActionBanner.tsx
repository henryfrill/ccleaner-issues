import React from 'react';
import { PHONE_NUMBER, DISPLAY_PHONE_NUMBER } from '../constants';

interface CallToActionBannerProps {
  message?: string;
}

const CallToActionBanner: React.FC<CallToActionBannerProps> = ({ message }) => {
  return (
    <section className="bg-piriformBlue text-white py-10 px-4 text-center shadow-lg">
      <div className="container mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          {message || 'Need immediate assistance with CCleaner?'}
        </h2>
        <p className="text-xl md:text-2xl mb-6">
          Our expert support team is just a call away.
        </p>
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="inline-block bg-piriformRed text-white text-2xl md:text-3xl font-extrabold px-8 py-4 rounded-full shadow-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
        >
          Call Now: {DISPLAY_PHONE_NUMBER}
        </a>
      </div>
    </section>
  );
};

export default CallToActionBanner;