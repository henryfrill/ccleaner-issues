import React from 'react';
import SeoMetadata from '../components/SeoMetadata';
import CallToActionBanner from '../components/CallToActionBanner';
import { NAV_ITEMS, COMPANY_NAME, PHONE_NUMBER, DISPLAY_PHONE_NUMBER } from '../constants';

const AboutPage: React.FC = () => {
  const aboutMeta = NAV_ITEMS[1];

  return (
    <>
      <SeoMetadata
        title={aboutMeta.metaTitle}
        description={aboutMeta.metaDescription}
      />
      <div className="container mx-auto px-4 py-12 md:py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-piriformBlue text-center mb-10">
          About {COMPANY_NAME}
        </h1>

        <section className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-darkText mb-6">Our Mission & Vision</h2>
          <p className="text-neutralGray text-lg leading-relaxed mb-4">
            At {COMPANY_NAME}, our mission is to empower CCleaner users across the USA
            by providing unparalleled live technical assistance. We envision a world where
            every user can leverage the full power of CCleaner without being hindered
            by technical difficulties. From Windows 10 compatibility to driver update issues,
            our goal is to offer swift, reliable, and friendly support that resolves your
            problems efficiently.
          </p>
          <p className="text-neutralGray text-lg leading-relaxed">
            We believe in making technology accessible and trouble-free for everyone.
            Our commitment is to be the trusted partner for all your CCleaner support needs.
          </p>
        </section>

        <section className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-darkText mb-6">Our Expertise</h2>
          <div className="flex flex-col md:flex-row items-center md:space-x-8">
            <div className="md:w-1/2 mb-6 md:mb-0">
              <img
                src="https://picsum.photos/id/83/800/600"
                alt="Our expert support team"
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div className="md:w-1/2">
              <p className="text-neutralGray text-lg leading-relaxed mb-4">
                Our team comprises highly skilled and certified technicians with extensive
                experience in PC optimization software, particularly Piriform CCleaner.
                We stay up-to-date with the latest versions, operating system updates (Windows 10, Windows 11),
                and common user challenges. This deep expertise allows us to quickly diagnose
                and effectively resolve a wide array of issues, from CCleaner not responding
                to complex registry errors.
              </p>
              <p className="text-neutralGray text-lg leading-relaxed">
                We pride ourselves on our problem-solving capabilities and our customer-first
                approach. When you call us, you're not just getting technical help; you're
                getting peace of mind from professionals who genuinely care about your digital well-being.
              </p>
              <p className="mt-6 text-xl font-semibold text-darkText">
                Got a question? Call our experts now!{' '}
                <a href={`tel:${PHONE_NUMBER}`} className="text-piriformGreen hover:underline">
                  {DISPLAY_PHONE_NUMBER}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl md:text-3xl font-bold text-darkText mb-6">Why Choose Us?</h2>
          <ul className="list-disc list-inside space-y-3 text-neutralGray text-lg leading-relaxed">
            <li><strong>Instant Live Support:</strong> Connect with a technician in real-time.</li>
            <li><strong>CCleaner Specialists:</strong> Our team focuses specifically on CCleaner-related challenges.</li>
            <li><strong>USA-Based Assistance:</strong> Local support for USA clients.</li>
            <li><strong>Comprehensive Solutions:</strong> From minor glitches to major software conflicts.</li>
            <li><strong>Customer Satisfaction:</strong> We strive for a 100% resolution rate and happy users.</li>
          </ul>
        </section>
      </div>
      <CallToActionBanner message="Ready for unparalleled CCleaner support?" />
    </>
  );
};

export default AboutPage;