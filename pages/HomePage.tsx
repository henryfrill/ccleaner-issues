import React from 'react';
import HeroSection from '../components/HeroSection';
import CallToActionBanner from '../components/CallToActionBanner';
import SeoMetadata from '../components/SeoMetadata';
import { NAV_ITEMS, COMMON_PROBLEMS, PHONE_NUMBER, DISPLAY_PHONE_NUMBER } from '../constants';

const HomePage: React.FC = () => {
  const homeMeta = NAV_ITEMS[0]; // Assuming Home is the first item

  return (
    <>
      <SeoMetadata
        title={homeMeta.metaTitle}
        description={homeMeta.metaDescription}
      />
      <HeroSection />

      <section className="container mx-auto px-4 py-12 md:py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-piriformBlue mb-6">
          Your Go-To Solution for CCleaner Issues
        </h2>
        <p className="text-lg md:text-xl text-neutralGray max-w-3xl mx-auto mb-8">
          Welcome to Piriform CCleaner Live Assistance, your dedicated support center for all things CCleaner.
          We understand that even the best tools can sometimes present challenges. Our team of experts is
          here to provide prompt and professional assistance to USA clients, ensuring your CCleaner experience
          is always smooth and efficient.
        </p>
        <p className="text-xl md:text-2xl font-semibold text-darkText mb-10">
          Experiencing a problem? Don't troubleshoot alone!
          Call us now at{' '}
          <a href={`tel:${PHONE_NUMBER}`} className="text-piriformGreen hover:underline">
            {DISPLAY_PHONE_NUMBER}
          </a>{' '}
          for immediate help.
        </p>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-piriformBlue mb-10">
            Common CCleaner Problems We Solve
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COMMON_PROBLEMS.map((problem, index) => (
              <div
                key={index}
                className="bg-lightGray p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-darkText mb-3 flex items-center">
                  <svg className="w-6 h-6 mr-3 text-piriformRed" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                  </svg>
                  {problem}
                </h3>
                <p className="text-neutralGray">
                  Don't let these issues slow you down. Our specialists are ready to provide targeted solutions.
                </p>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="mt-4 inline-block text-piriformGreen hover:text-piriformBlue font-medium transition-colors duration-300"
                >
                  Get Help Now &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToActionBanner message="Ready for expert CCleaner support?" />
    </>
  );
};

export default HomePage;