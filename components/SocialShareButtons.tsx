import React from 'react';

interface SocialShareButtonsProps {
  title: string;
  url: string;
}

export const FacebookIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M19 0H5a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5V5a5 5 0 00-5-5zm-2 7h-3V5h3V7zm3 4h-3v-2h3v2zm-3 2h3v-2h-3v2zm-3 0v-2h3v2zm-3-2v-2h3v2zm0 2v-2h3v2zm-3-2v-2h3v2zm0 2v-2h3v2zm-3-2v-2h3v2z"
      clipRule="evenodd"
    />
    <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z" />
    <path
      fillRule="evenodd"
      d="M13.468 12.001l-.001-.001C13.468 12.001 13 12 12.5 12c-1.933 0-3.5 1.567-3.5 3.5S10.567 19 12.5 19c1.933 0 3.5-1.567 3.5-3.5 0-.913-.347-1.742-.906-2.383L14 12.001z"
      clipRule="evenodd"
    />
    <path fill="white" d="M12 17.5c-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2-.895 2-2 2z" />
    <path
      fill="white"
      d="M17.5 12c.828 0 1.5.672 1.5 1.5v3c0 .828-.672 1.5-1.5 1.5h-12c-.828 0-1.5-.672-1.5-1.5v-3c0-.828.672-1.5 1.5-1.5h12zm-4 4.5h-2v-2h2v2z"
    />
    <path d="M14.5 9h-5a.5.5 0 00-.5.5v5c0 .276.224.5.5.5h5a.5.5 0 00.5-.5v-5a.5.5 0 00-.5-.5z" />
    <path fill="white" d="M13.5 13.5h-3v-3h3v3z" />
    <path d="M20.5 4a.5.5 0 00-.5-.5h-1.5a.5.5 0 00-.5.5v1.5a.5.5 0 00.5.5h1.5a.5.5 0 00.5-.5v-1.5z" />
    <path fill="white" d="M19.5 4.5h-1.5v-1.5h1.5v1.5z" />
    <path d="M18.5 7.5a.5.5 0 00-.5-.5h-1.5a.5.5 0 00-.5.5v1.5a.5.5 0 00.5.5h1.5a.5.5 0 00.5-.5v-1.5z" />
    <path fill="white" d="M17.5 8h-1.5v-1.5h1.5v1.5z" />
    <path d="M16.5 10.5a.5.5 0 00-.5-.5h-1.5a.5.5 0 00-.5.5v1.5a.5.5 0 00.5.5h1.5a.5.5 0 00.5-.5v-1.5z" />
    <path fill="white" d="M15.5 11h-1.5v-1.5h1.5v1.5z" />
    <path d="M14.5 13.5a.5.5 0 00-.5-.5h-1.5a.5.5 0 00-.5.5v1.5a.5.5 0 00.5.5h1.5a.5.5 0 00.5-.5v-1.5z" />
    <path fill="white" d="M13.5 14h-1.5v-1.5h1.5v1.5z" />
    <path d="M12.5 16.5a.5.5 0 00-.5-.5h-1.5a.5.5 0 00-.5.5v1.5a.5.5 0 00.5.5h1.5a.5.5 0 00.5-.5v-1.5z" />
    <path fill="white" d="M11.5 17h-1.5v-1.5h1.5v1.5z" />
    <path d="M10.5 19.5a.5.5 0 00-.5-.5h-1.5a.5.5 0 00-.5.5v1.5a.5.5 0 00.5.5h1.5a.5.5 0 00.5-.5v-1.5z" />
    <path fill="white" d="M9.5 20h-1.5v-1.5h1.5v1.5z" />
    <path d="M8.5 22.5a.5.5 0 00-.5-.5h-1.5a.5.5 0 00-.5.5v1.5a.5.5 0 00.5.5h1.5a.5.5 0 00.5-.5v-1.5z" />
    <path fill="white" d="M7.5 23h-1.5v-1.5h1.5v1.5z" />
  </svg>
);


export const TwitterIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8.29 20.25c8.37 0 12.92-6.91 12.92-12.92 0-.2-.01-.4-.01-.6H22V4.6h-2.14a8.17 8.17 0 002.16-2.09c-.7.31-1.45.52-2.25.61A4.07 4.07 0 0022 2c-.8.47-1.71.78-2.66.95a4.085 4.085 0 00-6.9 3.73C9.4 6.42 6.15 4.7 3.96 2.05c-1.3.08-2.47.67-3.32 1.63a4.067 4.067 0 001.3 5.4c-.6-.02-1.16-.18-1.65-.45a4.072 4.072 0 003.26 4.01c-.48.13-1 .15-1.53.06a4.066 4.066 0 003.8 2.82c-3.17 2.49-7.14 3.95-11.45 3.95-.75 0-1.49-.04-2.22-.13A11.516 11.516 0 010 22c7.29 0 11.27-6.04 11.27-11.27v-.5c.78-.56 1.45-1.25 1.99-2.02.72.16 1.45.24 2.18.27-.6.38-1.12.85-1.54 1.4-.41.54-.67 1.15-.75 1.79z" />
  </svg>
);

export const LinkedInIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M16 0H8C3.58 0 0 3.58 0 8v8c0 4.42 3.58 8 8 8h8c4.42 0 8-3.58 8-8V8c0-4.42-3.58-8-8-8zM7 19H4V8h3v11zM5.5 6.5c-.83 0-1.5-.67-1.5-1.5S4.67 3.5 5.5 3.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm11 12H14v-4.04c0-.96-.45-1.5-1.13-1.5-.69 0-1.17.51-1.17 1.25v4.29H8V8h3v1.78c.45-.69 1.05-1.17 2.2-1.17 1.53 0 2.8 1.05 2.8 3.32V19z" />
  </svg>
);


const SocialShareButtons: React.FC<SocialShareButtonsProps> = ({ title, url }) => {
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  const shareLinks = [
    {
      name: 'Facebook',
      icon: FacebookIcon,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: 'Twitter',
      icon: TwitterIcon,
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      name: 'LinkedIn',
      icon: LinkedInIcon,
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
    },
  ];

  return (
    <div className="flex justify-center space-x-4">
      {shareLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${link.name}`}
          className="text-neutralGray hover:text-piriformBlue transition-colors duration-300"
        >
          <link.icon className="h-7 w-7 md:h-8 md:w-8" />
        </a>
      ))}
    </div>
  );
};

export default SocialShareButtons;