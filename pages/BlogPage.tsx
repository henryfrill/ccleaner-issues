import React from 'react';
import { Link } from 'react-router-dom';
import SeoMetadata from '../components/SeoMetadata';
import CallToActionBanner from '../components/CallToActionBanner';
import { NAV_ITEMS, BLOG_POSTS, PHONE_NUMBER, DISPLAY_PHONE_NUMBER } from '../constants';

const BlogPage: React.FC = () => {
  const blogMeta = NAV_ITEMS[4];

  return (
    <>
      <SeoMetadata
        title={blogMeta.metaTitle}
        description={blogMeta.metaDescription}
      />
      <div className="container mx-auto px-4 py-12 md:py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-piriformBlue text-center mb-10">
          CCleaner Blog: Tips, Fixes & FAQs
        </h1>

        <p className="text-lg md:text-xl text-neutralGray text-center max-w-3xl mx-auto mb-12">
          Stay informed and get solutions for common CCleaner issues, learn optimization tips,
          and find answers to frequently asked questions. Our blog is your resource for
          all things Piriform CCleaner.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col"
            >
              <h2 className="text-xl md:text-2xl font-bold text-darkText mb-3">
                <Link
                  to={`${blogMeta.path}/${post.slug}`}
                  className="hover:text-piriformBlue transition-colors duration-300"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="text-neutralGray text-base flex-grow mb-4">
                {post.metaDescription.length > 150
                  ? post.metaDescription.substring(0, 150) + '...'
                  : post.metaDescription}
              </p>
              <div className="flex justify-between items-center mt-auto">
                <Link
                  to={`${blogMeta.path}/${post.slug}`}
                  className="text-piriformGreen hover:text-piriformBlue font-semibold transition-colors duration-300"
                >
                  Read More &rarr;
                </Link>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="text-sm text-neutralGray hover:text-piriformRed transition-colors duration-300"
                >
                  Call {DISPLAY_PHONE_NUMBER}
                </a>
              </div>
            </div>
          ))}
        </div>

        <section className="bg-lightGray p-8 rounded-lg shadow-md text-center">
          <h2 className="text-3xl font-bold text-darkText mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-xl text-neutralGray mb-6">
            Our support specialists are ready to provide personalized solutions.
          </p>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="inline-block bg-piriformBlue text-white text-2xl font-extrabold px-8 py-4 rounded-full shadow-lg hover:bg-piriformRed transition-all duration-300 transform hover:scale-105"
          >
            Call Us Now: {DISPLAY_PHONE_NUMBER}
          </a>
        </section>
      </div>
      <CallToActionBanner message="Need immediate help with a blog topic?" />
    </>
  );
};

export default BlogPage;