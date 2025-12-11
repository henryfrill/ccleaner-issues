import React, { useEffect } from 'react';

interface SeoMetadataProps {
  title: string;
  description: string;
}

const SeoMetadata: React.FC<SeoMetadataProps> = ({ title, description }) => {
  useEffect(() => {
    document.title = title;

    let metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (!metaDescriptionTag) {
      metaDescriptionTag = document.createElement('meta');
      metaDescriptionTag.setAttribute('name', 'description');
      document.head.appendChild(metaDescriptionTag);
    }
    metaDescriptionTag.setAttribute('content', description);
  }, [title, description]);

  return null; // This component doesn't render anything visible
};

export default SeoMetadata;