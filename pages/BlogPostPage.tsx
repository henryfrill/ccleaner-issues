import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import SeoMetadata from '../components/SeoMetadata';
import CallToActionBanner from '../components/CallToActionBanner';
import SocialShareButtons from '../components/SocialShareButtons';
import { BLOG_POSTS, PHONE_NUMBER, DISPLAY_PHONE_NUMBER, NAV_ITEMS } from '../constants';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const blogPost = BLOG_POSTS.find((post) => post.slug === slug);
  // Construct base URL for sharing: `window.location.origin` gives `blob:https://...`
  // `NAV_ITEMS[4].path` is `/blog`. We want `#/blog`
  const blogBaseUrl = `${window.location.origin}#${NAV_ITEMS[4].path}`;

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on page load
  }, [slug]);

  if (!blogPost) {
    return (
      <div className="container mx-auto px-4 py-12 md:py-16 text-center">
        <SeoMetadata
          title="Blog Post Not Found - Piriform CCleaner Live Assistance"
          description="The blog post you are looking for does not exist."
        />
        <h1 className="text-4xl md:text-5xl font-extrabold text-piriformRed mb-6">
          Blog Post Not Found
        </h1>
        <p className="text-lg text-neutralGray">
          We apologize, but the article you are trying to access could not be found.
        </p>
        <p className="mt-8 text-xl font-semibold text-darkText">
          For immediate assistance with CCleaner issues, call us at{' '}
          <a href={`tel:${PHONE_NUMBER}`} className="text-piriformGreen hover:underline">
            {DISPLAY_PHONE_NUMBER}
          </a>
          .
        </p>
      </div>
    );
  }

  // The `to` prop of <Link> in HashRouter correctly interprets paths like `/blog/slug`
  // to target `#/blog/slug`. No need to add '#' manually here.
  // The currentUrl for SocialShareButtons needs the full URL including hash.
  const currentUrl = `${blogBaseUrl}/${blogPost.slug}`;

  return (
    <>
      <SeoMetadata
        title={blogPost.metaTitle}
        description={blogPost.metaDescription}
      />
      <div className="container mx-auto px-4 py-12 md:py-16">
        <article className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-piriformBlue mb-6 leading-tight">
            {blogPost.title}
          </h1>

          <div className="flex items-center justify-between text-neutralGray text-sm mb-8 border-b pb-4">
            <span>Published on: {new Date().toLocaleDateString()}</span>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="text-piriformGreen hover:text-piriformBlue font-medium transition-colors duration-300 flex items-center"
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

          <div
            className="prose prose-lg max-w-none text-darkText leading-relaxed mb-10"
            dangerouslySetInnerHTML={{ __html: blogPost.content }}
          />

          <div className="text-center mt-10">
            <h3 className="text-2xl font-bold text-darkText mb-4">Share This Article</h3>
            <SocialShareButtons title={blogPost.title} url={currentUrl} />
            <p className="text-neutralGray text-md mt-6">
              Follow us on social media for more tips and updates!
            </p>
            {/* CTA for social media in blog post as per request */}
            <div className="flex justify-center mt-4">
              {/* This is a placeholder as actual "follow" links might be different than share */}
              <a
                href="https://facebook.com/ccleaner"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-piriformBlue text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-colors duration-300 font-semibold shadow-md"
              >
                Follow on Facebook
              </a>
            </div>
          </div>
        </article>

        <div className="mt-12">
          <CallToActionBanner message="Still need help after reading? Call our experts!" />
        </div>
      </div>
    </>
  );
};

export default BlogPostPage;