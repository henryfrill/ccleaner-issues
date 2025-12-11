import React, { useState } from 'react';
import SeoMetadata from '../components/SeoMetadata';
import CallToActionBanner from '../components/CallToActionBanner';
import { NAV_ITEMS, COMPANY_NAME, PHONE_NUMBER, DISPLAY_PHONE_NUMBER, EMAIL_ADDRESS } from '../constants';

const ContactPage: React.FC = () => {
  const contactMeta = NAV_ITEMS[2];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiry: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend API.
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will get back to you soon.');
    setFormData({ name: '', email: '', inquiry: '' });
  };

  return (
    <>
      <SeoMetadata
        title={contactMeta.metaTitle}
        description={contactMeta.metaDescription}
      />
      <div className="container mx-auto px-4 py-12 md:py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-piriformBlue text-center mb-10">
          Contact Us for CCleaner Support
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Form */}
          <section className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl md:text-3xl font-bold text-darkText mb-6">Send Us an Inquiry</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-neutralGray text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-piriformBlue focus:border-transparent outline-none transition-all duration-300"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-neutralGray text-sm font-medium mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-piriformBlue focus:border-transparent outline-none transition-all duration-300"
                  placeholder="john.doe@example.com"
                />
              </div>
              <div>
                <label htmlFor="inquiry" className="block text-neutralGray text-sm font-medium mb-2">
                  Your Inquiry
                </label>
                <textarea
                  id="inquiry"
                  name="inquiry"
                  rows={5}
                  value={formData.inquiry}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-piriformBlue focus:border-transparent outline-none transition-all duration-300 resize-y"
                  placeholder="Please describe your CCleaner issue or question..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-piriformGreen text-white py-3 px-6 rounded-md font-semibold text-lg hover:bg-piriformBlue transition-colors duration-300 shadow-md"
              >
                Submit Inquiry
              </button>
            </form>
          </section>

          {/* Direct Support Info */}
          <section className="bg-lightGray p-8 rounded-lg shadow-md flex flex-col justify-center items-center text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-darkText mb-6">For Immediate Assistance</h2>
            <p className="text-neutralGray text-lg leading-relaxed mb-4">
              The fastest way to get help for your CCleaner issues is to call our
              dedicated customer helpline. Our expert technicians are standing by to
              provide live, step-by-step support.
            </p>
            <p className="text-piriformBlue text-xl md:text-2xl font-bold mb-3">
              We're here to help with:
            </p>
            <ul className="list-disc list-inside text-neutralGray text-md space-y-1 mb-6">
              <li>Windows 10/11 Compatibility</li>
              <li>Installation & Update Problems</li>
              <li>CCleaner Freezing or Not Responding</li>
              <li>Driver Update Issues</li>
              <li>General Troubleshooting</li>
            </ul>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-block bg-piriformGreen text-white text-2xl md:text-3xl font-extrabold px-8 py-4 rounded-full shadow-lg hover:bg-piriformRed transition-all duration-300 transform hover:scale-105"
            >
              Call Us Now: {DISPLAY_PHONE_NUMBER}
            </a>
            <p className="mt-6 text-neutralGray text-md">
              You can also reach us via email at{' '}
              <a href={`mailto:${EMAIL_ADDRESS}`} className="text-piriformBlue hover:underline">
                {EMAIL_ADDRESS}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
      <CallToActionBanner message="Experiencing a critical issue? Call us immediately!" />
    </>
  );
};

export default ContactPage;