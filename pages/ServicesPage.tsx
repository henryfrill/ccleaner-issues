import React from 'react';
import SeoMetadata from '../components/SeoMetadata';
import CallToActionBanner from '../components/CallToActionBanner';
import { NAV_ITEMS, SERVICE_DETAILS, PHONE_NUMBER, DISPLAY_PHONE_NUMBER } from '../constants';

const ServicesPage: React.FC = () => {
  const servicesMeta = NAV_ITEMS[3];

  return (
    <>
      <SeoMetadata
        title={servicesMeta.metaTitle}
        description={servicesMeta.metaDescription}
      />
      <div className="container mx-auto px-4 py-12 md:py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-piriformBlue text-center mb-10">
          Our Comprehensive CCleaner Support Services
        </h1>

        <p className="text-lg md:text-xl text-neutralGray text-center max-w-4xl mx-auto mb-12">
          At Piriform CCleaner Live Assistance, we offer a full spectrum of support
          services designed to address every challenge you might encounter with your
          CCleaner software. Our expert technicians are ready to provide tailored
          solutions, ensuring your system runs smoothly and efficiently.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {SERVICE_DETAILS.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col"
            >
              <h3 className="text-2xl font-bold text-piriformBlue mb-4">{service.title}</h3>
              <p className="text-neutralGray text-lg flex-grow mb-6">{service.description}</p>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="mt-auto inline-block bg-piriformGreen text-white py-3 px-6 rounded-md font-semibold text-base hover:bg-piriformRed transition-colors duration-300 shadow-md text-center"
              >
                Get Support: {DISPLAY_PHONE_NUMBER}
              </a>
            </div>
          ))}
        </div>

        <section className="bg-lightGray p-8 rounded-lg shadow-md text-center">
          <h2 className="text-3xl font-bold text-darkText mb-4">
            Don't let CCleaner issues slow you down!
          </h2>
          <p className="text-xl text-neutralGray mb-6">
            Whether it's a minor glitch or a major software conflict, our team is equipped to help.
          </p>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="inline-block bg-piriformBlue text-white text-2xl font-extrabold px-8 py-4 rounded-full shadow-lg hover:bg-piriformRed transition-all duration-300 transform hover:scale-105"
          >
            Call Us Today: {DISPLAY_PHONE_NUMBER}
          </a>
        </section>
      </div>
      <CallToActionBanner message="Get the expert CCleaner support you deserve!" />
    </>
  );
};

export default ServicesPage;