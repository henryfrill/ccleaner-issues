import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { NAV_ITEMS, PHONE_NUMBER, DISPLAY_PHONE_NUMBER } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Logo />

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-darkText hover:text-piriformBlue focus:outline-none focus:text-piriformBlue"
            aria-label="Toggle navigation"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`text-base font-medium transition-colors duration-300 ${
                location.pathname === item.path
                  ? 'text-piriformBlue border-b-2 border-piriformBlue'
                  : 'text-neutralGray hover:text-piriformBlue'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="flex items-center px-4 py-2 bg-piriformGreen text-white rounded-full hover:bg-opacity-90 transition-colors duration-300 font-semibold text-sm shadow-md"
          >
            <svg
              className="h-4 w-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              ></path>
            </svg>
            {DISPLAY_PHONE_NUMBER}
          </a>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`md:hidden ${
          isOpen ? 'block' : 'hidden'
        } bg-white border-t border-gray-200`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={closeMenu}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300 ${
                location.pathname === item.path
                  ? 'bg-piriformBlue text-white'
                  : 'text-neutralGray hover:bg-gray-100 hover:text-piriformBlue'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`tel:${PHONE_NUMBER}`}
            onClick={closeMenu}
            className="block w-full text-center mt-4 px-3 py-2 bg-piriformGreen text-white rounded-md hover:bg-opacity-90 transition-colors duration-300 font-semibold text-sm shadow-md"
          >
            Call {DISPLAY_PHONE_NUMBER}
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;