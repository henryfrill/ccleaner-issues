import React from 'react';
import { Link } from 'react-router-dom';
import {
  PHONE_NUMBER,
  DISPLAY_PHONE_NUMBER,
  COMPANY_NAME,
  COMPANY_ADDRESS,
  EMAIL_ADDRESS,
  SOCIAL_LINKS,
  FOOTER_SITEMAP_LINKS,
  FOOTER_LEGAL_LINKS,
} from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-darkText text-lightText py-10 md:py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        {/* Company Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">{COMPANY_NAME}</h3>
          <p className="mb-2">{COMPANY_ADDRESS}</p>
          <p className="mb-2">
            Phone: <a href={`tel:${PHONE_NUMBER}`} className="hover:text-piriformBlue transition-colors duration-300">
              {DISPLAY_PHONE_NUMBER}
            </a>
          </p>
          <p className="mb-2">
            Email: <a href={`mailto:${EMAIL_ADDRESS}`} className="hover:text-piriformBlue transition-colors duration-300">
              {EMAIL_ADDRESS}
            </a>
          </p>
        </div>

        {/* Sitemap */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Sitemap</h3>
          <ul className="space-y-2">
            {FOOTER_SITEMAP_LINKS.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="hover:text-piriformBlue transition-colors duration-300">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Legal</h3>
          <ul className="space-y-2">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="hover:text-piriformBlue transition-colors duration-300">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4 mb-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow us on ${link.name}`}
                className="text-lightText hover:text-piriformBlue transition-colors duration-300"
              >
                <link.icon className="h-6 w-6" />
              </a>
            ))}
          </div>
          <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;