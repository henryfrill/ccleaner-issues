import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_NAME } from '../constants';

const Logo: React.FC = () => {
  return (
    <Link to="/" className="flex items-center space-x-2 text-darkText hover:text-piriformBlue transition-colors duration-300">
      {/* Custom CCleaner-like icon */}
      <svg
        className="w-8 h-8 md:w-10 md:h-10 text-piriformBlue"
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
        <path fill="var(--tw-colors-piriformRed)" d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
        <path fill="var(--tw-colors-piriformBlue)" d="M14 10.43l-2.5-2.5-.5.5L12.07 11l-2.5 2.5.5.5L14 10.43z"/>
        <path fill="var(--tw-colors-piriformRed)" d="M10 13.57l2.5 2.5.5-.5L11.93 13l2.5-2.5-.5-.5L10 13.57z"/>
      </svg>
      <span className="font-bold text-lg md:text-xl whitespace-nowrap">
        {COMPANY_NAME}
      </span>
    </Link>
  );
};

export default Logo;